"""Lattice-path observer: the brute-force path counts and the plans it cannot read. No Chrome here: composed figures are exercised by tests/lattice-path.test.mjs."""
import sys
import unittest
from pathlib import Path

PRODUCTION = Path(__file__).resolve().parents[1] / 'production'
sys.path.insert(0, str(PRODUCTION))
import lattice_path_observer as O

Q12 = {'grid': {'cols': 6, 'rows': 3}, 'points': {'A': [0, 0], 'B': [6, 3], 'P': [4, 1], 'Q': [4, 2]},
       'forbidden': [['P', 'Q']], 'counts': True}


class Counts(unittest.TestCase):
    def test_walking_every_path_gives_the_binomial_and_the_complement(self):
        plain = O.Plan({'grid': {'cols': 6, 'rows': 3}, 'points': {'A': [0, 0], 'B': [6, 3]}, 'counts': True})
        counts = plain.expected_counts()
        self.assertEqual(plain.total, 84)
        self.assertEqual((counts[(3, 1)], counts[(2, 2)], counts[(6, 3)]), (4, 6, 84))
        plan = O.Plan(Q12)
        counts = plan.expected_counts()
        self.assertEqual((plan.total, counts[(4, 1)], counts[(4, 2)]), (69, 5, 10))

    def test_a_required_road_keeps_only_prefixes_that_can_still_reach_it(self):
        plan = O.Plan({**Q12, 'forbidden': [], 'via': [['P', 'Q']]})
        counts = plan.expected_counts()
        self.assertEqual((plan.total, counts[(4, 2)], counts[(6, 3)]), (15, 5, 15))
        self.assertNotIn((0, 3), counts)

    def test_the_target_count_is_shown_in_a_solution_figure_unless_hidden(self):
        plan = O.Plan(Q12)
        shown = plan.shown(plan.expected_counts())
        self.assertEqual(shown[(6, 3)], 69)
        self.assertIn((0, 0), shown)
        plan = O.Plan({**Q12, 'hideTargetCount': True})
        shown = plan.shown(plan.expected_counts())
        self.assertNotIn((6, 3), shown)
        self.assertIn((0, 0), shown)

    def test_waypoint_segment_counts_are_independent_prefixes(self):
        lat = {'grid': {'cols': 4, 'rows': 3}, 'points': {'A': [0, 0], 'P': [2, 2], 'B': [4, 3]}, 'viaPoints': ['P'], 'counts': 'segments', 'hideTargetCount': False}
        plan = O.Plan(lat)
        counts = plan.expected_counts()
        self.assertEqual((plan.total, counts[(2, 2)], counts[(4, 3)]), (18, 6, 3))
        self.assertNotIn((0, 3), counts)
        cumulative = O.Plan({**lat, 'counts': True})
        self.assertEqual(cumulative.expected_counts()[(4, 3)], 18)
        for refs in ([], ['Z'], ['A'], ['P', 'P'], ['B']):
            with self.assertRaises(ValueError): O.Plan({**lat, 'viaPoints': refs})

    def test_plans_that_cannot_be_read_are_errors(self):
        for bad in ({}, {'grid': {'cols': 0, 'rows': 2}}, {'grid': {'cols': 3, 'rows': 3}, 'points': {'a': [0, 0]}},
                    {'grid': {'cols': 3, 'rows': 3}, 'points': {'A': [9, 0]}},
                    {'grid': {'cols': 3, 'rows': 3}, 'points': {'A': [0, 0]}, 'counts': True}):
            with self.assertRaises(ValueError): O.Plan(bad)
        with self.assertRaises(Exception): O.audit({'grid': {'cols': 3, 'rows': 3}}, '<svg')

class CellPairObserver(unittest.TestCase):
    def figure(self, cells):
        # Construct SVG independently from the producer: x0=46, y0=342 and unit=60.
        body = ['<rect width="332" height="384" fill="#fff"/>']
        for x,y in cells:
            body.append(f'<g data-layer="10"><rect id="cell-{x}-{y}" data-role="cell-highlight" data-cell="{x},{y}" x="{46+60*x+2}" y="{342-60*(y+1)+2}" width="56" height="56" fill="#d4d4d4" stroke="none"/></g>')
        for x in range(5):
            for y in range(6):
                for a,b in ([((x,y),(x+1,y))] if x<4 else [])+([((x,y),(x,y+1))] if y<5 else []):
                    body.append(f'<g data-layer="30"><line data-role="road" id="r-{a}-{b}" x1="{46+60*a[0]}" y1="{342-60*a[1]}" x2="{46+60*b[0]}" y2="{342-60*b[1]}" stroke="#555" stroke-width="1.6" fill="none"/></g>')
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 332 384" width="332" height="384" data-lattice-path="lattice-path-figure-v1" data-cols="4" data-rows="5">'+''.join(body)+'</svg>'

    def test_pairs_and_visual_tampering(self):
        for cells,relation in [([[0,0],[1,0]],'HORIZONTAL'),([[0,0],[0,1]],'VERTICAL'),([[0,0],[1,1]],'DIAGONAL'),([[0,1],[1,0]],'DIAGONAL')]:
            lat={'grid':{'cols':4,'rows':5},'cellPair':{'cells':cells,'relation':relation}}
            svg=self.figure(cells)
            result=O.audit(lat,svg)
            self.assertEqual(result['status'],'PASS')
            self.assertEqual(result['cellPairTotals'],{'all':190,'horizontal':15,'vertical':16,'diagonal':24})
            for corrupt in (svg.replace('width="56"','width="60"',1),svg.replace('fill="#d4d4d4"','fill="#fff"',1),svg.replace('data-cell="0,0"','data-cell="3,4"',1)):
                if corrupt != svg: self.assertEqual(O.audit(lat,corrupt)['status'],'FAIL')
            self.assertEqual(O.audit(lat,svg.replace('data-layer="10"','data-layer="10" transform="translate(2 0)"',1))['status'],'FAIL')
            self.assertEqual(O.audit(lat,svg.replace('<svg ','<svg opacity="0" ',1))['status'],'FAIL')
            self.assertEqual(O.audit(lat,svg.replace('viewBox="0 0 332 384"','viewBox="10000 10000 1 1"',1))['status'],'FAIL')
            import xml.etree.ElementTree as ET
            moved=ET.fromstring(svg)
            for element in moved.iter():
                if element.get('data-role') in ('road','cell-highlight'):
                    for key in ('x','x1','x2'):
                        if key in element.attrib: element.set(key,str(float(element.get(key))+1000))
            self.assertIn('LP_CELL_GRID_OUT_OF_VIEW',O.audit(lat,ET.tostring(moved,encoding='unicode'))['errors'])
            overlay='<g data-layer="99"><rect data-role="road" x="48" y="284" width="56" height="56" fill="#fff"/></g>'
            self.assertEqual(O.audit(lat,svg.replace('</svg>',overlay+'</svg>'))['status'],'FAIL')
        with self.assertRaises(ValueError): O.Plan({'grid':{'cols':4,'rows':5},'cellPair':{'cells':[[0,0],[1,1]],'relation':'HORIZONTAL'}})


if __name__ == '__main__':
    unittest.main()
