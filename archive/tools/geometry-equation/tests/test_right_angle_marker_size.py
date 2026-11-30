"""Raw SVG regression for opt-in plane right angle marker geometry and stroke."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import unittest

WORKER = Path(__file__).resolve().parents[1] / 'production' / 'primitive-observer-worker.py'
CIRCLES = ''.join(f'<circle id="{i}" data-role="point" cx="{x}" cy="{y}" r="3.2"/>'
                  for i, x, y in [('C', 20, 20), ('R', 20, 100), ('P', 120, 100)])
POINTS = {'C': [0, 4], 'R': [0, 0], 'P': [5, 0]}


def audit(marker_size=None, coords='20,78 42,78 42,100', stroke='1.6', extra='', points=POINTS, circles=CIRCLES):
    angle = {'id': 'raR', 'refs': ['C', 'R', 'P']}
    if marker_size is not None:
        angle['markerSize'] = marker_size
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg">{circles}'
           f'<polyline id="raR" data-role="indicator" stroke="#111" stroke-width="{stroke}" fill="none" '
           f'points="{coords}" {extra}/></svg>')
    payload = {'points': points, 'svg': svg, 'rightAngles': [angle], 'fragments': {},
               'transform': {'originX': 20, 'originY': 100, 'sx': 20, 'sy': 20}}
    blob = json.dumps(payload, separators=(',', ':'))
    wire = {'wireVersion': 'APMATH_VISUAL_WIRE_v1', 'canonicalBlob': blob,
            'objectSha256': 'sha256:' + hashlib.sha256(blob.encode()).hexdigest()}
    worker = subprocess.run([sys.executable, '-X', 'utf8', str(WORKER)], input=json.dumps(wire), check=True,
                            text=True, capture_output=True, env={**os.environ, 'PYTHONDONTWRITEBYTECODE': '1'})
    result = json.loads(worker.stdout)
    if result['status'] != 'OK':
        raise AssertionError(result)
    return result['result']


class RightAngleMarkerTests(unittest.TestCase):
    def test_both_legs_and_stroke_are_bound_to_raw_svg(self):
        result = audit(22)
        self.assertEqual(result['status'], 'PASS', result['errors'])
        observed = next(row for row in result['observations'] if row['id'] == 'raR')
        self.assertEqual(observed['observedMarkerLegsPx'], [22, 22])
        self.assertEqual(observed['observedMarkerStroke'], '1.6')

    def test_unequal_legs_thinner_stroke_wrong_owner_and_style_override_are_rejected(self):
        self.assertIn('RIGHT_ANGLE_MARKER_SIZE_MISMATCH:raR', audit(22, coords='20,80 42,80 42,100')['errors'])
        self.assertIn('RIGHT_ANGLE_MARKER_STROKE_MISMATCH:raR', audit(22, stroke='0.8')['errors'])
        self.assertIn('RIGHT_ANGLE_MARKER_STROKE_MISMATCH:raR', audit(22, extra='style="stroke:none"')['errors'])
        self.assertIn('RIGHT_ANGLE_MARKER_STROKE_MISMATCH:raR', audit(22, extra='stroke-opacity="0"')['errors'])
        self.assertIn('RIGHT_ANGLE_RAY_OWNER_MISMATCH', audit(22, coords='20,122 42,122 42,100')['errors'])
        self.assertIn('RIGHT_ANGLE_MARKER_RAY_TOO_SHORT:raR',
                      audit(22, points={**POINTS, 'C': [0, 1]}, circles=CIRCLES.replace('cy="20"', 'cy="80"'))['errors'])

    def test_omission_preserves_the_legacy_observation(self):
        result = audit(coords='20,90 30,90 30,100', stroke='0.8')
        self.assertEqual(result['status'], 'PASS', result['errors'])
        observed = next(row for row in result['observations'] if row['id'] == 'raR')
        self.assertNotIn('observedMarkerLegsPx', observed)


if __name__ == '__main__':
    unittest.main()
