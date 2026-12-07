import fs from 'node:fs';
import path from 'node:path';
import { assetIdentity } from './contracts.mjs';
import { pythonWorker } from './worker.mjs';
import { composeConstructionCandidate } from './construction-candidate-svg-v1.mjs';
import { checkSetDiagramPlan, composeSetDiagramFigure, solveDiagram } from './set-diagram-v1.mjs';
import { captionText, compositePanels, composeCompositeCandidate, isSetPanel, isSolidPanel } from './composite-candidate-svg-v1.mjs';
import { composeEllipseFigure, solveEllipseFigure } from './ellipse-figure-v1.mjs';
import { composeSolidFigurePanel, solveSolidFigure } from './solid-figure-v1.mjs';
import { FIGURE_CAPABILITY as CLOCK_CAPABILITY, checkClockPlan, composeClockFigure } from './clock-figure-v1.mjs';
import { standaloneKindFor } from './standalone-kinds.mjs';
import { composeProblemPresentation } from './problem-figure-presentation.mjs';
import { splitRoleFields, monoComposed } from './problem-mono.mjs';
import { isSourceSchematicCapability, composeSourceSchematic } from './source-schematic-figure.mjs';
import { loadBank } from '../build-visual-render-matrix.mjs';
import { repoRoot, launchBrowser } from '../visual-browser-runtime.mjs';

const checkedStandalone = new Set([CLOCK_CAPABILITY, 'cycloid-figure-v1', 'cross-section-figure-v1']);
const presentationCapabilities = new Set(['problem-stroke-profile-v1', 'problem-point-label-profile-v1']);
const [configPath, outputPath] = process.argv.slice(2);
if (!configPath || !outputPath) throw Error('Usage: node render-problem-figures.mjs <plan.json> <new output directory>');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8').replace(/^\uFEFF/, ''));
const sourcePath = config.sourcePath;
if (typeof sourcePath !== 'string' || !/^archive\/exams\/(original|similar|types)\/(?:high|middle)\/(?:[^./][^/]*\/)*[^/]+\.js$/.test(sourcePath)) throw Error('Invalid Archive exam path');
const bank = loadBank(fs.readFileSync(path.join(repoRoot, sourcePath), 'utf8'));
const question = bank.find((row, index) => String(row.id ?? row.qid ?? row.number ?? index + 1) === String(config.questionId));
if (!question) throw Error('Question ID is absent from source');
const seen = new Set();
for (const { slot, plan, typography } of config.figures) {
  const choice = slot.match(/^choice-([1-9])$/);
  if (slot !== 'body' && slot !== 'image' && (!choice || !question.choices?.[Number(choice[1]) - 1])) throw Error('Slot is absent from source: ' + slot);
  if (seen.has(slot)) throw Error('Duplicate slot: ' + slot);
  seen.add(slot);
  if (!plan?.capability) throw Error('Missing figure plan: ' + slot);
  if (presentationCapabilities.has(plan.capability)) continue;
  if (!['set-diagram-figure-v1', 'composite-panels-v1', 'ellipse-figure-v1', 'solid-figure-v1'].includes(plan.capability) && !checkedStandalone.has(plan.capability)
    && !isSourceSchematicCapability(plan.capability) && !plan.graphPlan && !plan.mathPlan) throw Error('Unsupported problem figure plan: ' + plan.capability);
  if (plan.capability === 'set-diagram-figure-v1') checkSetDiagramPlan(plan);
  if (checkedStandalone.has(plan.capability)) {
    const { plan: visual, role } = splitRoleFields(plan);
    if (role.figureRole !== undefined && role.figureRole !== 'problem') {
      throw Error(plan.capability === CLOCK_CAPABILITY ? 'CLOCK_PROBLEM_ROLE_INVALID' : 'STANDALONE_PROBLEM_ROLE_INVALID');
    }
    await standaloneKindFor(plan.capability).check(visual);
  }
  if (isSourceSchematicCapability(plan.capability) && !['body', 'image'].includes(slot)) throw Error('Schematic requires a body image slot');
  if (typeof typography?.baseFontPx !== 'number' || typeof typography?.displayScale !== 'number') throw Error('Typography is required: ' + slot);
}

async function checkedWorker(input, options) {
  const result = await pythonWorker(input, options);
  if (result.status !== 'OK') throw Error(JSON.stringify(result.result));
  return result.result;
}

async function constructionModel(plan) {
  if (!plan.graphPlan) {
    return { plan, model: await checkedWorker({ action: 'construction', graph: plan.mathPlan }, { timeoutMs: 90000 }) };
  }
  const { graphPlan } = await checkedWorker({ action: 'frame_graph', graphPlan: plan.graphPlan });
  const model = await checkedWorker({ action: 'graph', graphPlan });
  return { plan: { ...plan, graphPlan }, model };
}

async function composeProblem(plan, identity, typographyPolicy, browser) {
  const context = { identity, typographyPolicy, browser };
  if (isSourceSchematicCapability(plan.capability)) {
    return composeSourceSchematic(plan, { repoRoot, question, identity, typography: typographyPolicy, browser });
  }
  if (plan.capability === 'set-diagram-figure-v1') {
    return composeSetDiagramFigure({ ...context, plan, model: checkSetDiagramPlan(plan) });
  }
  if (plan.capability === 'ellipse-figure-v1') {
    return composeEllipseFigure({ ...context, plan, model: await solveEllipseFigure(plan) });
  }
  if (plan.capability === 'solid-figure-v1') {
    return composeSolidFigurePanel({ ...context, plan, model: solveSolidFigure(plan) });
  }
  if (checkedStandalone.has(plan.capability)) {
    const kind = standaloneKindFor(plan.capability);
    return kind.compose({ ...context, plan, model: await kind.check(plan) });
  }
  if (plan.capability === 'composite-panels-v1') {
    const panels = [];
    const framed = [];
    for (const panel of compositePanels(plan)) {
      let prepared;
      if (isSetPanel(panel.plan)) {
        prepared = { plan: panel.plan, model: solveDiagram(panel.plan.diagram) };
      } else if (isSolidPanel(panel.plan)) {
        prepared = { plan: panel.plan, model: solveSolidFigure(panel.plan) };
      } else {
        if (!panel.plan.graphPlan && !panel.plan.mathPlan) throw Error('Unsupported problem panel: ' + panel.plan.capability);
        prepared = await constructionModel({ ...panel.plan, caption: panel.plan.caption ?? captionText(panel.caption) });
      }
      panels.push(prepared);
      framed.push({ caption: panel.caption, plan: prepared.plan });
    }
    return composeCompositeCandidate({ ...context, plan: { ...plan, panels: framed }, panels });
  }
  return composeConstructionCandidate({ ...context, ...await constructionModel(plan) });
}

fs.mkdirSync(outputPath);
const needsBrowser = config.figures.some(({ plan }) => !presentationCapabilities.has(plan.capability));
const browser = needsBrowser ? await launchBrowser() : null;
try {
  for (const { slot, plan: written, typography } of config.figures) {
    // Problem figures are black and grey (problem-mono.mjs); keepProblemColor:true keeps the colours. A presentation profile keeps its source as it is.
    const { plan, role } = splitRoleFields(written);
    const identity = assetIdentity(path.posix.basename(sourcePath, '.js') + '|' + config.questionId, 'PROBLEM_VISUAL', slot);
    const drawn = presentationCapabilities.has(plan.capability)
      ? composeProblemPresentation(plan, { repoRoot, identity })
      : await composeProblem(plan, identity, typography, browser);
    const composed = presentationCapabilities.has(plan.capability) || role.keepProblemColor === true ? drawn : monoComposed(drawn);
    const { svg, ...result } = composed;
    fs.writeFileSync(path.join(outputPath, slot + '.json'), JSON.stringify({ identity, ...result }, null, 2) + '\n');
    if (!['COMPOSED', 'STYLE_RECOMPOSED'].includes(composed.status)) {
      process.exitCode = 1;
      console.error(slot, composed.status, composed.detail);
      continue;
    }
    fs.writeFileSync(path.join(outputPath, slot + '.svg'), svg);
  }
} finally {
  await browser?.close();
}
