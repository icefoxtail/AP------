"""Independent font outline verification for decision-flow TEXT labels.

The locked font is read independently with fontTools, not the producer's
opentype.js or its claimed fragment hashes. Only unshaped, zero-kerning text
whose actual outline matches the reconstructed path is accepted.
"""
import hashlib
import math
import os
from collections import Counter
from pathlib import Path
from functools import lru_cache

import fontTools
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path

FONT_SHA='194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252'
FONT_VERSION='4.59.2'
NS='{http://www.w3.org/2000/svg}'

@lru_cache(maxsize=1)
def locked_font():
    if fontTools.__version__ != FONT_VERSION: raise ValueError('FLOW_FONTTOOLS_VERSION_MISMATCH')
    default=Path(__file__).resolve().parents[4]/'.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf'
    font_path=Path(os.environ.get('GEOMETRY_KOREAN_FONT',str(default)))
    raw=font_path.read_bytes()
    if hashlib.sha256(raw).hexdigest()!=FONT_SHA: raise ValueError('FLOW_FONT_HASH_MISMATCH')
    return TTFont(font_path)

class SegmentPen(BasePen):
    def __init__(self,glyphs=None):
        super().__init__(glyphs);self.segments=[];self.last=None;self.start=None
    def _moveTo(self,p): self.last=p;self.start=p
    def _add(self,kind,*points):
        points=(self.last,)+points;self.last=points[-1]
        norm=lambda pt:tuple(round(float(x),4) for x in pt)
        forward=tuple(map(norm,points))
        if not all(math.isfinite(x) for pt in forward for x in pt): raise ValueError('FLOW_GLYPH_NONFINITE')
        if kind!='L' or forward[0]!=forward[-1]: self.segments.append((kind,forward))
    def _lineTo(self,p): self._add('L',p)
    def _qCurveToOne(self,a,b): self._add('Q',a,b)
    def _curveToOne(self,a,b,c): self._add('C',a,b,c)
    def _closePath(self):
        if self.last!=self.start: self._add('L',self.start)
    def _endPath(self): raise ValueError('FLOW_GLYPH_OPEN_CONTOUR')

def verify_label(element,text):
    """Match actual path geometry to glyphs in the locked font (not metadata)."""
    if len(element)!=1 or element[0].tag != NS+'svg': return False
    inner=element[0]
    if len(inner)!=1 or inner[0].tag != NS+'path': return False
    path=inner[0]
    if set(path.attrib)!={'d','fill'} or path.get('fill')!='#111': return False
    if set(inner.attrib)!={'width','height','viewBox','data-outline-width','data-outline-height','id','data-owner','data-fact-role'}: return False
    box=[float(v) for v in element.get('data-box','').split(',')]
    vb=[float(v) for v in inner.get('viewBox','').replace(',',' ').split()]
    if len(box)!=4 or len(vb)!=4 or any(not math.isfinite(v) for v in box+vb): return False
    w,h=box[2:]
    if any(abs(a-b)>1e-6 for a,b in zip(vb,(0,0,w,h))): return False
    inner_size=[float(inner.get(k,'nan')) for k in ('width','height','data-outline-width','data-outline-height')]
    if any(not math.isfinite(v) for v in inner_size) or any(abs(a-b)>1e-6 for a,b in zip(inner_size,(w,h,w,h))): return False
    px=float(element.get('data-font-px','nan'))
    if not math.isfinite(px) or px<11 or px>120: return False
    font=locked_font(); cmap=font.getBestCmap();glyphs=font.getGlyphSet();units=font['head'].unitsPerEm
    scale=px/units;baseline=font['hhea'].ascent*scale;advance=0;expected=SegmentPen(glyphs)
    for ch in text:
        name=cmap.get(ord(ch))
        if name is None: return False
        glyphs[name].draw(TransformPen(expected,(scale,0,0,-scale,advance*scale,baseline)))
        advance+=font['hmtx'][name][0]
    actual=SegmentPen();parse_path(path.get('d',''),actual)
    return bool(expected.segments) and Counter(expected.segments)==Counter(actual.segments)
