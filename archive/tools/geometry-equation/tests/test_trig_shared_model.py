import copy,sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"production"))
from xml.etree import ElementTree as ET
from trig_shared_frame import shared_frame
from graph_framing import fit_overview
from graph_spike import produce
from graph_observer import audit
from trig_shared_model import produce_shared
from trig_shared_observer import observe_shared,observe_shared_final

def source(fn, coeff):
 return {'family':'trigonometric','function':fn,'coefficients':coeff,'phasePi':'0','sourceDomain':{'kind':'INTERVAL_PI','rangePi':['0','1'],'states':['CLOSED','CLOSED']},'axisTickPi':True,'axisTickValues':{'x':['1/3','1/2'],'y':[]}}
class ModelTests(unittest.TestCase):
 def setUp(self):
  self.f=shared_frame(source('TAN',['1','1','0']),source('SIN',['2','1','0']));self.model=produce_shared(self.f)
 def test_graph_worker_contract_keeps_authored_sources_and_audits_model(self):
  pair=[source('TAN',['1','1','0']),source('SIN',['2','1','0'])]
  pair[0]['sourceDomain']={'kind':'ALL_REALS_WITH_TAN_POLES'}
  plan=fit_overview({'family':'trigonometric','sharedTrig':pair})['graphPlan']
  wrong=copy.deepcopy(pair);wrong[0]['extra']='ignored'
  with self.assertRaisesRegex(ValueError,'TRIG_SHARED_INPUT_INVALID'):fit_overview({'family':'trigonometric','sharedTrig':wrong})
  wrong=copy.deepcopy(pair);wrong[0]['sourceDomain']={'kind':'ALL_REALS'}
  with self.assertRaisesRegex(ValueError,'TRIG_SHARED_TAN_SOURCE_DOMAIN_UNSUPPORTED'):fit_overview({'family':'trigonometric','sharedTrig':wrong})
  self.assertEqual(plan['sourceDomain'],{'kind':'ALL_REALS_WITH_TAN_POLES'})
  self.assertEqual(plan['trigSharedFrames'][0]['sourceDomain'],pair[1]['sourceDomain'])
  model=produce(plan)
  self.assertEqual(audit(plan,model['svg'],model['transform'],model=True)['status'],'PASS')
  tampered=copy.deepcopy(plan);tampered['sharedTrig'][1]['coefficients'][0]='3'
  self.assertEqual(audit(tampered,model['svg'],model['transform'],model=True)['status'],'FAIL')
 def test_mismatched_domains_or_tick_contract_are_refused(self):
  a=source('TAN',['1','1','0']);b=source('SIN',['2','1','0'])
  b['sourceDomain']['rangePi'][1]='2'
  with self.assertRaisesRegex(ValueError,'TRIG_SHARED_SOURCE_DOMAIN_MISMATCH'):shared_frame(a,b)
  b=source('SIN',['2','1','0']);b['axisTickValues']['x']=['1/2']
  with self.assertRaisesRegex(ValueError,'TRIG_SHARED_TICK_MISMATCH'):shared_frame(a,b)
  b=source('COS',['2','1','0'])
  with self.assertRaisesRegex(ValueError,'TRIG_SHARED_FUNCTIONS_UNSUPPORTED'):shared_frame(a,b)
 def test_combined_svg_observes_both_real_curves_and_exact_pole(self):
  self.assertEqual(self.f[0]['trigIntervalFeatures']['poles'][0]['x'],'1/2')
  self.assertEqual(observe_shared(self.f,self.model['svg'],self.model['transform']),{'status':'PASS','errors':[]})
 def test_omitted_pole_fails(self):
  root=ET.fromstring(self.model['svg']);found=False
  for parent in root.iter():
   for node in list(parent):
    if node.get('data-role')=='trig-pole':parent.remove(node);found=True
  self.assertTrue(found)
  self.assertEqual(observe_shared(self.f,ET.tostring(root,encoding='unicode'),self.model['transform'])['status'],'FAIL')
 def test_deleting_one_curve_fails(self):
  root=ET.fromstring(self.model['svg']);root.remove(root[1]);self.assertEqual(observe_shared(self.f,ET.tostring(root,encoding='unicode'),self.model['transform'])['status'],'FAIL')
 def test_removing_sine_style_fails(self):
  root=ET.fromstring(self.model['svg'])
  for node in root[1].iter():
   if node.get('data-role')=='curve':node.attrib.pop('stroke-dasharray',None)
  self.assertIn('TRIG_SHARED_CURVE_STYLE',observe_shared(self.f,ET.tostring(root,encoding='unicode'),self.model['transform'])['errors'])
 def test_extra_unowned_primitive_fails(self):
  root=ET.fromstring(self.model['svg']);ET.SubElement(root[0],'{http://www.w3.org/2000/svg}circle',{'id':'trig-shared-0-extra','cx':'0','cy':'0','r':'1'})
  self.assertIn('TRIG_SHARED_PRIMITIVE_INVENTORY',observe_shared(self.f,ET.tostring(root,encoding='unicode'),self.model['transform'])['errors'])
 def test_flat_composite_observed_per_curve(self):
  grouped=ET.fromstring(self.model['svg']);flat=ET.Element(grouped.tag,dict(grouped.attrib))
  for i,group in enumerate(grouped):
   prefix=f'trig-shared-{i}-'
   for node in group:
    if i==1 and node.get('data-role')=='interval-endpoint':continue
    ident=node.get('id');node.set('id',ident[len(prefix):] if i==0 else 'sin-'+ident[len(prefix):])
    if node.get('data-role')=='curve':node.set('data-branch','REF_TAN' if i==0 else 'REF_SIN')
    flat.append(node)
  t=self.model['transform'];ns='{http://www.w3.org/2000/svg}'
  for name,branch,worldx,codes in [('tan-label','REF_TAN',1.2,['1D466','3D','74','61','6E','2061','28','1D465','29']),('sin-label','REF_SIN',2.1,['1D466','3D','32','73','69','6E','2061','28','1D465','29'])]:
   curves=[node for node in flat if node.get('data-role')=='curve' and node.get('data-branch')==branch]
   samples=[]
   for curve in curves:
    for pair in curve.get('points').split():
     x,y=map(float,pair.split(','));samples.append((abs(x-(t['originX']+worldx*t['sx'])),x,y))
   _,x,y=min(samples)
   group=ET.SubElement(flat,ns+'g',{'id':name,'transform':f'translate({x} {y})'})
   child=ET.SubElement(group,ns+'svg',{'width':'1','height':'1'})
   for code in codes:ET.SubElement(child,ns+'path',{'data-c':code})
  ix=t['originX']+__import__('math').pi/3*t['sx'];iy=t['originY']-__import__('math').sqrt(3)*t['sy']
  ET.SubElement(flat,ns+'circle',{'id':'trig-shared-intersection','data-role':'point','cx':str(ix),'cy':str(iy),'r':'3.2','fill':'#111'})
  g=ET.SubElement(flat,ns+'g',{'id':'trig-shared-intersection-coordinates','data-owner':'trig-shared-intersection','transform':f'translate({ix-5} {iy-5})'})
  text=ET.SubElement(g,ns+'svg',{'width':'1','height':'1'})
  ET.SubElement(text,ns+'path',{'data-c':'28'})
  frac=ET.SubElement(text,ns+'g',{'data-mml-node':'mfrac'})
  for code in ['1D70B','33']:ET.SubElement(frac,ns+'path',{'data-c':code})
  ET.SubElement(text,ns+'path',{'data-c':'2C'})
  root=ET.SubElement(text,ns+'g',{'data-mml-node':'msqrt'})
  for code in ['33','221A']:ET.SubElement(root,ns+'path',{'data-c':code})
  ET.SubElement(text,ns+'path',{'data-c':'29'})
  svg=ET.tostring(flat,encoding='unicode')
  self.assertEqual(observe_shared_final(self.f,svg,self.model['transform']),{'status':'PASS','errors':[]})
  tampered=ET.fromstring(svg)
  for n in tampered.iter():
   if n.get('id')=='sin-label':next(k for k in n.iter() if k.get('data-c')=='73').set('data-c','74')
  self.assertIn('TRIG_SHARED_LABEL_GLYPHS:SIN',observe_shared_final(self.f,ET.tostring(tampered,encoding='unicode'),self.model['transform'])['errors'])
  for node in list(flat):
   if node.get('data-role')=='trig-pole':flat.remove(node)
  self.assertEqual(observe_shared_final(self.f,ET.tostring(flat,encoding='unicode'),self.model['transform'])['status'],'FAIL')
 def test_changed_pole_value_fails(self):
  bad=copy.deepcopy(self.f);bad[0]['trigIntervalFeatures']['poles'][0]['x']='2/3';self.assertEqual(observe_shared(bad,self.model['svg'],self.model['transform'])['status'],'FAIL')
if __name__=='__main__':unittest.main()
