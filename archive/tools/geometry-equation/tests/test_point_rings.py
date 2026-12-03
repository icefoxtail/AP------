import sys, unittest, importlib.util, xml.etree.ElementTree as ET
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from visual_engine.engine import build
prod=Path(__file__).resolve().parents[1]/'production';sys.path.insert(0,str(prod))
spec=importlib.util.spec_from_file_location('marks_observer',prod/'plane-marks-observer-worker.py');obs=importlib.util.module_from_spec(spec);spec.loader.exec_module(obs)

def plan(rings=True):
 objects=[]
 for y in range(3):
  for x in range(3):
   pid='O' if (x,y)==(0,0) else f'P{x}{y}'
   row={'id':pid,'kind':'POINT','at':[x,y],'name':None}
   if rings and y==0:row['pointRing']=True
   objects.append(row)
 return {'id':'ring-test','visualType':'coordinate_geometry','viewport':{'xMin':-1,'xMax':3,'yMin':-1,'yMax':3,'width':520,'height':480,'panel':0},'axes':False,'sourceFacts':{},'derivedFacts':{},'displayFacts':{},'objects':objects}

def observer(root,frame):
 errors=[];peer={'O':(0,0),'P10':(1,0),'P20':(2,0)}
 forward=lambda p:(frame['originX']+p[0]*frame['sx'],frame['originY']-p[1]*frame['sy'])
 obs.audit_point_rings({'pointRings':{'points':list(peer),'meaning':'반드시 포함'}},root,lambda p:peer[p],forward,errors,{'width':520,'height':480})
 return errors

class RingTests(unittest.TestCase):
 def setUp(self):
  self.out=build(plan());self.root=ET.fromstring(self.out['svg']);self.frame=self.out['witness']['coordinateModel']
 def ring(self):return next(n for n in self.root.iter() if n.get('data-role')=='point-ring' and n.get('data-owner')=='O')
 def test_render_and_legacy(self):
  self.assertEqual(observer(self.root,self.frame),[]);old=ET.fromstring(build(plan(False))['svg']);self.assertFalse(any(n.get('data-role')=='point-ring' for n in old.iter()))
 def test_tamper(self):
  ring=self.ring()
  for key,value in [('cx',str(float(ring.get('cx'))+8)),('stroke','#e00'),('opacity','0'),('r','0.01'),('data-owner','P01')]:
   root=ET.fromstring(self.out['svg']);n=next(n for n in root.iter() if n.get('data-role')=='point-ring' and n.get('data-owner')=='O');n.set(key,value);self.assertTrue(observer(root,self.frame),(key,value))
  root=ET.fromstring(self.out['svg']);n=next(n for n in root.iter() if n.get('data-role')=='point-ring' and n.get('data-owner')=='O');parents={c:p for p in root.iter() for c in p};parents[n].remove(n);self.assertTrue(observer(root,self.frame))
  root=ET.fromstring(self.out['svg']);n=next(n for n in root.iter() if n.get('data-role')=='point-ring' and n.get('data-owner')=='O');parents={c:p for p in root.iter() for c in p};parents[n].append(ET.fromstring(ET.tostring(n)));self.assertTrue(observer(root,self.frame))
  root=ET.fromstring(self.out['svg']);n=next(n for n in root.iter() if n.get('data-role')=='point-ring' and n.get('data-owner')=='O');parents={c:p for p in root.iter() for c in p};parents[n].set('opacity','0');self.assertTrue(observer(root,self.frame))
  root=ET.fromstring(self.out['svg']);n=next(n for n in root.iter() if n.get('data-role')=='point' and n.get('id')=='O');n.set('fill','#fff');self.assertTrue(observer(root,self.frame))
 def test_viewport_tamper(self):
  for attr,value in [('viewBox','1000 1000 520 480'),('width','1000'),('preserveAspectRatio','none')]:
   root=ET.fromstring(self.out['svg']);root.set(attr,value);self.assertIn('POINT_RING_VIEWPORT_INVALID',observer(root,self.frame))
  root=ET.fromstring(self.out['svg']);n=next(n for n in root.iter() if n.get('data-role')=='point-ring' and n.get('data-owner')=='O');n.set('cx','1');self.assertTrue(observer(root,self.frame))
 def test_neighbor_refused(self):
  p=plan();p['objects'][1]['at']=[0.0001,0];
  with self.assertRaisesRegex(ValueError,'POINT_RING_NEIGHBOR_TOO_CLOSE'):build(p)
 def test_open_conflict_refused(self):
  p=plan();p['objects'][0]['markerState']='OPEN'
  with self.assertRaisesRegex(ValueError,'INVALID_POINT_RING'):build(p)
if __name__=='__main__':unittest.main()
