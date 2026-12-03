"""Bounded shared-frame construction for tangent and sine.

Relies on the existing single-curve trigonometric framer and independent auditor.
Never replaces the exact interval or pole inventory with sampled approximations.
"""
from graph_framing import fit_overview


def shared_frame(first, second):
    if not isinstance(first, dict) or not isinstance(second, dict):
        raise ValueError('TRIG_SHARED_INPUT_INVALID')
    if {first.get('function'), second.get('function')} != {'TAN', 'SIN'}:
        raise ValueError('TRIG_SHARED_FUNCTIONS_UNSUPPORTED')
    if any(row.get('family') != 'trigonometric' for row in (first, second)):
        raise ValueError('TRIG_SHARED_INPUT_INVALID')
    if first.get('sourceDomain') != second.get('sourceDomain'):
        raise ValueError('TRIG_SHARED_SOURCE_DOMAIN_MISMATCH')
    if not isinstance(first.get('sourceDomain'), dict) or first['sourceDomain'].get('kind') != 'INTERVAL_PI':
        raise ValueError('TRIG_SHARED_DOMAIN_UNSUPPORTED')
    if any(first.get(key) != second.get(key) for key in ('axisTickPi', 'axisTickValues')):
        raise ValueError('TRIG_SHARED_TICK_MISMATCH')
    # Initial bounded contract: the shared endpoints really coincide (0 and pi),
    # so a single pair of endpoint marks represents both curves without erasing
    # a different open/closed state or a different height.
    domain=first['sourceDomain']
    if domain != {'kind':'INTERVAL_PI','rangePi':['0','1'],'states':['CLOSED','CLOSED']}:
        raise ValueError('TRIG_SHARED_DOMAIN_UNSUPPORTED')
    tan=first if first['function']=='TAN' else second
    sine=second if first['function']=='TAN' else first
    if tan.get('coefficients')!=['1','1','0'] or tan.get('phasePi','0')!='0':
        raise ValueError('TRIG_SHARED_TAN_UNSUPPORTED')
    coeff=sine.get('coefficients')
    if coeff!=['2','1','0'] or sine.get('phasePi','0')!='0':
        raise ValueError('TRIG_SHARED_SIN_UNSUPPORTED')
    if any(row.get('referenceLines') or row.get('absolute') for row in (first, second)):
        raise ValueError('TRIG_SHARED_OPTION_UNSUPPORTED')
    frames = [fit_overview(row)['graphPlan'] for row in (first, second)]
    if any(frame.get('overviewPolicy') != 'TRIGONOMETRIC_INTERVAL_OVERVIEW_v2' for frame in frames):
        raise ValueError('TRIG_SHARED_INTERVAL_V2_REQUIRED')
    if frames[0]['domain'] != frames[1]['domain']:
        raise ValueError('TRIG_SHARED_DRAW_DOMAIN_MISMATCH')
    viewports = [row['viewport'] for row in frames]
    common = [min(row[0] for row in viewports), max(row[1] for row in viewports),
              min(row[2] for row in viewports), max(row[3] for row in viewports)]
    return [{**row, 'viewport': common[:]} for row in frames]


def fit_shared(plan):
    if set(plan)!={'family','sharedTrig'} or plan.get('family')!='trigonometric':
        raise ValueError('TRIG_SHARED_INPUT_INVALID')
    pair=plan['sharedTrig']
    if not isinstance(pair,list) or len(pair)!=2 or [p.get('function') if isinstance(p,dict) else None for p in pair]!=['TAN','SIN']:
        raise ValueError('TRIG_SHARED_FUNCTIONS_UNSUPPORTED')
    allowed={'family','function','coefficients','phasePi','sourceDomain','axisTickPi','axisTickValues'}
    if any(set(row)!=allowed or row.get('axisTickPi') is not True for row in pair):
        raise ValueError('TRIG_SHARED_INPUT_INVALID')
    if pair[0].get('sourceDomain')!={'kind':'ALL_REALS_WITH_TAN_POLES'}:
        raise ValueError('TRIG_SHARED_TAN_SOURCE_DOMAIN_UNSUPPORTED')
    # The tangent's mathematical domain remains all reals except its poles.
    # The sin interval is only the requested shared display window for tangent.
    tan_display={**pair[0],'sourceDomain':pair[1].get('sourceDomain')}
    frames=shared_frame(tan_display,pair[1])
    first=frames[0]
    graph={**first,'sourceDomain':pair[0]['sourceDomain'],'overviewPolicy':'TRIG_SHARED_TAN_SIN_v1','sharedTrig':pair,'trigSharedFrames':frames}
    return {'graphPlan':graph,'policy':'TRIG_SHARED_TAN_SIN_v1','sourceDomainPreserved':True,'displayOnly':True,'features':{'curves':['TAN','SIN']},'originalDisplay':{'domain':None,'viewport':None}}
