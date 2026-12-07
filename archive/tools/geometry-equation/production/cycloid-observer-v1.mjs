import {bytesSha} from '../../pipeline-core/canonical.mjs';
// Audit the composed bytes independently against the authored physical parameters.
export function auditCycloid(plan,svg){
 const errors=[],c=plan.cycloid,tolerance=0.002,r=c.radius;
 // Independently derive required frame from the source angle and verify the actual SVG viewport and ink bounds.
 const angle=c.mode==='ROLLING_CIRCLE'?Math.PI*c.anglePi[0]/c.anglePi[1]:null;
 const left=angle===null?0:Math.max(0,Math.ceil(8-(54+65*angle-65)));
 const right=angle===null?0:Math.max(0,Math.ceil(54+65*angle+65-512));
 const originX=54+left,expectedWidth=520+left+right;
 const root=svg.match(/^<svg\b[^>]*>/)?.[0]??'';
 const close=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<tolerance;
 const tag=role=>svg.match(new RegExp(`<[^>]+data-role="${role}"[^>]*>`))?.[0]??'';
 const attr=(element,name)=>Number(element.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1]);
 if(attr(root,'width')!==expectedWidth||attr(root,'height')!==240||!root.includes(`viewBox="0 0 ${expectedWidth} 240"`))errors.push('frame');
 const points=(element)=>[...((element.match(/\bd="([^"]+)"/)??[])[1]??'').matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(m=>[Number(m[1]),Number(m[2])]);
 const checkPath=(role,a,b,n)=>{
  const samples=points(tag(role));if(samples.length!==n+1){errors.push(`${role}:sample-count`);return;}
  samples.forEach(([x,y],i)=>{const t=a+(b-a)*i/n; // first principles: roll distance minus circle's horizontal radius
   if(!close((x-originX)/65,t-Math.sin(t))||!close((190-y)/65,1-Math.cos(t)))errors.push(`${role}:point-${i}`);
  });
 };
 checkPath('cycloid',0,2*Math.PI,160);
 if(c.mode==='ROLLING_CIRCLE'){
  const t=Math.PI*c.anglePi[0]/c.anglePi[1],circle=tag('rolling-circle'),p=tag('P');
  if(!close(attr(circle,'cx'),originX+65*t)||!close(attr(circle,'cy'),125)||!close(attr(circle,'r'),65))errors.push('circle');
  if(!close(attr(p,'cx'),originX+65*(t-Math.sin(t)))||!close(attr(p,'cy'),190-65*(1-Math.cos(t))))errors.push('P');
  if(attr(circle,'cx')-attr(circle,'r')-0.9<0||attr(circle,'cx')+attr(circle,'r')+0.9>expectedWidth||attr(circle,'cy')-attr(circle,'r')-0.9<0||attr(circle,'cy')+attr(circle,'r')+0.9>240)errors.push('circle-out-of-bounds');
  if(!svg.includes('data-label-id="P"'))errors.push('P-label');
 }else{
  const t=Math.acos(1-c.height/r),a=tag('A'),b=tag('B'),line=tag('given-height'),heightY=190-65*c.height/r;
  for(const [node,u,name] of [[a,t,'A'],[b,2*Math.PI-t,'B']])if(!close(attr(node,'cx'),originX+65*(u-Math.sin(u)))||!close(attr(node,'cy'),heightY))errors.push(name);
  if(!close(attr(line,'y1'),heightY)||!close(attr(line,'y2'),heightY))errors.push('height');
  checkPath('highlighted-arc',t,2*Math.PI-t,100);
  if(!svg.includes('data-label-id="A"')||!svg.includes('data-label-id="B"'))errors.push('point-labels');
 }
 if(!svg.includes('role="img"')||!svg.includes('<title ')||!svg.includes('<desc '))errors.push('accessibility');
 return {status:errors.length?'FAIL':'PASS',errors,finalSvgSha256:bytesSha(Buffer.from(svg))};
}
