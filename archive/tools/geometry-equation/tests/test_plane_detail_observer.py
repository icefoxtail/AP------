"""Read clipped q18-like geometry from an independent SVG fixture."""
import math
from pathlib import Path
import sys
import unittest
import xml.etree.ElementTree as ET

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'production'))
from plane_detail_observer import observe_detail

HEIGHT = 15 * math.sqrt(3) / 2
POINTS = {'B': (0, 0), 'A': (8, 0), 'C': (7.5, HEIGHT), 'P': (7.6, 0.8 * HEIGHT), 'Q': (7.6, 0)}
FRAME = {'originX': 20, 'originY': 400, 'sx': 25, 'sy': 25}
ROW = {'id': 'zoom', 'kind': 'DETAIL', 'focus': ['A', 'Q'], 'segments': ['sAB', 'sAC', 'sPQ'],
       'rightAngle': 'raQ', 'window': [6.6, 8.6, -0.7, 2.6], 'scale': 4}
PLAN = {'points': POINTS, 'transform': FRAME, 'hiddenPointNames': ['Q'],
        'marks': {'textLabels': [{'id': 'qFoot', 'at': 'Q', 'text': 'Q', 'labelKind': 'MATH'}]},
        'segments': [{'id': 'sAB', 'refs': ['A', 'B']}, {'id': 'sAC', 'refs': ['A', 'C']},
                     {'id': 'sPQ', 'refs': ['P', 'Q'], 'dashed': True, 'emphasis': 'BOLD'}],
        'rightAngles': [{'id': 'raQ', 'refs': ['B', 'Q', 'P']}]}


def inverse(x, y):
    return (x - 20) / 25, (400 - y) / 25


def screen(q):
    return 20 + 25 * q[0], 400 - 25 * q[1]


def crop(q):
    return 13.5 + 4 * (q[0] - 7.6), 3.5 + 4 * q[1]


def fixture():
    root = ET.Element('svg')

    def point(oid, at):
        x, y = screen(at)
        ET.SubElement(root, 'circle', {'id': oid, 'data-role': 'point', 'cx': str(x), 'cy': str(y)})

    def label(oid, owner, glyph):
        group = ET.SubElement(root, 'g', {'id': oid, 'data-owner': owner})
        ET.SubElement(group, 'path', {'data-c': glyph})

    def line(oid, ends, width='1.6', dash='', role='line', stroke='#111'):
        (x1, y1), (x2, y2) = (screen(q) for q in ends)
        ET.SubElement(root, 'line', {'id': oid, 'data-role': role, 'stroke': stroke, 'stroke-width': width,
                       'stroke-dasharray': dash, 'x1': str(x1), 'y1': str(y1), 'x2': str(x2), 'y2': str(y2)})

    for pid, at in POINTS.items():
        point(pid, at)
    for pid, glyph in [('A', '41'), ('Q', '51')]:
        point('zoom__' + pid, crop(POINTS[pid]))
        label('zoom__' + pid + '-name', 'zoom__' + pid, glyph)
        label('A-name' if pid == 'A' else 'qFoot', pid, glyph)
    line('zoom__crop-sAB', (crop(POINTS['A']), crop((6.6, 0))))
    line('zoom__crop-sAC', (crop(POINTS['A']), crop((8 - 1.3 / HEIGHT, 2.6))))
    line('zoom__crop-sPQ', (crop((7.6, 2.6)), crop(POINTS['Q'])), width='3.2', dash='6 4')
    line('zoom__g1', (POINTS['Q'], crop(POINTS['Q'])), width='0.8', dash='2 4', role='guide', stroke='#8a8a8a')
    x, y = screen(crop(POINTS['Q']))
    ET.SubElement(root, 'polyline', {'id': 'zoom__square', 'data-role': 'indicator', 'stroke-width': '1.6',
                                    'points': f'{x-22},{y} {x-22},{y-22} {x},{y-22}'})
    # Reparse exactly what an SVG observer receives.
    return {node.get('id'): node for node in ET.fromstring(ET.tostring(root)).iter() if node.get('id')}


class DetailObserverTest(unittest.TestCase):
    def observe(self, elements):
        errors, observations = [], []
        guide = observe_detail(ROW, PLAN, elements, inverse, errors, observations)
        self.assertEqual(guide, 'zoom__g1')
        self.assertEqual(observations[0]['kind'], 'DETAIL')
        return errors

    def test_real_aq_gap_and_clipped_pq_ac(self):
        self.assertEqual(self.observe(fixture()), [])

    def test_tampered_svg_is_rejected(self):
        cases = [
            ('zoom__A', 'cx', '500', 'FOCUS_PROJECTION_MISMATCH:zoom:A'),
            ('zoom__Q-name', 'data-owner', 'zoom__A', 'NAME_MISMATCH:zoom:Q'),
            ('zoom__crop-sAC', 'x2', '500', 'SEGMENT_PROJECTION_MISMATCH:zoom:sAC'),
            ('zoom__crop-sPQ', 'stroke-dasharray', '', 'SEGMENT_STYLE_MISMATCH:zoom:sPQ'),
            ('zoom__g1', 'x1', '0', 'GUIDE_PROJECTION_MISMATCH:zoom'),
            ('zoom__square', 'points', '1,2 3,4 5,6', 'SQUARE_GEOMETRY_MISMATCH:zoom'),
        ]
        for oid, attr, value, finding in cases:
            with self.subTest(oid=oid, attr=attr):
                elements = fixture()
                elements[oid].set(attr, value)
                self.assertIn('DETAIL_CALLOUT_' + finding, self.observe(elements))


if __name__ == '__main__':
    unittest.main()
