"""Clock final-XML observer. This module does not import the producer model."""
import hashlib, math, re, xml.etree.ElementTree as ET
NS='{http://www.w3.org/2000/svg}'
def fail(code): raise ValueError(code)
def near(a,b): return abs(a-b)<0.02
def pair(a,b): return near(a[0],b[0]) and near(a[1],b[1])
def angle_point(deg,r):
    t=math.radians(deg-90)
    return (250+r*math.cos(t),220+r*math.sin(t))
def endpoints(e):return ((float(e.get('x1')),float(e.get('y1'))),(float(e.get('x2')),float(e.get('y2'))))
def audit(clock,svg,fontPx):
    try:
        if type(fontPx) not in (int,float) or not math.isfinite(fontPx) or fontPx<11:fail('CLOCK_FONT')
        if not isinstance(clock,dict) or set(clock)!={'hour','minute','pClockDegrees','names'}:fail('CLOCK_PLAN')
        h,m,p=clock['hour'],clock['minute'],clock['pClockDegrees'];names=clock['names']
        if type(h)!=int or not 1<=h<=12 or type(m)!=int or not 0<=m<=59 or type(p) not in (int,float) or not 0<p<30:fail('CLOCK_PLAN')
        if not isinstance(names,dict) or set(names)!={'center','hour','minute','p'} or any(not isinstance(x,str) or len(x)!=1 or x not in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' for x in names.values()) or len(set(names.values()))!=4:fail('CLOCK_NAMES')
        hour=(h%12)*30+m/2;minute=m*6
        def delta(x,y):
            v=abs(x-y)%360
            return min(v,360-v)
        if min(delta(hour,minute),delta(hour,p),delta(minute,p))<12:fail('CLOCK_POINTS_TOO_CLOSE')
        if abs(delta(hour,p)+delta(p,minute)-delta(hour,minute))<1e-8:fail('CLOCK_P_ON_MINOR_ARC')
        root=ET.fromstring(svg)
        if root.tag!=NS+'svg' or root.attrib!={'viewBox':'0 0 500 440','width':'500','height':'440','preserveAspectRatio':'xMidYMid meet','role':'img','aria-labelledby':'title desc','data-publication-profile':'fragment-publication-spike-v1','data-safe-margin':'12','style':'max-width:100%;height:auto;stroke-linejoin:round;stroke-linecap:round'}:fail('CLOCK_ROOT')
        if any(e.tag==NS+'text' for e in root.iter()):fail('CLOCK_RAW_TEXT')
        children=list(root)
        if any(e.tag not in {NS+'title',NS+'desc',NS+'rect',NS+'circle',NS+'line',NS+'g'} for e in children):fail('CLOCK_TAG')
        t=[e for e in children if e.tag==NS+'title'];d=[e for e in children if e.tag==NS+'desc'];r=[e for e in children if e.tag==NS+'rect']
        if len(t)!=1 or t[0].attrib!={'id':'title'} or t[0].text!='시계와 원 위의 점' or len(d)!=1 or d[0].attrib!={'id':'desc'} or d[0].text!='시침과 분침, 원주 위의 점과 선분을 나타낸 그림.':fail('CLOCK_ACCESSIBLE_TEXT')
        if len(r)!=1 or r[0].attrib!={'x':'0','y':'0','width':'500','height':'440','fill':'white'} or children.index(r[0])!=2:fail('CLOCK_BACKGROUND')
        role={}
        for e in children:
            key=e.get('data-role')
            if key:
                if key in role:fail('CLOCK_DUPLICATE_ROLE')
                role[key]=e
            elif e.tag not in {NS+'title',NS+'desc',NS+'rect'}:fail('CLOCK_UNEXPECTED_ELEMENT')
        label_values={f'clock-numeral-{i}':str(i) for i in range(1,13)}
        label_values.update({f'clock-label-{k}':names[k] for k in ('hour','minute','p','center')})
        wanted={'face','center','hour-point','minute-point','p-point','hour-hand','minute-hand','hour-extension','minute-extension','chord-pa','chord-pb'} | {f'tick-{i}' for i in range(60)} | set(label_values)
        if set(role)!=wanted:fail('CLOCK_ROLE_INVENTORY')
        face=role['face']
        if face.tag!=NS+'circle' or face.attrib!={'id':'clock-face','data-role':'face','cx':'250','cy':'220','r':'155','fill':'none','stroke':'#111','stroke-width':'2'}:fail('CLOCK_FACE')
        def line(key,a,b,width,dash=False):
            e=role[key]; attrs={'id','data-role','x1','y1','x2','y2','stroke','stroke-width'} | ({'stroke-dasharray'} if dash else set())
            if e.tag!=NS+'line' or e.get('id')!='clock-'+key or set(e.attrib)!=attrs or e.get('stroke')!='#111' or not near(float(e.get('stroke-width')),width) or (dash and e.get('stroke-dasharray')!='4 4'):fail('CLOCK_STYLE:'+key)
            x,y=endpoints(e)
            if not pair(x,a) or not pair(y,b):fail('CLOCK_LINE:'+key)
        for i in range(60):line(f'tick-{i}',angle_point(6*i,147 if i%5 else 140),angle_point(6*i,153),1 if i%5 else 2)
        points={'hour':angle_point(hour,155),'minute':angle_point(minute,155),'p':angle_point(p,155),'center':(250,220)}
        for k in ('hour','minute','p','center'):
            e=role['center' if k=='center' else k+'-point']
            if e.tag!=NS+'circle' or set(e.attrib)!={'id','data-role','cx','cy','r','fill'} or e.get('id')!='clock-'+('center' if k=='center' else k+'-point') or e.get('r')!='3.5' or e.get('fill')!='#111' or not pair((float(e.get('cx')),float(e.get('cy'))),points[k]):fail('CLOCK_POINT:'+k)
        line('chord-pa',points['p'],points['hour'],2);line('chord-pb',points['p'],points['minute'],2)
        for k,deg,length,width in [('hour',hour,.55,7),('minute',minute,.73,4)]:
            end=angle_point(deg,155*length);line(k+'-hand',points['center'],end,width);line(k+'-extension',end,points[k],1.5,True)
        anchors={f'clock-numeral-{i}':angle_point(i*30,117) for i in range(1,13)}
        anchors.update({'clock-label-hour':angle_point(hour,177),'clock-label-minute':angle_point(minute,177),'clock-label-p':angle_point(p,177),'clock-label-center':(264,235)})
        boxes=[]
        for key,value in label_values.items():
            e=role[key]
            if e.tag!=NS+'g' or set(e.attrib)!={'id','data-role','data-label-kind','data-priority','data-font-px','data-owner','data-fragment-sha','transform'} or e.get('id')!=key or e.get('data-owner')!=key or e.get('data-label-kind')!='COORDINATE_LABEL' or e.get('data-priority')!='0' or not near(float(e.get('data-font-px')),fontPx) or len(e)!=1:fail('CLOCK_LABEL:'+key)
            glyphs=[v.get('data-c') for v in e.iter() if v.tag==NS+'path' and v.get('data-c')]
            expected=[format(ord(ch),'X') if ch.isdigit() else format(0x1d434+ord(ch)-ord('A'),'X') for ch in value]
            if glyphs!=expected:fail('CLOCK_LABEL_GLYPHS:'+key)
            inner=e[0];mt=re.fullmatch(r'translate\(([-\d.eE+]+) ([-\d.eE+]+)\)',e.get('transform') or '')
            if inner.tag!=NS+'svg' or not mt:fail('CLOCK_LABEL_TRANSFORM:'+key)
            center=(float(mt.group(1))+float(inner.get('width'))/2,float(mt.group(2))+float(inner.get('height'))/2)
            if math.dist(center,anchors[key])>32.01:fail('CLOCK_LABEL_POSITION:'+key)
            if key.startswith('clock-numeral-') and any(math.dist(center,other)<math.dist(center,anchors[key])-0.01 for name,other in anchors.items() if name.startswith('clock-numeral-') and name!=key):fail('CLOCK_LABEL_WRONG_HOUR:'+key)
            width,height=float(inner.get('width')),float(inner.get('height'))
            box=(float(mt.group(1))-1.5,float(mt.group(2))-1.5,width+3,height+3)
            if box[0]<12 or box[1]<12 or box[0]+box[2]>488 or box[1]+box[3]>428:fail('CLOCK_LABEL_OUT_OF_BOUNDS:'+key)
            boxes.append((key,box))
        def intersects(a,b):return a[0]<b[0]+b[2] and a[0]+a[2]>b[0] and a[1]<b[1]+b[3] and a[1]+a[3]>b[1]
        def crosses(box,a,b,pad):
            x,y,w,h=box;x-=pad;y-=pad;w+=pad*2;h+=pad*2
            def code(p):return (1 if p[0]<x else 2 if p[0]>x+w else 0) | (4 if p[1]<y else 8 if p[1]>y+h else 0)
            a=list(a);b=list(b)
            while True:
                ca,cb=code(a),code(b)
                if not(ca|cb):return True
                if ca&cb:return False
                c=ca or cb
                if c&8:z=(a[0]+(b[0]-a[0])*(y+h-a[1])/(b[1]-a[1]),y+h)
                elif c&4:z=(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]),y)
                elif c&2:z=(x+w,a[1]+(b[1]-a[1])*(x+w-a[0])/(b[0]-a[0]))
                else:z=(x,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))
                if ca:a=list(z)
                else:b=list(z)
        def circle_hit(box,c,r,outline=False):
            x,y,w,h=box;nearx=max(x,min(c[0],x+w));neary=max(y,min(c[1],y+h));small=math.hypot(nearx-c[0],neary-c[1])
            far=max(math.hypot(px-c[0],py-c[1]) for px,py in ((x,y),(x+w,y),(x,y+h),(x+w,y+h)))
            return small<=r+1.5 and (not outline or far>=r-1.5)
        for i,(key,box) in enumerate(boxes):
            if any(intersects(box,other) for _,other in boxes[:i]):fail('CLOCK_LABEL_OVERLAP:'+key)
            if circle_hit(box,points['center'],155,True) or any(circle_hit(box,v,3.5) for v in points.values()):fail('CLOCK_LABEL_CIRCLE_COLLISION:'+key)
            for name,e in role.items():
                if e.tag==NS+'line':
                    a,b=endpoints(e)
                    if crosses(box,a,b,float(e.get('stroke-width'))/2):fail('CLOCK_LABEL_LINE_COLLISION:'+key+':'+name)
        return {'status':'PASS','errors':[],'finalSvgSha256':'sha256:'+hashlib.sha256(svg.encode()).hexdigest()}
    except (ValueError,KeyError,TypeError,IndexError,ET.ParseError) as exc:
        return {'status':'FAIL','errors':[str(exc)],'finalSvgSha256':'sha256:'+hashlib.sha256(svg.encode()).hexdigest()}
