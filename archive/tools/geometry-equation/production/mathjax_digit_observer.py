"""Independently bind one plain MathJax digit to its pinned TeX-normal outline.

This does not verify general TeX, words, signs, mathematical semantics, or arbitrary SVG.
Callers must derive the expected single ASCII digit from their own source plan.
The normal-font path and metrics are read from separately hashed installed assets, not
from SVG metadata or the producer's claimed fragment hash. Dependency failure is fatal.
"""
import functools
import hashlib
import json
import math
import os
from pathlib import Path
import re

NS = '{http://www.w3.org/2000/svg}'
TOL = 0.025
SVG_ASSET = 'mathjax-full/js/output/svg/fonts/tex/normal.js'
METRIC_ASSET = 'mathjax-full/js/output/common/fonts/tex/normal.js'


@functools.lru_cache(maxsize=1)
def _references():
    here = Path(__file__).resolve().parent
    try:
        lock = json.loads((here / 'dependency-lock.json').read_text(encoding='utf-8'))['node']
        root = Path(os.environ.get('GEOMETRY_NODE_MODULES') or (here.parents[3] / '.tmp/apmath-visual-engine/dependencies/node_modules'))
        raw = []
        for name in (SVG_ASSET, METRIC_ASSET):
            blob = (root / name).read_bytes()
            if lock.get(name) != 'sha256:' + hashlib.sha256(blob).hexdigest(): raise ValueError()
            raw.append(blob.decode('utf-8'))
        out = {}
        for digit in '0123456789':
            code = format(ord(digit), 'X')
            paths = re.findall(r'(?m)^\s*0x' + code + r": '([^']*)'\s*,?\s*$", raw[0])
            metrics = re.findall(r'(?m)^\s*0x' + code + r':\s*\[([^\]]+)\]\s*,?\s*$', raw[1])
            if len(paths) != 1 or len(metrics) != 1: raise ValueError()
            vals = [float(x.strip()) for x in metrics[0].split(',')]
            if len(vals) != 3 or any(not math.isfinite(x) for x in vals): raise ValueError()
            out[digit] = ('M' + paths[0] + 'Z', *vals)
        return out
    except (OSError, ValueError, KeyError, TypeError, UnicodeError, json.JSONDecodeError):
        raise ValueError('DIGIT_REFERENCE_UNAVAILABLE')


def verify_digit(root, label, expected, fact_role='GIVEN'):
    """Return an error code or None. Source/dependency failures raise ValueError.

    This narrowly accepts a standalone mapping element, not composite panels. Every
    visible descendant must match one known MathJax normal digit, including path and
    internal positioning. Enclosing layout placement is checked elsewhere.
    """
    if not isinstance(expected, str) or re.fullmatch('[0-9]', expected) is None:
        raise ValueError('DIGIT_AUDIT_UNSUPPORTED')
    expected_path, ascent, descent, advance = _references()[expected]
    try:
        root_keys={'viewBox','width','height','preserveAspectRatio','role','aria-labelledby','data-set-diagram','data-kind','data-publication-profile','data-safe-margin','style'}
        if set(root.attrib)-root_keys or root.get('style') not in (None, 'max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round') or root.get('preserveAspectRatio') not in (None,'xMidYMid meet'):
            raise ValueError()
        # A stylesheet or inherited hiding/opacity can invalidate otherwise correct paths.
        forbidden=('style','opacity','fill-opacity','stroke-opacity','display','visibility','clip-path','mask','filter','class')
        if any(node.tag in (NS+'style',NS+'script',NS+'foreignObject',NS+'image') or (node is not root and any(node.get(k) is not None for k in forbidden)) for node in root.iter()): raise ValueError()
        parents = {child: parent for parent in root.iter() for child in parent}
        group = parents.get(label)
        if group is None or parents.get(group) is not root or group.tag != NS+'g' or group.attrib != {'data-layer':'90'}: raise ValueError()
        if any(label.get(k) is not None for k in ('style','opacity','fill-opacity','stroke-opacity','display','visibility','clip-path','mask','filter','color','fill','stroke')): raise ValueError()
        label_keys={'id','data-label-kind','data-label-role','data-priority','data-font-px','data-owner','data-column','data-element','data-tex','data-fragment-sha','data-box','transform'}
        if set(label.attrib)-label_keys or label.get('data-tex') != expected: raise ValueError()
        x,y,w,h = [float(v) for v in label.get('data-box','').split(',')]
        font = float(label.get('data-font-px',''))
        if any(not math.isfinite(v) for v in (x,y,w,h,font)) or font < 11 or abs(w-font*advance)>TOL or abs(h-font*(ascent+descent))>TOL: raise ValueError()
        tr=re.fullmatch(r'translate\(([-0-9.]+) ([-0-9.]+)\)',label.get('transform',''))
        if not tr or abs(float(tr.group(1))-x)>TOL or abs(float(tr.group(2))-y)>TOL: raise ValueError()
        vb=[float(v) for v in re.split(r'[ ,]+',root.get('viewBox','').strip())]
        rw=float(root.get('width',''));rh=float(root.get('height',''))
        if len(vb)!=4 or any(not math.isfinite(v) for v in (*vb,rw,rh)) or abs(vb[0])>TOL or abs(vb[1])>TOL or abs(vb[2]-rw)>TOL or abs(vb[3]-rh)>TOL or rw<=0 or rh<=0 or x<0 or y<0 or x+w>rw or y+h>rh: raise ValueError()
        if len(label)!=1: raise ValueError()
        svg=label[0]
        if svg.tag!=NS+'svg' or set(svg.attrib)!={'width','height','viewBox','data-outline-width','data-outline-height','id','data-owner','data-fact-role'}: raise ValueError()
        iv=[float(v) for v in re.split(r'[ ,]+',svg.get('viewBox','').strip())]
        if len(iv)!=4 or any(not math.isfinite(v) for v in iv) or any(abs(a-b)>TOL for a,b in zip(iv,(0,0,w,h))): raise ValueError()
        if any(abs(float(svg.get(k,''))-v)>TOL for k,v in [('width',w),('height',h),('data-outline-width',w),('data-outline-height',h)]): raise ValueError()
        if svg.get('data-owner')!=label.get('data-owner') or svg.get('data-fact-role')!=fact_role or len(svg)!=1: raise ValueError()
        outer=svg[0]
        if outer.tag!=NS+'g' or set(outer.attrib)!={'data-outline-units-per-em','transform'} or outer.get('data-outline-units-per-em')!='1000' or len(outer)!=1: raise ValueError()
        t=re.fullmatch(r'translate\(([-0-9.]+) ([-0-9.]+)\) scale\(([-0-9.]+)\)',outer.get('transform',''))
        if not t or abs(float(t.group(1)))>TOL or abs(float(t.group(2))-font*ascent)>TOL or abs(float(t.group(3))-font/1000)>1e-7: raise ValueError()
        paint=outer[0]
        if paint.tag!=NS+'g' or paint.attrib!={'stroke':'currentColor','fill':'currentColor','stroke-width':'30','transform':'scale(1,-1)'} or len(paint)!=1: raise ValueError()
        math_node=paint[0]
        if math_node.tag!=NS+'g' or math_node.attrib!={'data-mml-node':'math'} or len(math_node)!=1: raise ValueError()
        mn=math_node[0]
        if mn.tag!=NS+'g' or mn.attrib!={'data-mml-node':'mn'} or len(mn)!=1: raise ValueError()
        path=mn[0]
        if path.tag!=NS+'path' or set(path.attrib)!={'data-c','d'} or len(path) or path.get('data-c')!=format(ord(expected),'X') or path.get('d')!=expected_path: raise ValueError()
        return None
    except (TypeError,ValueError,KeyError,IndexError,OverflowError):
        return 'DIGIT_OUTLINE_MISMATCH'
