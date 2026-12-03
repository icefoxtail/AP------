"""Independently reconstruct the decision tree and read the final SVG geometry."""
import hashlib, math, xml.etree.ElementTree as ET
from decision_flow_glyph_observer import verify_label
NS='{http://www.w3.org/2000/svg}'
def audit(flow, svg, description):
    errors=[]
    try:
        root=ET.fromstring(svg)
        all_nodes=list(root.iter()); ids={}
        for el in all_nodes:
            ident=el.get('id')
            if ident:
                if ident in ids: errors.append('FLOW_DUPLICATE_ID')
                ids[ident]=el
        def check(ok,code):
            if not ok: errors.append(code)
        check(root.get('viewBox')=='0 0 960 490' and root.get('width')=='960' and root.get('height')=='490','FLOW_VIEWPORT')
        # Fail closed on hidden ancestors/labels, stylesheets and extra top-level paint.
        allowed_tags={NS+x for x in ('svg','g','path','polygon','line','rect','title','desc')}
        for el in all_nodes:
            check(el.tag in allowed_tags,'FLOW_UNEXPECTED_ELEMENT')
            check(not any(k in el.attrib for k in ('clip-path','mask','filter','fill-rule','clip-rule')),'FLOW_CLIPPED_ELEMENT')
            if el is not root: check('style' not in el.attrib,'FLOW_UNEXPECTED_STYLE')
            check(el.get('display','').strip().lower()!='none' and el.get('visibility','').strip().lower() not in ('hidden','collapse'),'FLOW_HIDDEN_ELEMENT')
            for attr in ('opacity','fill-opacity','stroke-opacity'):
                if el.get(attr) is not None:
                    try: check(float(el.get(attr))>=1,'FLOW_TRANSPARENT_ELEMENT')
                    except ValueError: errors.append('FLOW_TRANSPARENT_ELEMENT')
            style=el.get('style','').replace(' ','').lower()
            check(not any(x in style for x in ('display:none','visibility:hidden','visibility:collapse','opacity:','fill-opacity:','stroke-opacity:')),'FLOW_HIDDEN_STYLE')
        allowed_ids={'visual-title','visual-desc'} | {'node-'+n['id'] for n in flow['nodes']} | {'label-'+n['id'] for n in flow['nodes']}
        for e in flow['edges']:
            suffix=e['from']+('-yes' if e['answer']=='예' else '-no')
            allowed_ids.update({'edge-'+suffix,'arrow-'+suffix,'answer-'+suffix})
        children=list(root)
        background=[e for e in children if e.tag==NS+'rect' and not e.get('id')]
        check(len(background)==1 and children.index(background[0])==2 and background[0].get('fill')=='#fff' if background else False,'FLOW_BACKGROUND')
        check(all(e in background or e.get('id') in allowed_ids for e in children),'FLOW_EXTRA_PAINT')
        check(root.get('data-decision-flowchart')=='decision-flowchart-figure-v1','FLOW_MARKER')
        check(root.get('role')=='img' and root.get('aria-labelledby')=='visual-title visual-desc','FLOW_ACCESSIBILITY')
        check(ids.get('visual-title') is not None and ids['visual-title'].text=='조건 분기 순서도','FLOW_TITLE')
        check(ids.get('visual-desc') is not None and ids['visual-desc'].text==description,'FLOW_DESCRIPTION')
        nodes={n['id']:n for n in flow['nodes']}; branches={k:{} for k in nodes}
        incoming={k:0 for k in nodes}
        for e in flow['edges']:
            check(e['from'] in nodes and e['to'] in nodes and e['answer'] in ('예','아니오'),'FLOW_EDGE_SOURCE')
            if e['from'] not in nodes or e['to'] not in nodes: continue
            check(nodes[e['from']]['type']=='DECISION' and e['answer'] not in branches[e['from']],'FLOW_BRANCH')
            branches[e['from']][e['answer']]=e['to']; incoming[e['to']]+=1
        positions={}; seen=set()
        def walk(ident,depth,slot):
            if ident in seen or depth>2: errors.append('FLOW_TOPOLOGY'); return
            seen.add(ident); positions[ident]=(960*(slot+0.5)/(2**depth),70+170*depth)
            n=nodes[ident]
            check(incoming[ident]==(0 if ident==flow['root'] else 1),'FLOW_INCOMING')
            if n['type']=='DECISION':
                check(set(branches[ident])=={'예','아니오'},'FLOW_BRANCH_MISSING')
                for answer,bit in [('예',0),('아니오',1)]:
                    if answer in branches[ident]: walk(branches[ident][answer],depth+1,2*slot+bit)
            else: check(n['type']=='RESULT' and not branches[ident],'FLOW_NODE_TYPE')
        walk(flow['root'],0,0);check(len(seen)==len(nodes),'FLOW_UNREACHABLE')
        near=lambda x,y: abs(float(x)-float(y))<0.001
        def box(label, expected, x, y, width, height):
            el=ids.get(label)
            if el is None: errors.append('FLOW_LABEL_MISSING');return
            check(el.get('data-text')==expected and len(list(el))>0,'FLOW_LABEL_TEXT')
            check(verify_label(el,expected),'FLOW_LABEL_GLYPH_MISMATCH')
            paths=list(el.iter(NS+'path'))
            check(bool(paths) and all(p.get('d','').strip() and p.get('fill','').lower() not in ('white','#fff','#ffffff','none','transparent') for p in paths),'FLOW_LABEL_GLYPH_MISSING')
            try:
                bx,by,bw,bh=map(float,el.get('data-box','').split(','))
                check(near(bx+bw/2,x) and near(by+bh/2,y) and bw<=width and bh<=height and bw>0 and bh>0,'FLOW_LABEL_POSITION')
                check(el.get('transform')==f'translate({bx:g} {by:g})' or el.get('transform')==f'translate({bx} {by})','FLOW_LABEL_TRANSFORM')
            except (ValueError,TypeError): errors.append('FLOW_LABEL_BOX')
        for ident,(x,y) in positions.items():
            n=nodes[ident];el=ids.get('node-'+ident);is_dec=n['type']=='DECISION'
            check(el is not None,'FLOW_NODE_MISSING')
            if el is None: continue
            check(el.get('data-node-type')==n['type'] and el.tag==(NS+'polygon' if is_dec else NS+'rect') and el.get('fill')=='#fff' and el.get('stroke')=='#222' and el.get('stroke-width')=='2.5','FLOW_NODE_SHAPE')
            if is_dec:
                actual=el.get('points','').split();want=[f'{x:g},{y-35:g}',f'{x+60:g},{y:g}',f'{x:g},{y+35:g}',f'{x-60:g},{y:g}'];check(actual==want,'FLOW_NODE_POSITION')
            else: check(all(near(el.get(k),v) for k,v in [('x',x-105),('y',y-34),('width',210),('height',68)]),'FLOW_NODE_POSITION')
            box('label-'+ident,n['label'],x,y,79.2 if is_dec else 198,33.6 if is_dec else 56)
        for e in flow['edges']:
            if e['from'] not in positions or e['to'] not in positions: continue
            x1,y1=positions[e['from']];x2,y2=positions[e['to']];y1+=35;y2-=35 if nodes[e['to']]['type']=='DECISION' else 34
            suffix=e['from']+('-yes' if e['answer']=='예' else '-no');el=ids.get('edge-'+suffix);arrow=ids.get('arrow-'+suffix)
            check(el is not None and arrow is not None,'FLOW_EDGE_MISSING')
            if el is not None:
                check(el.tag==NS+'line' and el.get('stroke')=='#222' and el.get('stroke-width')=='2.5' and all(near(el.get(k),v) for k,v in [('x1',x1),('y1',y1),('x2',x2),('y2',y2)]) and el.get('data-from')==e['from'] and el.get('data-to')==e['to'] and el.get('data-answer')==e['answer'],'FLOW_EDGE_GEOMETRY')
            if arrow is not None:
                check(arrow.get('fill')=='#222','FLOW_ARROW_STYLE')
                dx=x2-x1;dy=y2-y1;length=math.hypot(dx,dy);ux=dx/length;uy=dy/length
                pts=arrow.get('points','').split();want=[(x2,y2),(x2-14*ux+7*uy,y2-14*uy-7*ux),(x2-14*ux-7*uy,y2-14*uy+7*ux)]
                try: check(len(pts)==3 and all(near(a,c) and near(b,d) for (a,b),(c,d) in zip([tuple(map(float,p.split(','))) for p in pts],want)),'FLOW_ARROW')
                except ValueError: errors.append('FLOW_ARROW')
            dx=x2-x1;dy=y2-y1;length=math.hypot(dx,dy);sign=-1 if e['answer']=='예' else 1
            box('answer-'+suffix,e['answer'],(x1+x2)/2+sign*(dy/length)*30,(y1+y2)/2-sign*(dx/length)*30,70,40)
        check(len([x for x in ids if x.startswith('node-')])==len(nodes),'FLOW_NODE_EXTRA')
        check(len([x for x in ids if x.startswith('edge-')])==len(flow['edges']),'FLOW_EDGE_EXTRA')
    except (KeyError,ValueError,TypeError,AttributeError,ET.ParseError,ZeroDivisionError,OSError): errors.append('FLOW_OBSERVER_INVALID')
    return {'status':'PASS' if not errors else 'FAIL','errors':errors,'finalSvgSha256':'sha256:'+hashlib.sha256(svg.encode('utf-8')).hexdigest()}
