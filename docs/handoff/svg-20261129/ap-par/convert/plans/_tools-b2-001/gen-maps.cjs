const fs=require('fs');
const mk=(map,extra)=>{const els=['1','2','3','4','5'];return Object.assign({capability:'set-diagram-figure-v1',diagram:{kind:'MAPPING',columns:[{id:'X',name:'X',elements:els},{id:'Y',name:'X',elements:els}],arrows:Object.entries(map).map(([a,b])=>({from:{column:0,element:+a-1},to:{column:1,element:+b-1},style:'SOLID'})),arrowGroups:[{name:'f',from:'X',to:'Y'}]}},extra);};
{
 const map={1:3,2:4,3:1,4:5,5:2};
 const p=mk(map,{caption:'집합 X={1,2,3,4,5}에서 X로의 함수 f의 대응을 화살표로 나타낸 그림이다.',
  accessibilityDescription:'왼쪽 타원 X와 오른쪽 타원 X에 각각 1, 2, 3, 4, 5가 위에서부터 있고, 위쪽에 f가 쓰인 화살표 방향으로 1은 3에, 2는 4에, 3은 1에, 4는 5에, 5는 2에 대응한다.',
  sourceQuote:'오른쪽 함수 $f:X\to X$에서 $(f\circ f)(2)$의 값은?',
  sourceConditions:[{id:'c1',condition:'정의역·공역 X={1,2,3,4,5}',mappedTo:'diagram.columns'},{id:'c2',condition:'원본 대응: f(1)=3, f(2)=4, f(3)=1, f(4)=5, f(5)=2',mappedTo:['diagram.arrows','diagram.arrowGroups']}],
  newVisualInformation:['해상도가 무너진 원본의 두 타원, 원소 1~5, 화살표 다섯 개와 이름 f, X를 그대로 옮겼다.','합성값이나 강조 경로는 넣지 않았다.']});
 const d='D:/AP-par/convert/plans/25_제일고_2학기_기말_고1_기출';fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(d+'/q10-problem.plan.json',JSON.stringify(p,null,2)+'\n');
}
{
 const map={1:2,2:3,3:4,4:1,5:5};
 const p=mk(map,{caption:'집합 X={1,2,3,4,5}에서 X로의 함수 f의 대응을 화살표로 나타낸 그림이다.',
  accessibilityDescription:'왼쪽 타원 X와 오른쪽 타원 X에 각각 1, 2, 3, 4, 5가 위에서부터 있고, 위쪽에 f가 쓰인 화살표 방향으로 1은 2에, 2는 3에, 3은 4에, 4는 1에, 5는 5에 대응한다.',
  sourceQuote:'다음 그림과 같은 함수 $f: X \to X$에서',
  sourceConditions:[{id:'c1',condition:'정의역·공역 X={1,2,3,4,5}',mappedTo:'diagram.columns'},{id:'c2',condition:'원본 대응: f(1)=2, f(2)=3, f(3)=4, f(4)=1, f(5)=5',mappedTo:['diagram.arrows','diagram.arrowGroups']}],
  newVisualInformation:['바랜 원본의 두 타원, 원소 1~5, 대응 화살표 다섯 개와 이름 f, X를 또렷하게 다시 그렸다.','합성·역함수 값이나 강조 경로는 넣지 않았다.']});
 const d='D:/AP-par/convert/plans/24_강남여고_2학기_중간_고1_수학';fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(d+'/q08-problem.plan.json',JSON.stringify(p,null,2)+'\n');
}
{
 const p={capability:'set-diagram-figure-v1',diagram:{kind:'VENN',sets:[{id:'A',name:'A'},{id:'B',name:'B'}],subset:['A','B']},
  caption:'전체집합 U 안에서 집합 A가 집합 B 안에 완전히 들어 있는 벤다이어그램이다.',
  accessibilityDescription:'U가 쓰인 직사각형 안에 큰 원 B가 있고, 그 안에 작은 원 A가 B의 경계에 닿지 않고 완전히 들어 있다. 색칠한 영역과 원소는 없다.',
  sourceQuote:'집합 사이의 포함관계가 오른쪽 벤다이어그램과 같을 때',
  sourceConditions:[{id:'c1',condition:'전체집합 U와 두 부분집합 A, B',mappedTo:'diagram.sets'},{id:'c2',condition:'원본 그림에서 A의 원이 B의 원 안에 있다.',mappedTo:'diagram.subset'}],
  newVisualInformation:['저해상도로 뭉개진 원본의 U 테두리, 바깥 원 B, 안쪽 원 A를 같은 포함관계로 다시 그렸다.','원본에 없는 색칠·원소는 넣지 않았다.']};
 const d='D:/AP-par/convert/plans/24_금당고_2학기_중간_고1_기출';fs.mkdirSync(d,{recursive:true});
 fs.writeFileSync(d+'/q03-problem.plan.json',JSON.stringify(p,null,2)+'\n');
}
