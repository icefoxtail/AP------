"""Pinned independent MathJax uppercase outline verifier for helix endpoint labels.

Hashes and metrics are from TeX normal.js SHA-256
2bd111364fc0383901ac7d4c74156067fa43fe7f509bd974d0e557261be7867a.
"""
import hashlib
import math
import re
NS='{http://www.w3.org/2000/svg}'
GLYPHS={'A': ['1D434', '9e26126f40f4f703facc12df4ece3d0ce9ccea9fb77863724bbf2f386102627a', 0.716, 0, 0.75, 0], 'B': ['1D435', 'e2b0ac6dbcb36ba48fb6d4d0fa1204e71505d78b40ebe276d9bb5eb65518ef60', 0.683, 0, 0.759, 0], 'C': ['1D436', '05678d85d6d2d6dfb4c34aac9cf3249d0857136beb38fbd73cfcd8f2c2137003', 0.705, 0.022, 0.715, 0.045], 'D': ['1D437', '47b8320cbeca2bd87391b3e00ee98a88e8cd7e84a9677b85f6bf9de420897471', 0.683, 0, 0.828, 0], 'E': ['1D438', '9d495b157cecde44f3d7879910046a2ed06ffbb408a7263cae630ad3c9653b69', 0.68, 0, 0.738, 0.026], 'F': ['1D439', '9acf5e417a05baf248d2aad455955bbb3011715df6f90b07f5d9bebf2b88d73f', 0.68, 0, 0.643, 0.106], 'G': ['1D43A', 'eb93615cfa3e04e5de67563ed51c56bb72df9d8e3f40836af81cf738a6d9285b', 0.705, 0.022, 0.786, 0], 'H': ['1D43B', 'c54285df5ff9d065d2770c77423c53a0577f569c2b63ad250bdd3bd9b4addda1', 0.683, 0, 0.831, 0.057], 'I': ['1D43C', '3629ea40a71eacfaa33806fca11a8d720cc7b3b1949bbcf42937c8e600ad016d', 0.683, 0, 0.44, 0.064], 'J': ['1D43D', '03d780cf13a73e53a1f41fc7e41fee91c53284cee83e1605411cebee7d21e91e', 0.683, 0.022, 0.555, 0.078], 'K': ['1D43E', '44ac3d3d5aaf27717cd717d96cba65ee6605b98de270b8165d444cf046ff5492', 0.683, 0, 0.849, 0.04], 'L': ['1D43F', 'a132e1b6ab92d26bffdfde9dce6f444d3313bcb392c14aa543d6b41e7330ab85', 0.683, 0, 0.681, 0], 'M': ['1D440', 'b8ada63f750dcf467a46de18e350772f2e56fe4a562bb453e69dfe43e667714a', 0.683, 0, 0.97, 0.081], 'N': ['1D441', '5e97759046a64aa824d060e414475d325f4963d52db07771ba849124ddbb6f7e', 0.683, 0, 0.803, 0.085], 'O': ['1D442', '07509df718df3472406fc212e8a150f7a513f024db22be593a9947b8b4093b29', 0.704, 0.022, 0.763, 0], 'P': ['1D443', '50b9ad9e01f5d126b8490bfde5039516bd88d22f612e4f3399c1dcc18374f5a3', 0.683, 0, 0.642, 0.109], 'Q': ['1D444', 'be415d37df3b3cd42740d0480bd19e0435a30beb2e579ee67038823985a86629', 0.704, 0.194, 0.791, 0], 'R': ['1D445', 'f358bc85cdf6b3a14a976810e6876220c0601e3c666c647eaa786514ffed5653', 0.683, 0.021, 0.759, 0], 'S': ['1D446', 'e97602610f853d8fef22123cec25bb7e7775c7069701bc6a90324357bc085865', 0.705, 0.022, 0.613, 0.032], 'T': ['1D447', '75cd84dd2e5a5f77ae749da16cb9636d6a0c1f0c43f1add53fade5f9f119537a', 0.677, 0, 0.584, 0.12], 'U': ['1D448', '4cfbc7f0ca6aab1320e1def526684b13d007ea7a6f6dea176ff9f84d4e58ecf1', 0.683, 0.022, 0.683, 0.084], 'V': ['1D449', '0ea3c7db625b5abd7c4258c19931f15c3d27eeab59e2ae8be1f9c97458e2f5f1', 0.683, 0.022, 0.583, 0.186], 'W': ['1D44A', '747edb8957231852181ea8ad7f82fe7997ef5aaa15f9b13e4a3508f912da5128', 0.683, 0.022, 0.944, 0.104], 'X': ['1D44B', '23f03f6d77c3db71ad82a1c963f5484e1bca2ee36fc0820150149550102ce853', 0.683, 0, 0.828, 0.024], 'Y': ['1D44C', '2428c1e2061a74e94b3a35e18a187f4288d6ca310833faefe70af69b846b27a0', 0.683, 0, 0.581, 0.182], 'Z': ['1D44D', '9cdca852f8412f76f6c9197b801bd2edd969268d7f0fa782b4c4f45a5869c5c3', 0.683, 0, 0.683, 0.04]}

def verify_helix_name(label, expected):
    try:
        if not isinstance(expected,str) or len(expected)!=1 or expected not in GLYPHS: return False
        cp,digest,ascent,descent,width,italic=GLYPHS[expected]
        allowed={'id','data-label-kind','data-label-role','data-priority','data-font-px','data-owner','data-value','data-tex','data-fragment-sha','transform'}
        if set(label.attrib)!=allowed or label.get('data-value')!=expected or label.get('data-tex')!=expected or label.get('data-label-kind')!='COORDINATE_LABEL' or label.get('data-priority')!='0': return False
        if not re.fullmatch(r'sha256:[0-9a-f]{64}',label.get('data-fragment-sha','')) or not re.fullmatch(r'translate\(([-\d.e]+) ([-\d.e]+)\)',label.get('transform','')): return False
        font=float(label.get('data-font-px','nan'))
        if not 11<=font<=32 or len(label)!=1: return False
        close=lambda a,b,t=.001: math.isfinite(a) and math.isfinite(b) and abs(a-b)<=t
        svg=label[0];attrs={'width','height','viewBox','data-outline-width','data-outline-height','id','data-owner','data-fact-role'}
        if svg.tag!=NS+'svg' or set(svg.attrib)!=attrs or len(svg)!=1 or svg.get('data-owner')!=label.get('data-owner') or svg.get('data-fact-role')!='DERIVED_INTERMEDIATE' or not re.fullmatch(r'lb-[0-9a-f]{64}',svg.get('id','')): return False
        w,h=font*(width+italic),font*(ascent+descent)
        if not all(close(float(svg.get(k,'nan')),v) for k,v in [('width',w),('height',h),('data-outline-width',w),('data-outline-height',h)]): return False
        vb=[float(x) for x in (svg.get('viewBox') or '').split()]
        if len(vb)!=4 or not all(close(x,y) for x,y in zip(vb,(0,0,w,h))): return False
        outer=svg[0];tr=re.fullmatch(r'translate\(([-\d.e]+) ([-\d.e]+)\) scale\(([-\d.e]+)\)',outer.get('transform',''))
        if outer.tag!=NS+'g' or set(outer.attrib)!={'data-outline-units-per-em','transform'} or outer.get('data-outline-units-per-em')!='1000' or len(outer)!=1 or not tr or not close(float(tr[1]),0) or not close(float(tr[2]),font*ascent) or not close(float(tr[3]),font/1000,1e-7): return False
        def node(e,tag,attrs,count):return e.tag==NS+tag and e.attrib==attrs and len(e)==count and not(e.text or '').strip() and not(e.tail or '').strip()
        paint=outer[0]
        if not node(paint,'g',{'stroke':'currentColor','fill':'currentColor','stroke-width':'30','transform':'scale(1,-1)'},1): return False
        mathnode=paint[0]
        if not node(mathnode,'g',{'data-mml-node':'math'},1) or not node(mathnode[0],'g',{'data-mml-node':'mi'},1): return False
        path=mathnode[0][0]
        return node(path,'path',{'data-c':cp,'d':path.get('d','')},0) and hashlib.sha256(path.get('d','').encode('utf8')).hexdigest()==digest
    except (TypeError,ValueError,KeyError,IndexError,OverflowError):return False
