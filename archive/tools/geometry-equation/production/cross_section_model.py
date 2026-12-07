"""Bounded cross-section model. Reuses the production math expression parser; no eval."""
import math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from visual_engine.math_expression import parse, evaluate, serialize

def value(expr, env):
    if not isinstance(expr,str) or len(expr)>200: raise ValueError('SECTION_EXPRESSION_INVALID')
    result=evaluate(parse(expr),env)
    if isinstance(result,(bool,complex,tuple)) or not math.isfinite(float(result)): raise ValueError('SECTION_EXPRESSION_INVALID')
    return float(result)

def closed_interval_domain(side, bounds, parameters):
    """Prove every original AST node is real and continuous on exact bounds.

    Each child is visited before its parent, so cancellation or a zero multiplier
    cannot erase a forbidden denominator. Unknown symbolic results fail closed.
    """
    import sympy as S
    from sympy.calculus.util import continuous_domain
    x=S.Symbol('x', real=True)
    functions={'sqrt':S.sqrt,'sin':S.sin,'cos':S.cos,'tan':S.tan,
               'ln':S.log,'log':S.log,'exp':S.exp,'abs':S.Abs}
    env={'pi':S.pi,'e':S.E}
    def convert(node, interval=None, allow_x=True):
        k=node.kind
        if k=='number':return S.Rational(node.value)
        if k=='symbol':
            if node.value=='x' and allow_x:return x
            if node.value in env:return env[node.value]
            raise ValueError('SECTION_EXPRESSION_SYMBOL_INVALID')
        if k=='group':return convert(node.args[0],interval,allow_x)
        if k=='unary' and node.value in ('+','-'):
            a=convert(node.args[0],interval,allow_x);return -a if node.value=='-' else a
        if k=='call' and len(node.args)==2 and node.args[0].kind=='symbol' and node.args[0].value in functions:
            result=functions[node.args[0].value](convert(node.args[1],interval,allow_x))
        elif k=='binary' and node.value in ('+','-','*','/','^'):
            a,b=(convert(v,interval,allow_x) for v in node.args)
            if node.value=='/' and interval is not None:
                try: zeros=S.solveset(b,x,domain=interval)
                except (NotImplementedError,TypeError,ValueError):raise ValueError('SECTION_DOMAIN_UNPROVEN') from None
                if zeros!=S.EmptySet:
                    if zeros.is_empty is False:raise ValueError('SECTION_DOMAIN_UNDEFINED')
                    raise ValueError('SECTION_DOMAIN_UNPROVEN')
            result={'+':lambda:S.Add(a,b,evaluate=False),'-':lambda:S.Add(a,-b,evaluate=False),
                    '*':lambda:S.Mul(a,b,evaluate=False),'/':lambda:S.Mul(a,S.Pow(b,-1,evaluate=False),evaluate=False),
                    '^':lambda:S.Pow(a,b,evaluate=False)}[node.value]()
        else:raise ValueError('SECTION_EXPRESSION_UNSUPPORTED')
        if interval is not None:
            try:
                missing=interval-continuous_domain(result,x,interval)
                if missing!=S.EmptySet:
                    if missing.is_empty is False:raise ValueError('SECTION_DOMAIN_UNDEFINED')
                    raise ValueError('SECTION_DOMAIN_UNPROVEN')
            except (NotImplementedError,TypeError,AttributeError,ZeroDivisionError):raise ValueError('SECTION_DOMAIN_UNPROVEN') from None
        return result
    for key,raw in parameters.items():
        exact=convert(parse(raw),allow_x=False)
        if exact.is_real is not True or exact.is_finite is not True or exact.is_positive is not True:raise ValueError('SECTION_PARAMETER_INVALID')
        env[key]=exact
    exact_bounds=[convert(parse(raw),allow_x=False) for raw in bounds]
    if any(v.is_real is not True or v.is_finite is not True for v in exact_bounds):raise ValueError('SECTION_DOMAIN_INVALID')
    if (exact_bounds[1]-exact_bounds[0]).is_positive is not True:raise ValueError('SECTION_DOMAIN_UNPROVEN')
    interval=S.Interval(*exact_bounds)
    expression=convert(parse(side),interval)
    # A real square root exists exactly when its original argument is nonnegative.
    # Keep the outer power unevaluated so simplification cannot discard a sign condition.
    try:
        nonnegative_domain=continuous_domain(S.Pow(expression,S.Rational(1,2),evaluate=False),x,interval)
        missing=interval-nonnegative_domain
        if missing!=S.EmptySet:
            if missing.is_empty is False:raise ValueError('SECTION_SIDE_NEGATIVE')
            raise ValueError('SECTION_SIDE_SIGN_UNPROVEN')
    except (NotImplementedError,TypeError,AttributeError,ZeroDivisionError):raise ValueError('SECTION_SIDE_SIGN_UNPROVEN') from None

def section_model(s):
    if not isinstance(s,dict) or set(s)-{'axis','shape','domain','side','sample','names','parameter'}: raise ValueError('SECTION_FIELDS_INVALID')
    axis,shape=s.get('axis'),s.get('shape')
    if axis not in ('X','Z') or shape not in ('SQUARE','EQUILATERAL','RIGHT_ISOSCELES') or (axis=='X' and shape=='RIGHT_ISOSCELES') or (axis=='Z' and shape=='EQUILATERAL'): raise ValueError('SECTION_SHAPE_UNSUPPORTED')
    bounds=s.get('domain')
    if not isinstance(bounds,list) or len(bounds)!=2: raise ValueError('SECTION_DOMAIN_INVALID')
    params=s.get('parameter',{})
    if not isinstance(params,dict) or set(params)-{'k'}: raise ValueError('SECTION_PARAMETER_INVALID')
    env={key:value(val,{}) for key,val in params.items()}
    if any(v<=0 for v in env.values()): raise ValueError('SECTION_PARAMETER_INVALID')
    lo,hi=(value(v,{}) for v in bounds);sample=value(s.get('sample'),env)
    if not -1000<=lo<hi<=1000 or not lo<sample<hi: raise ValueError('SECTION_DOMAIN_INVALID')
    names=s.get('names',{})
    if not isinstance(names,dict) or set(names)-{'axis','curve'} or any(v not in ('P','Q') for v in names.values()) or len(set(names.values()))!=len(names): raise ValueError('SECTION_NAMES_INVALID')
    if axis=='Z' and names: raise ValueError('SECTION_NAMES_INVALID')
    tree=parse(s['side'])
    closed_interval_domain(s['side'],bounds,params)
    rows=[]
    for i in range(101):
        x=lo+(hi-lo)*i/100
        try: y=value(s['side'],{**env,'x':x})
        except (ValueError,ZeroDivisionError,OverflowError):
            # Floating-point evaluation of an exact endpoint, e.g. 16-(sqrt(16))^2.
            if i not in (0,100): raise ValueError('SECTION_DOMAIN_UNDEFINED')
            x2=lo+(hi-lo)*(1e-12 if i==0 else 1-1e-12)
            y=value(s['side'],{**env,'x':x2})
            if abs(y)>1e-4: raise ValueError('SECTION_ENDPOINT_UNDEFINED')
            y=0
        if y < 0 or y > 10000: raise ValueError('SECTION_SIDE_INVALID')
        rows.append([x,y])
    side=value(s['side'],{**env,'x':sample})
    if side<=1e-8: raise ValueError('SECTION_SAMPLE_DEGENERATE')
    return {'axis':axis,'shape':shape,'domain':[lo,hi],'sample':sample,'sideAtSample':side,'samples':rows,'sideTex':serialize(tree,'tex'),'boundTex':[serialize(parse(v),'tex') for v in bounds],'names':names,'representativeParameter':bool(params)}
