"""Combined model for the bounded shared tangent/sine graph."""
import copy
from xml.etree import ElementTree as ET
from graph_spike import produce

NS='http://www.w3.org/2000/svg'
def _tag(name):return '{'+NS+'}'+name

def produce_shared(frames):
    if len(frames)!=2 or frames[0]['viewport']!=frames[1]['viewport']:
        raise ValueError('TRIG_SHARED_FRAME_MISMATCH')
    models=[produce({**frame,'_sharedExactPoleBreaks':True} if frame.get('function')=='TAN' else frame) for frame in frames]
    if models[0]['transform']!=models[1]['transform']:
        raise ValueError('TRIG_SHARED_TRANSFORM_MISMATCH')
    roots=[ET.fromstring(model['svg']) for model in models]
    if any(root.tag!=_tag('svg') for root in roots):raise ValueError('TRIG_SHARED_MODEL_INVALID')
    result=ET.Element(_tag('svg'),dict(roots[0].attrib))
    for index,root in enumerate(roots):
        prefix='trig-shared-'+str(index)+'-'
        group=ET.SubElement(result,_tag('g'),{'id':prefix+'group'})
        for child in root:
            child=copy.deepcopy(child)
            for node in child.iter():
                ident=node.get('id')
                if node.get('data-role')=='curve' and frames[index]['function']=='SIN':node.set('stroke-dasharray','6 4')
                if ident is not None:node.set('id',prefix+ident)
                for key,val in node.attrib.items():
                    if 'url(#' in val or (key.endswith('href') and val.startswith('#')):
                        raise ValueError('TRIG_SHARED_MODEL_REFERENCE_UNSUPPORTED')
            group.append(child)
    branches=[row for model in models for row in model.get('sampling',{}).get('branches',[])]
    return {'svg':ET.tostring(result,encoding='unicode'),'transform':models[0]['transform'],'sampling':{'branches':branches,'branchCount':sum(model.get('sampling',{}).get('branchCount',0) for model in models),'status':'PASS' if all(model.get('sampling',{}).get('status')=='PASS' for model in models) else 'POLISH_REQUIRED'}}
