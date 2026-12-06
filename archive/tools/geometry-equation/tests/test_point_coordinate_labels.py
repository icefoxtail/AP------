"""E31 (4): coordinates of unnamed points with fractions on a graph (overlays.points[].coordinates:true, integers or fractions: (5/6,1/6), (0,-3/2)) and the independent graph
observer on a real composed figure (tests/e31-fixtures/overlay-fraction-coordinates.json). The coordinate construction's hidden points are read back by
tests/hidden-point-coordinates.test.mjs."""
import copy
import json
import sys
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'production'))
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from graph_framing import fit_overview
from graph_observer import audit,_ov_int_codes,_ov_curve_value,overlays_audit
from graph_framing import _overlay_exact,_overlay_curve_exact
import sympy as S

FIXTURES=Path(__file__).resolve().parent/'e31-fixtures'

BASE={'family':'piecewise-polynomial','pieces':[{'coefficients':['-3/2','2']}],'sourceDomain':{'kind':'ALL_REALS'},'domain':[-1,3],'viewport':[-1,3,-3,3],'axisTickValues':{'x':[],'y':[]},
      'overlays':{'lines':[{'id':'g','slope':'-1','intercept':'1'},{'id':'f','slope':'2','intercept':'-3/2'}],
                  'points':[{'id':'P','intersect':['g','f'],'unnamed':True,'coordinates':True,'labelDirection':'E'},{'id':'X','axis':'x','value':'3/4','unnamed':True,'coordinates':True},
                            {'id':'Y','axis':'y','value':'-3/2','unnamed':True,'coordinates':True},{'id':'Z','axis':'y','value':'1','unnamed':True,'coordinates':True}]}}
def refused(plan):
    try:fit_overview(copy.deepcopy(plan))
    except ValueError as error:return str(error)
    return None

class Framing(unittest.TestCase):
    def test_log_value_does_not_expand_the_input_grammar_or_domain(self):
        for bad in ('ln(2)','0.5','1/0','__import__(1)'):
            with self.assertRaises(ValueError):_overlay_exact(bad,'P')
        plan={'family':'logarithmic-affine','coefficients':['1','6','1','0']}
        with self.assertRaises(ValueError):_overlay_curve_exact(plan,S.Rational(-1,6))
        with self.assertRaises(ValueError):_ov_curve_value(plan,S.Rational(-1,6))
    def test_observer_recomputes_log_point_and_rejects_a_moved_svg_dot(self):
        plan={'family':'logarithmic-affine','coefficients':['1','6','1','0'],
              'domain':[-0.1,1], 'viewport':[-0.3,1.2,-0.7,2.4],
              'overlays':{'points':[{'id':'P','curveX':'1/2'}]}}
        transform={'originX':100,'originY':200,'sx':100,'sy':100,'displayScale':1}
        y=200-100*float(S.log(4))
        svg=lambda py:f'<svg xmlns="http://www.w3.org/2000/svg"><circle id="P" cx="150" cy="{py}" r="3" fill="#111"/></svg>'
        self.assertEqual(overlays_audit(plan,svg(y),transform)['status'],'PASS')
        result=overlays_audit(plan,svg(y+10),transform)
        self.assertEqual(result['status'],'FAIL')
        self.assertIn('OVERLAY_POINT_MISMATCH:P',result['errors'])
    def test_log_curve_point_keeps_exact_value_and_right_angle(self):
        plan={'family':'logarithmic-affine','coefficients':['1','6','1','0'],
              'sourceDomain':{'kind':'NATURAL_LOG_AFFINE'},'domain':[-0.1,1],
              'viewport':[-0.3,1.2,-0.7,2.4],'axisTickValues':{'x':[],'y':[]},
              'overlays':{'points':[{'id':'O','x':'0','y':'0'}, {'id':'H','x':'1/2','y':'0'}, {'id':'P','curveX':'1/2'}],
                          'segments':[{'id':'PH','from':'H','to':'P'}],
                          'rightAngles':[{'id':'r','at':'H','from':['O','P']}]}}
        result=fit_overview(copy.deepcopy(plan))['graphPlan']['overlaysFeatures']
        p=next(row for row in result['points'] if row['id']=='P')
        self.assertEqual(p['yExact'],'log(4)')
        self.assertAlmostEqual(p['y'],float(S.log(4)))
        self.assertEqual(_ov_curve_value(plan,S.Rational(1,2)),S.log(4))
        self.assertEqual(len(result['angleMarks']),1)
        plan['overlays']['points'][-1]['coordinates']=True
        self.assertIn('COORDINATE_SURD_FORM_UNSUPPORTED',refused(plan))
    def test_fractions_are_written_as_numerator_over_denominator_text(self):
        rows={row['id']:row for row in fit_overview(copy.deepcopy(BASE))['graphPlan']['overlaysFeatures']['points']}
        self.assertEqual(rows['P']['coordinates'],['5/6','1/6']);self.assertEqual(rows['X']['coordinates'],['3/4','0']);self.assertEqual(rows['Y']['coordinates'],['0','-3/2']);self.assertEqual(rows['Z']['coordinates'],['0','1'])
    def test_a_single_radical_coordinate_is_written_now_and_a_nested_one_is_refused(self):
        plan=copy.deepcopy(BASE);plan['overlays']['points'].append({'id':'W','x':'sqrt(2)','y':'1','coordinates':True})      # G5b: p+q*sqrt(r) is written (tests/test_graph_g5b.py)
        rows={row['id']:row for row in fit_overview(plan)['graphPlan']['overlaysFeatures']['points']}
        self.assertEqual(rows['W']['coordinates'],['sqrt(2)','1'])
        plan['overlays']['points'][-1]['x']='sqrt(1+sqrt(2))'
        self.assertEqual(refused(plan),'PIECEWISE_POLY_IRRATIONAL_FORM_UNSUPPORTED')
    def test_integers_are_written_as_before(self):
        plan=copy.deepcopy(BASE);plan['overlays']['points']=[{'id':'A','x':'1','y':'1','unnamed':True,'coordinates':True}]
        self.assertEqual({row['id']:row['coordinates'] for row in fit_overview(plan)['graphPlan']['overlaysFeatures']['points']},{'A':['1','1']})

class Codes(unittest.TestCase):
    def test_the_observers_glyph_codes_of_a_rational(self):
        self.assertEqual(_ov_int_codes(7),['37']);self.assertEqual(_ov_int_codes(-6),['2212','36'])
        self.assertEqual(_ov_int_codes(__import__('sympy').Rational(5,6)),['35','36']);self.assertEqual(_ov_int_codes(__import__('sympy').Rational(-3,2)),['2212','33','32'])

class Fixture:
    def __init__(self):
        data=json.loads((FIXTURES/'overlay-fraction-coordinates.json').read_text(encoding='utf-8'));self.plan=data['plan'];self.transform=data['transform'];self.svg=data['svg']
    def errors(self,plan=None,svg=None):return audit(plan or self.plan,svg or self.svg,self.transform)['errors']
    def edit(self,change):
        root=ET.fromstring(self.svg);change(root);return ET.tostring(root,encoding='unicode')
    @staticmethod
    def node(root,ident):return next(n for n in root.iter() if n.get('id')==ident)

class ComposedFigure(unittest.TestCase):
    def setUp(self):self.fx=Fixture()
    def test_the_figure_is_clean(self):
        self.assertEqual(self.fx.errors(),[])
        self.assertIn('P-coordinates-owner-leader',self.fx.svg)               # the intersection's label stands in a free sector on a leader
    def test_a_coordinate_that_is_not_the_points_is_named(self):
        plan=copy.deepcopy(self.fx.plan)
        for point in plan['overlays']['points']:
            if point['id']=='X':point['value']='1/4'                         # the figure still shows (3/4,0) beside the dot that is now the point of x=1/4
        errors=self.fx.errors(plan=plan)
        self.assertTrue(any(e.endswith(':X') and e.startswith('OVERLAY_') for e in errors),errors)
    def test_a_leader_that_does_not_start_on_its_dot_is_named(self):
        def move(root):
            node=self.fx.node(root,'P-coordinates-owner-leader');node.set('x1',str(float(node.get('x1'))+25));node.set('y1',str(float(node.get('y1'))-25))
        self.assertIn('OVERLAY_COORDINATES_LEADER_NOT_ON_OWNER:P',self.fx.errors(svg=self.fx.edit(move)))
    def test_a_leader_that_does_not_end_on_the_label_is_named(self):
        def move(root):
            node=self.fx.node(root,'P-coordinates-owner-leader');node.set('x2',str(float(node.get('x2'))-40))
        self.assertIn('OVERLAY_COORDINATES_LEADER_NOT_ON_LABEL:P',self.fx.errors(svg=self.fx.edit(move)))
    def test_a_digit_of_the_text_is_read_back(self):
        plan=copy.deepcopy(self.fx.plan)
        for point in plan['overlays']['points']:
            if point['id']=='Y':point['value']='-5/2'                        # the label still reads (0,-3/2)
        self.assertTrue(any(e.startswith('OVERLAY_COORDINATES_LABEL_TEXT_MISMATCH:Y') for e in self.fx.errors(plan=plan)),self.fx.errors(plan=plan))

if __name__=='__main__':unittest.main()
