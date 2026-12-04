"""Independent pinned MathJax glyph check for sphere-section labels.

Glyph path SHA-256 and metrics below come from MathJax TeX normal.js whose
SHA-256 is 2bd111364fc0383901ac7d4c74156067fa43fe7f509bd974d0e557261be7867a.
They are independent of producer fragment hashes and data-tex metadata.
"""
import hashlib
import math
import re

NS='{http://www.w3.org/2000/svg}'
GLYPHS = {'0': ['30', 'e5d7f692e44da7fd6d13e0e17e269dfd90136a714118efd098a0a8809cf7f33e', 0.666, 0.022, 0.5, 0], '1': ['31', '2572652cf3de9373896bba3d6375c1507a65cdae910c27d4369c96b60c0b87e4', 0.666, 0, 0.5, 0], '2': ['32', '55ff83ceac3e9419dc1363ed71a0b8702e347ae8918d488c1fa832333efd9949', 0.666, 0, 0.5, 0], '3': ['33', 'f0001495d8ebc3ade677ebe8fe4a94c40e77eaca366972d532c889918adde5a7', 0.665, 0.022, 0.5, 0], '4': ['34', 'bbe9d3bf1e1ec3410e4d43ead2543db00f36c9c9ea7f6f74c755f066de08a77a', 0.677, 0, 0.5, 0], '5': ['35', '0bf98bd696af80d336a6d9210f05a59a5f154e9539282f458b6db9bb5c661288', 0.666, 0.022, 0.5, 0], '6': ['36', '39b95a43c977e57564a1bec8bc94f1c9b8097dfe06d3412911103802f126e1c5', 0.666, 0.022, 0.5, 0], '7': ['37', '45e56e074031643df72affc48d5de30b107d8e83cfcfe89e5aee3b528e535df3', 0.676, 0.022, 0.5, 0], '8': ['38', '139d471e4ba3ce4d26920da372b752ee62b4d046e5e24c854e0427d6f633f098', 0.666, 0.022, 0.5, 0], '9': ['39', 'a92ec2078d6182e4db1f3f3ef2a4b21c7c61fb9b54dc7e9f6f9f45d531bb2f83', 0.666, 0.022, 0.5, 0], 'A': ['1D434', '9e26126f40f4f703facc12df4ece3d0ce9ccea9fb77863724bbf2f386102627a', 0.716, 0, 0.75, 0], 'B': ['1D435', 'e2b0ac6dbcb36ba48fb6d4d0fa1204e71505d78b40ebe276d9bb5eb65518ef60', 0.683, 0, 0.759, 0], 'C': ['1D436', '05678d85d6d2d6dfb4c34aac9cf3249d0857136beb38fbd73cfcd8f2c2137003', 0.705, 0.022, 0.715, 0.045], 'D': ['1D437', '47b8320cbeca2bd87391b3e00ee98a88e8cd7e84a9677b85f6bf9de420897471', 0.683, 0, 0.828, 0], 'E': ['1D438', '9d495b157cecde44f3d7879910046a2ed06ffbb408a7263cae630ad3c9653b69', 0.68, 0, 0.738, 0.026], 'F': ['1D439', '9acf5e417a05baf248d2aad455955bbb3011715df6f90b07f5d9bebf2b88d73f', 0.68, 0, 0.643, 0.106], 'G': ['1D43A', 'eb93615cfa3e04e5de67563ed51c56bb72df9d8e3f40836af81cf738a6d9285b', 0.705, 0.022, 0.786, 0], 'H': ['1D43B', 'c54285df5ff9d065d2770c77423c53a0577f569c2b63ad250bdd3bd9b4addda1', 0.683, 0, 0.831, 0.057], 'I': ['1D43C', '3629ea40a71eacfaa33806fca11a8d720cc7b3b1949bbcf42937c8e600ad016d', 0.683, 0, 0.44, 0.064], 'J': ['1D43D', '03d780cf13a73e53a1f41fc7e41fee91c53284cee83e1605411cebee7d21e91e', 0.683, 0.022, 0.555, 0.078], 'K': ['1D43E', '44ac3d3d5aaf27717cd717d96cba65ee6605b98de270b8165d444cf046ff5492', 0.683, 0, 0.849, 0.04], 'L': ['1D43F', 'a132e1b6ab92d26bffdfde9dce6f444d3313bcb392c14aa543d6b41e7330ab85', 0.683, 0, 0.681, 0], 'M': ['1D440', 'b8ada63f750dcf467a46de18e350772f2e56fe4a562bb453e69dfe43e667714a', 0.683, 0, 0.97, 0.081], 'N': ['1D441', '5e97759046a64aa824d060e414475d325f4963d52db07771ba849124ddbb6f7e', 0.683, 0, 0.803, 0.085], 'O': ['1D442', '07509df718df3472406fc212e8a150f7a513f024db22be593a9947b8b4093b29', 0.704, 0.022, 0.763, 0], 'P': ['1D443', '50b9ad9e01f5d126b8490bfde5039516bd88d22f612e4f3399c1dcc18374f5a3', 0.683, 0, 0.642, 0.109], 'Q': ['1D444', 'be415d37df3b3cd42740d0480bd19e0435a30beb2e579ee67038823985a86629', 0.704, 0.194, 0.791, 0], 'R': ['1D445', 'f358bc85cdf6b3a14a976810e6876220c0601e3c666c647eaa786514ffed5653', 0.683, 0.021, 0.759, 0], 'S': ['1D446', 'e97602610f853d8fef22123cec25bb7e7775c7069701bc6a90324357bc085865', 0.705, 0.022, 0.613, 0.032], 'T': ['1D447', '75cd84dd2e5a5f77ae749da16cb9636d6a0c1f0c43f1add53fade5f9f119537a', 0.677, 0, 0.584, 0.12], 'U': ['1D448', '4cfbc7f0ca6aab1320e1def526684b13d007ea7a6f6dea176ff9f84d4e58ecf1', 0.683, 0.022, 0.683, 0.084], 'V': ['1D449', '0ea3c7db625b5abd7c4258c19931f15c3d27eeab59e2ae8be1f9c97458e2f5f1', 0.683, 0.022, 0.583, 0.186], 'W': ['1D44A', '747edb8957231852181ea8ad7f82fe7997ef5aaa15f9b13e4a3508f912da5128', 0.683, 0.022, 0.944, 0.104], 'X': ['1D44B', '23f03f6d77c3db71ad82a1c963f5484e1bca2ee36fc0820150149550102ce853', 0.683, 0, 0.828, 0.024], 'Y': ['1D44C', '2428c1e2061a74e94b3a35e18a187f4288d6ca310833faefe70af69b846b27a0', 0.683, 0, 0.581, 0.182], 'Z': ['1D44D', '9cdca852f8412f76f6c9197b801bd2edd969268d7f0fa782b4c4f45a5869c5c3', 0.683, 0, 0.683, 0.04], 'c': ['63', 'db954c5cfd79db4eb5ecff9080851d3a2cbff7d48202b5ed5fd79a250c20a35a', 0.448, 0.011, 0.444, 0], 'k': ['6B', 'ed8ef7ceeb99b69afab974cee66c94c560b1b3e215c737fab70eeb2d02934a51', 0.694, 0, 0.528, 0], 'm': ['6D', 'b65c2b94ee8463e541a2349a8101d1bcaf4d19af1db8c549ea697739d3cada38', 0.442, 0, 0.833, 0]}

def _close(a,b,tol=0.001): return math.isfinite(a) and math.isfinite(b) and abs(a-b)<=tol


def _node(e, tag, attrs, count):
    return e.tag==NS+tag and e.attrib==attrs and len(e)==count and not (e.text or '').strip() and not (e.tail or '').strip()


def _paths(node, text, advances):
    if len(node)!=len(text): return False
    for i,(e,c) in enumerate(zip(node,text)):
        cp,digest,*_=GLYPHS[c]
        attrs={'data-c':cp,'d':e.get('d','')}
        if advances[i]: attrs['transform']='translate(%d,0)' % advances[i]
        if not _node(e,'path',attrs,0) or hashlib.sha256(e.get('d','').encode('utf8')).hexdigest()!=digest: return False
    return True


def verify_sphere_label(label, expected, unit=None):
    """Check visible MathJax glyph paths, layout and full child grammar, fail closed."""
    try:
        is_name=isinstance(expected,str)
        if is_name:
            if len(expected)!=1 or expected not in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' or unit is not None: return False
            text=expected; tex=text; width=GLYPHS[text][4]+GLYPHS[text][5]; ascent=GLYPHS[text][2]; descent=GLYPHS[text][3]
        else:
            if type(expected) is not int or not 0<expected<=1000 or unit not in (None,'cm','mm','m','km'): return False
            text=str(expected);tex=text+('\\,\\mathrm{'+unit+'}' if unit else '')
            width=len(text)*.5+(.167+sum(GLYPHS[c][4] for c in unit) if unit else 0)
            chars=text+(unit or '');ascent=max(GLYPHS[c][2] for c in chars);descent=max(GLYPHS[c][3] for c in chars)
        allowed={'id','data-label-kind','data-label-role','data-priority','data-font-px','data-owner','data-value','data-tex','data-fragment-sha','transform'}
        if set(label.attrib)!=allowed or label.get('data-value')!=tex or label.get('data-tex')!=tex or label.get('data-label-kind')!='COORDINATE_LABEL' or label.get('data-priority')!='0': return False
        if not re.fullmatch(r'sha256:[0-9a-f]{64}',label.get('data-fragment-sha','')): return False
        if not re.fullmatch(r'translate\(([-\d.e]+) ([-\d.e]+)\)',label.get('transform','')): return False
        font=float(label.get('data-font-px','nan'))
        if not 11<=font<=32 or len(label)!=1: return False
        svg=label[0]; allowed_svg={'width','height','viewBox','data-outline-width','data-outline-height','id','data-owner','data-fact-role'}
        if svg.tag!=NS+'svg' or set(svg.attrib)!=allowed_svg or len(svg)!=1 or svg.get('data-owner')!=label.get('data-owner') or svg.get('data-fact-role')!='DERIVED_INTERMEDIATE' or not re.fullmatch(r'lb-[0-9a-f]{64}',svg.get('id','')): return False
        w,h=font*width,font*(ascent+descent)
        if not all(_close(float(svg.get(k,'nan')),v) for k,v in [('width',w),('height',h),('data-outline-width',w),('data-outline-height',h)]): return False
        vb=[float(x) for x in (svg.get('viewBox') or '').split()]
        if len(vb)!=4 or not all(_close(x,y) for x,y in zip(vb,(0,0,w,h))): return False
        outer=svg[0];tr=re.fullmatch(r'translate\(([-\d.e]+) ([-\d.e]+)\) scale\(([-\d.e]+)\)',outer.get('transform',''))
        if outer.tag!=NS+'g' or set(outer.attrib)!={'data-outline-units-per-em','transform'} or outer.get('data-outline-units-per-em')!='1000' or len(outer)!=1 or not tr or not _close(float(tr[1]),0) or not _close(float(tr[2]),font*ascent) or not _close(float(tr[3]),font/1000,1e-7): return False
        paint=outer[0]
        if not _node(paint,'g',{'stroke':'currentColor','fill':'currentColor','stroke-width':'30','transform':'scale(1,-1)'},1): return False
        mathnode=paint[0]
        if not _node(mathnode,'g',{'data-mml-node':'math'},1 if is_name or not unit else 3): return False
        if is_name:
            mi=mathnode[0]
            return _node(mi,'g',{'data-mml-node':'mi'},1) and _paths(mi,text,[0])
        mn=mathnode[0]
        if not _node(mn,'g',{'data-mml-node':'mn'},len(text)) or not _paths(mn,text,[500*i for i in range(len(text))]): return False
        if not unit:return True
        mstyle,atom=mathnode[1:];numw=500*len(text)
        if not _node(mstyle,'g',{'data-mml-node':'mstyle','transform':'translate(%d,0)'%numw},1) or not _node(mstyle[0],'g',{'data-mml-node':'mspace'},0): return False
        if not _node(atom,'g',{'data-mml-node':'TeXAtom','data-mjx-texclass':'ORD','transform':'translate(%d,0)'%(numw+167)},1): return False
        mi=atom[0]; advances=[];pos=0
        for c in unit: advances.append(pos);pos+=round(GLYPHS[c][4]*1000)
        return _node(mi,'g',{'data-mml-node':'mi'},len(unit)) and _paths(mi,unit,advances)
    except (TypeError,ValueError,KeyError,IndexError,OverflowError): return False
