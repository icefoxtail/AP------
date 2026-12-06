"""Small bounded expression grammar. Regex lexes tokens; trees serialize math."""
from __future__ import annotations
from dataclasses import dataclass
from fractions import Fraction
import html
import math
import re

FUNCTIONS={'sqrt':math.sqrt,'sin':math.sin,'cos':math.cos,'tan':math.tan,
           'log':math.log,'ln':math.log,'exp':math.exp,'abs':abs}
CALL_SYMBOLS=set('fghpq')|{'logb'}
VECTOR_NAME=re.compile(r'[a-z]|[A-Z]{2}')
# (EXT-20261122) vocabulary of a math label: the ASCII operators and letters it always had, plus the relation / sign / unit characters a plane figure label can carry.
# ≤ ≥ ≠ ² ³ are written as the ASCII forms before lexing (a label that says x² is x^2); ≈ ≅ ∽ ≡ ⊥ ∥ are relations, ± × ÷ : are operators, ∠ △ □ name a figure, % follows a value.
# A Korean word is a token of its own: it is read (so the refusal can say what to do), but it cannot be typeset as math (see serialize, KOREAN_WORD_NEEDS_TEXT_LABEL).
TOKEN=re.compile(r'\s*(\d+(?:\.\d+)?|[A-Za-zαβγδθπ]+|[\uac00-\ud7a3]+|<=|>=|!=|[+*/^_\-=<>()\x27,°√≈≅∽≡⊥∥±×÷:∠△□%])')
RELATIONS={'=','<','>','<=','>=','!=','≈','≅','∽','≡','⊥','∥'}
LEADING_RELATIONS={'≈','=','<','>','<=','>=','!='}   # (P-C) the relations that may open a label with nothing on their left
ASCII_FORMS=str.maketrans({'−':'-','′':"'",'≤':'<=','≥':'>=','≠':'!=','²':'^2','³':'^3','·':'*'})
FIGURE_PREFIXES={'∠':r'\angle ','△':r'\triangle ','□':r'\square '}
KOREAN_WORD=re.compile(r'[\uac00-\ud7a3]+')
# A unit written after a value: letters (cm, kg, mL), a ratio of two (km/h, m/s), optionally squared or cubed (cm^2, m^3).
UNIT_NOTATION=re.compile(r'([A-Za-z]{1,8}(?:/[A-Za-z]{1,8})?)(?:\^([23]))?')

@dataclass(frozen=True)
class Expr:
    kind: str
    value: str=''
    args: tuple=()

class Parser:
    def __init__(self,source):
        if not isinstance(source,str) or not source.strip() or len(source)>2048 or '\\' in source:
            raise ValueError('UNRESOLVED_EXPRESSION')
        source=source.strip().translate(ASCII_FORMS)   # U+2212 is the minus, U+2032 the prime; ≤ ≥ ≠ ² ³ · are their ASCII forms
        self.tokens=[];self.gaps=[];end=0   # gaps[i]: whitespace stood before token i (a digit written after a space is not an exponent or a digit of the number before it)
        while end<len(source):
            hit=TOKEN.match(source,end)
            if not hit:raise ValueError('UNSUPPORTED_MATH_TOKEN:'+source[end:end+12])
            self.tokens.append(hit[1]);self.gaps.append(hit.start(1)>end);end=hit.end()
        self.tokens.append('EOF');self.gaps.append(False);self.i=0;self.nodes=0

    def peek(self):return self.tokens[self.i]
    def take(self):v=self.peek();self.i+=1;return v
    def expect(self,value):
        if self.take()!=value:raise ValueError('MATH_DELIMITER_MISMATCH')
    def node(self,kind,value='',args=()):
        self.nodes+=1
        if self.nodes>256:raise ValueError('EXPRESSION_NODE_LIMIT')
        return Expr(kind,value,tuple(args))

    def expr(self,bp=0,depth=0):
        if depth>32:raise ValueError('EXPRESSION_DEPTH_LIMIT')
        first=self.i==0
        token=self.take()
        if first and depth==0 and bp==0 and token in LEADING_RELATIONS:
            # (P-C) a label that only states a relation to a value (≈0.84, <5, =3): the left side is the thing the label stands beside, so the relation leads
            left=self.node('relprefix',token,(self.expr(6,depth+1),))
        elif token in ('+','-','±'):left=self.node('unary',token,(self.expr(25,depth+1),))
        elif token=='(':
            rows=[self.expr(0,depth+1)]
            while self.peek()==',':self.take();rows.append(self.expr(0,depth+1))
            self.expect(')')
            left=self.node('tuple' if len(rows)>1 else 'group',args=rows)
        elif token[0].isdigit():left=self.node('number',token)
        elif token=='√':
            # (EXT-20261109-c) the root sign as typed: √3, √x, √(x-2) is sqrt of the number, the letter or the bracketed expression that follows it
            nxt=self.take()
            if nxt=='(':
                arg=self.expr(0,depth+1);self.expect(')')
            elif nxt[0].isdigit():arg=self.node('number',nxt)
            elif nxt.isalpha() and nxt!='EOF' and nxt not in FUNCTIONS:arg=self.node('symbol',nxt)
            else:raise ValueError('UNEXPECTED_MATH_TOKEN:'+nxt)
            left=self.node('call',args=(self.node('symbol','sqrt'),arg))
        elif token=='vec' and self.peek()=='(':
            # (G3) a vector name: vec(a) is the vector a (one lower-case letter), vec(AB) the vector from point A to point B (two capital letters); nothing else is accepted.
            self.take();name=self.take()
            if not VECTOR_NAME.fullmatch(name) or self.take()!=')':raise ValueError('VECTOR_LABEL_INVALID')
            left=self.node('vec',name)
        elif token in FIGURE_PREFIXES:
            # ∠ABC, △ABC, □ABCD: the sign names the figure whose letters follow it
            name=self.take()
            if name=='EOF' or not re.fullmatch(r'[A-Za-z]{1,6}',name) or name in FUNCTIONS:raise ValueError('FIGURE_NAME_INVALID:'+name)
            left=self.node('prefix',token,(self.node('symbol',name),))
        elif KOREAN_WORD.fullmatch(token):left=self.node('word',token)
        elif token.isalpha() and token!='EOF':
            if token in FUNCTIONS and self.peek()!='(':raise ValueError('FUNCTION_CALL_REQUIRED')
            left=self.node('symbol',token)
        else:raise ValueError('UNEXPECTED_MATH_TOKEN:'+token)
        while True:
            op=self.peek()
            if op=='°' and bp<=40:
                # A degree sign is a postfix on the value it follows (15° = 15 degrees): the same degree node the angle marks use.
                self.take()
                left=self.node('degree',args=(left,))
                continue
            if op=='%' and bp<=40:
                self.take()
                left=self.node('percent',args=(left,))
                continue
            if op in ("'",'_') and bp<=40:
                self.take()
                left=self.node('prime',args=(left,)) if op=="'" else self.node('subscript',args=(left,self.expr(41,depth+1)))
                continue
            base=left
            while base.kind=='prime':base=base.args[0]
            if op=='(' and base.kind=='symbol' and base.value in (FUNCTIONS.keys()|CALL_SYMBOLS) and bp<=40:
                self.take();args=[self.expr(0,depth+1)]
                while self.peek()==',':self.take();args.append(self.expr(0,depth+1))
                self.expect(')')
                if base.value in FUNCTIONS and len(args)!=1:raise ValueError('FUNCTION_ARITY')
                left=self.node('call',args=(left,*args));continue
            powers={**{relation:5 for relation in RELATIONS},':':8,'+':10,'-':10,'±':10,'*':20,'×':20,'÷':20,'/':20,'^':30}
            implicit=op=='(' or op=='√' or (op!='EOF' and (op[0].isdigit() or op.isalpha()))
            priority=20 if implicit else powers.get(op,-1)
            if priority<bp:break
            if implicit and op[0].isdigit() and self.gaps[self.i]:
                # (P-B) a digit written after a space that follows anything (x 3, (x+1) 2, 2x 3, AB 5) is drawn glued to it (x3, (x+1)2): nothing here may guess whether it is a power, a product or a name's digit
                raise ValueError('NUMBER_JUXTAPOSITION_UNCLEAR')
            if implicit and op[0].isdigit() and _number_end(left):
                # "2 3", "x=-1 0 1": digits are one token, so a number that follows a number can only be written after a space. It may be a list or a product: nothing here may guess (and draw a dot or run the digits together)
                raise ValueError('NUMBER_JUXTAPOSITION_UNCLEAR')
            if implicit:kind='implicit'
            else:self.take();kind=op
            right=self.expr(priority if op=='^' and not implicit else priority+1,depth+1)
            left=self.node('binary',kind,(left,right))
        return left

def _number_end(node):
    """The expression ends in a number (3, -3, x+3, 2^3): a number written right after it, with only a space between, is neither a list nor a product it can be told from."""
    if node.kind=='number':return True
    if node.kind=='unary':return _number_end(node.args[0])
    if node.kind=='binary':return _number_end(node.args[1])
    return False

def parse(source):
    parser=Parser(source); result=parser.expr()
    if parser.peek()!='EOF':raise ValueError('UNRESOLVED_EXPRESSION')
    return result

def parse_list(source):
    """One expression, or several joined by commas written outside brackets (a>0, b<0): a 'list' node of the parsed parts. A free text label may be a list;
    nothing else takes one (parse() still refuses a comma at the top level)."""
    if not isinstance(source,str) or not source.strip() or len(source)>2048 or '\\' in source:raise ValueError('UNRESOLVED_EXPRESSION')
    parts=[];depth=0;start=0
    for index,ch in enumerate(source):
        if ch=='(':depth+=1
        elif ch==')':depth-=1
        elif ch==',' and depth==0:parts.append(source[start:index]);start=index+1
    parts.append(source[start:])
    if len(parts)==1:return parse(source)
    return Expr('list','',tuple(parse(part) for part in parts))

def _walk(node):
    yield node
    for child in node.args:yield from _walk(child)

def _is_pi(node):return node.kind in {'symbol','constant'} and node.value in {'pi','π'}

def _degree_of_radian(node):
    """True when a degree sign sits on a radian value: pi/3° (the sign is on the 3), 4pi°, (pi/3)° all name a number of degrees that is not the radian value written.
    A formula that merely has pi and a degree value in different places (2pi*r*(60°/360°), 60°=pi/3) is not this."""
    for part in _walk(node):
        if part.kind=='degree' and any(_is_pi(inner) for inner in _walk(part.args[0])):return True
        if part.kind=='binary' and part.value=='/' and part.args[1].kind=='degree' and any(_is_pi(inner) for inner in _walk(part.args[0])) and not any(inner.kind=='degree' for inner in _walk(part.args[0])):return True
    return False

def _ends_with_degree(node):
    """The expression already ends in a degree sign (50°, x+20°, A=50°, (x+20°)): a label kind that appends the sign does not write it twice."""
    if node.kind=='degree':return True
    if node.kind=='binary' and node.value!='^':return _ends_with_degree(node.args[1])
    if node.kind in {'group','unary'}:return _ends_with_degree(node.args[0])
    return False

def _sums_a_value(node,unit):
    """A sum or difference (4+x, 12-t) that a unit is written after: the unit belongs to the whole sum, so it is bracketed (4+x) cm, even when a variable of the sum is spelled like the unit (s+1 with unit s)."""
    return node.kind=='binary' and node.value in {'+','-','±'}

def _unit_written_twice(node,name):
    """(P-B) The label already ends in the unit it is asked to carry: 6cm with unit cm would be drawn 6cm cm. True when the last factor of the value is the unit's own letters (cm, two or more letters)
    or, behind a number, any unit word (6cm with unit m is 6cm m). A lone letter after a letter (x with unit x, m with unit m) may be a variable, so it is not judged."""
    while node.kind=='binary' and node.args:
        left,right=node.args
        if node.value in {'implicit','*'} and right.kind=='symbol' and ((right.value==name and len(name)>=2) or (right.value in UNIT_WORDS and _number_end(left))):return True
        node=right
    return node.kind=='symbol' and node.value==name and len(name)>=2

def _unit_tail(unit,mode,escape):
    """A unit as it is written after a value: upright letters, a ratio (km/h) as written, a power (cm^2) raised."""
    hit=UNIT_NOTATION.fullmatch(unit)
    if hit is None:raise ValueError('KOREAN_UNIT_NEEDS_TEXT_LABEL' if re.search('[가-힣]',unit) else 'INVALID_UNIT_NOTATION')
    name,power=hit.groups()
    if mode=='tex':return r'\mathrm{'+name+'}'+('^{'+power+'}' if power else '')
    if mode=='svg':return escape(name)+('<tspan baseline-shift="super" font-size="70%">'+power+'</tspan>' if power else '')
    return name+({'2':'²','3':'³'}[power] if power else '')

def _integer_in_brackets(node):
    """The integer of a bracketed whole number: 6 for (6), -6 for (-6) (the second as a unary minus); None for anything else."""
    if node.kind!='group':return None
    inner=node.args[0]
    if inner.kind=='number' and '.' not in inner.value:return inner
    if inner.kind=='unary' and inner.value=='-' and inner.args[0].kind=='number' and '.' not in inner.args[0].value:return inner
    return None

def _unit_coefficient(node,explicit):
    """'+' for a coefficient 1 and '-' for -1 that may be left out before a letter: (1), (-1) always, a bare 1 or -1 only when it was written as a product (1*x). A bare 1 in 1cm / 1a stays (it may be a unit or a name). None otherwise."""
    def one(item):return item.kind=='number' and item.value=='1'
    if node.kind=='group':return _unit_coefficient(node.args[0],True) if node.args[0].kind in {'number','unary'} else None
    if not explicit:return None
    if one(node):return '+'
    if node.kind=='unary' and node.value=='-' and one(node.args[0]):return '-'
    return None

# A 1 beside one of these is a length, a mass or a time (1cm), not a coefficient: it stays. m, s, g, h, L are also variable names; keeping the 1 (1m) is the safe side.
UNIT_WORDS={'mm','cm','m','km','mg','g','kg','mL','L','dL','s','min','h','ha'}

def _starts_with_unit_word(node):
    while node.kind in {'binary','subscript','prime'} and node.args:node=node.args[0]
    return node.kind=='symbol' and node.value in UNIT_WORDS

def _leading_letter(node):
    while node.kind in {'binary','subscript','prime'} and node.args:node=node.args[0]
    return node.kind in {'symbol','call','vec','constant'}

def _tidy(node,lead=True):
    """(EXT-20261122) A whole-number coefficient is not bracketed: (6)x reads 6x, (-6)x reads -6x. A negative one keeps its brackets unless the product stands where a sign may lead
    (the start of the label, after a relation sign, a comma or an opening bracket); a fraction (1/2)x, a decimal and a sum keep theirs. Only the written label changes, never what it evaluates to."""
    if not node.args:return node
    if node.kind=='binary':
        op=node.value;left,right=node.args
        if op in {'*','implicit'} and _leading_letter(right):
            sign=None if _starts_with_unit_word(right) else _unit_coefficient(left,op=='*')
            if sign=='+' or (sign=='-' and lead):   # (1)x, 1*x -> x and (-1)x, -1*x -> -x: no textbook writes 1x or -1x
                kept=_tidy(right,False)
                return kept if sign=='+' else Expr('unary','-',(kept,))
            number=_integer_in_brackets(left)
            if number is not None and (number.kind=='number' or lead):left=number
        return Expr('binary',op,(_tidy(left,lead),_tidy(right,op in RELATIONS)))
    if node.kind in {'list','tuple'}:return Expr(node.kind,node.value,tuple(_tidy(child,True) for child in node.args))
    if node.kind in {'group','call'}:return Expr(node.kind,node.value,tuple(_tidy(child,True) for child in node.args))
    return Expr(node.kind,node.value,tuple(_tidy(child,False) for child in node.args))

def _leftover_integer_brackets(node,exponent=False):
    """A bracketed whole number that is still in the tree and is not an exponent (x^(2) keeps its brackets, as it always has)."""
    if node.kind=='group' and not exponent and _integer_in_brackets(node) is not None:return True
    for index,child in enumerate(node.args):
        if _leftover_integer_brackets(child,node.kind=='binary' and node.value=='^' and index==1):return True
    return False

def serialize(node,mode='tex'):
    """TeX, readable plain notation, or SVG text runs with real super/subscripts."""
    if _degree_of_radian(node):raise ValueError('DEGREE_OF_RADIAN_VALUE')
    if any(part.kind=='degree' and part.args[0].kind=='prefix' for part in _walk(node)):raise ValueError('DEGREE_LABEL_NEEDS_VALUE')   # ∠B° : a name with no value is not a number of degrees
    tidy=_tidy(node)
    # A label is written either with its whole-number brackets taken off or as it was: a bracket left on another whole number ((3)+2x+(-1)x^2) means this is not the plain form,
    # and a polynomial with half its brackets gone reads worse than either.
    if _leftover_integer_brackets(tidy):tidy=node
    return _render(tidy,mode)

def _render(node,mode,in_exponent=False):
    def s(v):return _render(v,mode,in_exponent)
    def escape(v):return html.escape(v) if mode=='svg' else v
    k=node.kind; a=node.args
    if k=='number':return node.value
    if k=='relprefix':
        if len(a)!=1:raise ValueError('NOTATION_ARITY')
        sign={'≈':r'\approx ','<=':r'\le ','>=':r'\ge ','!=':r'\ne '}.get(node.value,node.value) if mode=='tex' else {'<=':'≤','>=':'≥','!=':'≠'}.get(node.value,node.value)
        return escape(sign)+s(a[0])
    if k=='quantity':
        # A plane-mark label with a unit (cm, m, mm): the unit follows the value; after a number it is attached (3cm), after a letter one space apart (x cm).
        if len(a)!=1:raise ValueError('NOTATION_ARITY')
        tail=_unit_tail(node.value,mode,escape)
        if _unit_written_twice(a[0],UNIT_NOTATION.fullmatch(node.value).group(1)):raise ValueError('LABEL_UNIT_WRITTEN_TWICE')
        if _sums_a_value(a[0],node.value):return '('+s(a[0])+')'+(r'\,' if mode=='tex' else ' ')+tail
        spaced=_render(a[0],'plain')[-1:].isalpha()
        return s(a[0])+((r'\,' if spaced else '')+tail if mode=='tex' else (' ' if spaced else '')+tail)
    if k in {'entity','variable','constant','degree','unit'}:
        if k=='entity':
            if not re.fullmatch(r'[A-Za-z]{1,8}',node.value):raise ValueError('INVALID_ENTITY_NOTATION')
            return r'\mathrm{'+node.value+'}' if mode=='tex' else escape(node.value)
        if k=='variable':
            if not re.fullmatch(r'[A-Za-zαβγδθ]{1,16}',node.value):raise ValueError('INVALID_VARIABLE_NOTATION')
            return escape(node.value)
        if k=='constant':
            if node.value not in {'pi','π','e'}:raise ValueError('UNKNOWN_CONSTANT')
            return (r'\pi' if mode=='tex' else 'π') if node.value in {'pi','π'} else 'e'
        if len(a)!=1:raise ValueError('NOTATION_ARITY')
        if k=='degree':return s(a[0]) if _ends_with_degree(a[0]) else s(a[0])+(r'^{\circ}' if mode=='tex' else '°')
        tail=_unit_tail(node.value,mode,escape)
        if _unit_written_twice(a[0],UNIT_NOTATION.fullmatch(node.value).group(1)):raise ValueError('LABEL_UNIT_WRITTEN_TWICE')
        return (('('+s(a[0])+')') if _sums_a_value(a[0],node.value) else s(a[0]))+(r'\,'+tail if mode=='tex' else ' '+tail)
    if k=='symbol':
        if mode=='svg':return '<tspan font-style="italic">'+escape(node.value)+'</tspan>'
        return {'pi':r'\pi','π':r'\pi','α':r'\alpha','β':r'\beta','γ':r'\gamma','δ':r'\delta','θ':r'\theta'}.get(node.value,node.value) if mode=='tex' else ('π' if node.value=='pi' else node.value)
    if k=='vec':
        if not VECTOR_NAME.fullmatch(node.value):raise ValueError('VECTOR_LABEL_INVALID')
        if mode=='tex':return ('\\vec{'+node.value+'}') if len(node.value)==1 else ('\\overrightarrow{'+node.value+'}')
        if mode=='svg':return '<tspan font-style="italic">'+node.value+'</tspan>\u20d7'
        return node.value+'\u20d7'
    if k=='prefix':
        # ∠ABC, △ABC, □ABCD
        return (FIGURE_PREFIXES[node.value] if mode=='tex' else node.value)+s(a[0])
    if k=='percent':return s(a[0])+(r'\%' if mode=='tex' else '%')
    if k=='word':
        # MathJax has no Korean letters: a word typeset as math would be drawn as live text, not outlines. It is read so the refusal can name the fix.
        if mode=='tex':raise ValueError('KOREAN_WORD_NEEDS_TEXT_LABEL:'+node.value)
        return escape(node.value)
    if k=='list':return (',\\;' if mode=='tex' else ', ').join(s(v) for v in a)
    if k=='group':return '('+s(a[0])+')'
    if k=='tuple':return '('+','.join(s(v) for v in a)+')'
    if k=='unary':
        child=s(a[0]);child='('+child+')' if a[0].kind=='binary' and a[0].value in {'+','-','±','=','<','>'} else child
        return (r'\pm ' if node.value=='±' and mode=='tex' else '−' if node.value=='-' and mode!='tex' else node.value)+child
    if k in {'prime','subscript'}:
        if k=='prime':
            base=node;count=0
            while base.kind=='prime':count+=1;base=base.args[0]
            return s(base)+('^{'+r'\prime'*count+'}' if mode=='tex' else '′'*count)
        tail='′' if k=='prime' else s(a[1])
        if mode=='tex':return s(a[0])+('^{\\prime}' if k=='prime' else '_{'+tail+'}')
        if mode=='svg' and k=='subscript':return s(a[0])+'<tspan baseline-shift="sub" font-size="70%">'+tail+'</tspan>'
        return s(a[0])+('′' if k=='prime' else '_'+tail)
    if k=='call':
        name=a[0].value if a[0].kind=='symbol' else ''
        if name=='logb':
            if len(a)!=3:raise ValueError('FUNCTION_ARITY')
            base=s(a[1]);arg=s(a[2])
            if mode=='tex':return r'\log_{'+base+r'}\left('+arg+r'\right)'
            if mode=='svg':return 'log<tspan baseline-shift="sub" font-size="70%">'+base+'</tspan>('+arg+')'
            return 'log_'+base+'('+arg+')'
        if name=='sqrt':return ('\\sqrt{'+s(a[1])+'}') if mode=='tex' else '√('+s(a[1])+')'
        if name=='abs':return r'\left|'+s(a[1])+r'\right|' if mode=='tex' else '|'+s(a[1])+'|'
        if mode=='tex' and name=='ln':fn=r'\ln'
        elif mode=='tex' and name in FUNCTIONS:fn='\\'+name
        else:fn=escape(name) if name in FUNCTIONS else s(a[0])
        return fn+'('+','.join(s(v) for v in a[1:])+')'
    if k=='binary':
        left,right=a;op=node.value
        priorities={**{relation:5 for relation in RELATIONS},':':8,'+':10,'-':10,'±':10,'*':20,'×':20,'÷':20,'implicit':20,'/':20,'^':30}
        def operand(child,right_side=False):
            text=s(child)
            if child.kind=='unary' and op=='^' and not right_side:return '('+text+')'
            if child.kind!='binary':return text
            low=priorities.get(child.value,0)<priorities.get(op,0)
            equal=priorities.get(child.value,0)==priorities.get(op,0)
            wrap=low or (equal and ((right_side and op in {'-','±','/','÷','='}) or (op=='^' and not right_side)))
            return '('+text+')' if wrap else text
        if op=='^':
            # A bracketed exponent that is more than a bare number (2^(x), 2^(x+1), e^(-x)) is a superscript: the brackets are not drawn (2^{x+1}).
            # A bare number in brackets (x^(2)) keeps the brackets it always had.
            if right.kind=='group' and mode in {'tex','svg'}:
                inner=right.args[0]
                if inner.kind=='unary':inner=inner.args[0]
                if inner.kind!='number':right=right.args[0]
            if mode=='tex':return operand(left)+'^{'+_render(right,mode,True)+'}'
            if mode=='svg':return operand(left)+'<tspan baseline-shift="super" font-size="70%">'+s(right)+'</tspan>'
            return operand(left)+'^('+s(right)+')'
        if op=='/':
            # Stacked at full text size, not the 70% inline size that is too small to read in the solution column (user direction 2026-10-22).
            if mode=='tex':
                # Textbook form: the minus sign stands before the stacked fraction, not inside the numerator.
                sign='';num=left
                if left.kind=='unary' and left.value=='-' and left.args[0].kind in {'number','symbol','call'}:sign='-';num=left.args[0]
                # A bracketed numerator, as in (-3+sqrt(53))/2, is written without its brackets above the fraction bar.
                if num.kind=='group':num=num.args[0]
                if right.kind=='group':right=right.args[0]
                return sign+'{'+('' if in_exponent else '\\displaystyle')+'\\frac{'+s(num)+'}{'+s(right)+'}}'
            return (s(left) if left.kind in {'number','symbol','group','call','prime','subscript','unary'} else '('+s(left)+')')+'/'+(s(right) if right.kind in {'number','symbol','group','call','prime','subscript'} else '('+s(right)+')')
        mapped={'implicit':'','*':'\\cdot ' if mode=='tex' else '·','-':'-' if mode=='tex' else '−', '<=':'\\le ' if mode=='tex' else '≤','>=':'\\ge ' if mode=='tex' else '≥','!=':'\\ne ' if mode=='tex' else '≠',
                **({'≈':r'\approx ','≅':r'\cong ','∽':r'\sim ','≡':r'\equiv ','⊥':r'\perp ','∥':r'\parallel ','±':r'\pm ','×':r'\times ','÷':r'\div '} if mode=='tex' else {})}
        if op=='*' and mode!='svg' and left.kind=='group' and left.args[0].kind=='binary' and left.args[0].value=='/' and (left.args[0].args[0].kind=='number' or (left.args[0].args[0].kind=='unary' and left.args[0].args[0].value=='-' and left.args[0].args[0].args[0].kind=='number')) and right.kind in {'call','symbol'}:
            # (8/5)√10 reads 8√10 over 5: the factor goes into the numerator of the stacked fraction instead of sitting beside parentheses.
            numerator,denominator=left.args[0].args
            sign='-' if numerator.kind=='unary' else '';magnitude=numerator.args[0] if numerator.kind=='unary' else numerator
            # A numerator of 1 is not written: (1/2)√34 reads √34 over 2.
            top=s(right) if magnitude.kind=='number' and magnitude.value=='1' else s(magnitude)+s(right)
            if mode!='tex':return (('−' if sign else '')+top+'/'+s(denominator)) if magnitude.kind=='number' and magnitude.value=='1' else '('+s(numerator)+s(right)+')/'+s(denominator)
            return sign+'{'+('' if in_exponent else '\\displaystyle')+'\\frac{'+top+'}{'+s(denominator)+'}}'
        rt=operand(right,True)
        if op=='*' and rt and not rt[0].isdigit() and rt[0] not in '.-−':
            # Implicit product (3x, 2√5, 3(x+1)): no multiplication dot after a number, a group, or (tex only) a stacked fraction.
            if left.kind in {'number','group'} or (left.kind=='unary' and left.value=='-' and left.args[0].kind=='number') or (mode=='tex' and left.kind=='binary' and left.value=='/'):return operand(left)+rt
        lead=operand(left)
        if op=='implicit' and mode=='tex' and re.search(r'\\[A-Za-z]+$',lead) and rt[:1].isalpha():lead+=' '   # a TeX control word (the pi of pi r) ends at the next non-letter: write "pi r" with a space, never "pir"
        return lead+escape(mapped.get(op,op))+rt
    raise ValueError('UNKNOWN_AST_NODE')

def evaluate(node,values=None):
    values=values or {};k=node.kind;a=node.args
    e=lambda v:evaluate(v,values)
    if k=='number':return Fraction(node.value)
    if k=='symbol':
        if node.value in values:return values[node.value]
        if node.value in {'pi','π','e'}:return math.e if node.value=='e' else math.pi
        raise ValueError('UNRESOLVED_SYMBOL:'+node.value)
    if k=='group':return e(a[0])
    if k=='tuple':return tuple(e(v) for v in a)
    if k=='unary':return -e(a[0]) if node.value=='-' else e(a[0])
    if k=='call' and a[0].kind=='symbol' and a[0].value in FUNCTIONS:
        return FUNCTIONS[a[0].value](float(e(a[1])))
    if k=='binary':
        l,r=e(a[0]),e(a[1]);op=node.value
        if op=='+':return l+r
        if op=='-':return l-r
        if op in {'*','×','implicit'}:return l*r
        if op in {'/','÷'}:return l/r
        if op=='^':
            if abs(r)>64:raise ValueError('POWER_LIMIT')
            return l**r
        if op=='=':return l==r
        if op=='!=':return l!=r
        if op=='<':return l<r
        if op=='>':return l>r
        if op=='<=':return l<=r
        if op=='>=':return l>=r
    raise ValueError('UNEVALUABLE_EXPRESSION')

def exact_coordinate(source,numeric,source_decimal=False,values=None):
    tree=parse(source)
    if '.' in source and not source_decimal:raise ValueError('INVALID_STUDENT_DECIMAL_LABEL')
    value=evaluate(tree,values)
    if isinstance(value,(bool,tuple,complex)) or not math.isfinite(float(value)) or abs(float(value)-numeric)>1e-9:
        raise ValueError('DISPLAY_COORDINATE_PARITY_FAIL')
    # Normalize rational coordinate labels, without guessing floats as rationals.
    if isinstance(value,Fraction):
        return str(value).replace('-','−')
    return serialize(tree,'plain')
