// Narrow output-intent check for the solution-only state figure. It is an
// operational role check, not a verified-solution or source-authority receipt.
const PROBLEM_NAME=/(?:^|[-_./\\])(?:problem|p)(?:$|[-_./\\])/i;
export function checkStateSolutionRole({item,plan,name,planPath}={}){
 if(!item||item.figureRole!=='solution')throw Error('STATE_EXPLICIT_SOLUTION_ITEM_REQUIRED');
 if(item.role!==undefined&&item.role!=='solution')throw Error('STATE_ROLE_CONFLICT');
 if(plan?.role!==undefined&&plan.role!=='solution')throw Error('STATE_ROLE_CONFLICT');
 if(plan?.surface!==undefined&&plan.surface!=='SOLUTION_VISUAL')throw Error('STATE_ROLE_CONFLICT');
 if(plan?.slot!==undefined&&plan.slot!=='solutionImage')throw Error('STATE_ROLE_CONFLICT');
 if(item.surface!==undefined&&item.surface!=='SOLUTION_VISUAL')throw Error('STATE_ROLE_CONFLICT');
 if(item.slot!==undefined&&item.slot!=='solutionImage')throw Error('STATE_ROLE_CONFLICT');
 if(plan?.figureRole!==undefined&&plan.figureRole!=='solution')throw Error('STATE_ROLE_CONFLICT');
 if([name,item.dir,item.tag,typeof planPath==='string'?planPath:''].some(v=>typeof v==='string'&&PROBLEM_NAME.test(v)))throw Error('STATE_ROLE_CONFLICT');
 return true;
}
