import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const root = process.cwd();
const dataDir = path.join(root, 'training');
const logFile = path.join(dataDir, 'sessions.jsonl');
const lessonsFile = path.join(dataDir, 'learned-lessons.md');
fs.mkdirSync(dataDir, { recursive: true });
const seed = {
  session_id: 'KC-TRAIN-001', date: new Date().toISOString(), room: 'Weight Room',
  exercise: 'The Reasoning Kettlebell', prompt: 'Should Kettle Culture open to everyone now?',
  response: {
    decision: 'Open to everyone now',
    assumptions: 'The app works for more than one account and members can reliably access their own records.',
    evidence_required: 'Test sign-out and fresh sign-in, a second member account, cross-device persistence, and Spotter permissions.',
    reversal_condition: 'A security or data-isolation failure, or an inability to restore member progress.'
  },
  assessment: {
    result: 'PARTIAL — sound risk awareness, decision exceeds verified evidence',
    strengths: ['Identified multi-account access as an assumption rather than established fact.', 'Named concrete verification tests.', 'Defined meaningful stop conditions around data isolation and persistence.'],
    gaps: ['Selected unrestricted public opening while acknowledging that core account and cross-device tests remain incomplete.', 'Did not specify a small pilot size, success thresholds, test owner, or rollback procedure.'],
    next_action: 'Use a limited founding-member pilot. Complete fresh sign-in, second-account isolation, cross-device persistence, and Spotter authorization tests before broad expansion.',
    evidence_status: 'The local app and Supabase-backed founding-account workout path were previously verified; full sign-out/fresh sign-in and cross-device behavior remain unverified.'
  },
  provenance: 'Captured from the founder’s submitted Kettle Culture workout answers and the verified project status available in this session.',
  model_weights_updated: false
};
function readAll() { return fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8').split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line)) : []; }
function rebuildLessons(entries) {
  const lines = ['# Kettle Culture — Local Training Memory', '', '> Evidence-linked practice journal, not model-weight training. It preserves exercises, assessments, and reusable operating lessons on this Mac.', '', `Sessions recorded: ${entries.length}`, '', '## Current operating lessons', '', '1. Do not expand access beyond the level of verification completed.', '2. Separate assumptions, observed evidence, and unresolved tests.', '3. Prefer a bounded pilot with explicit entry criteria, success thresholds, and rollback conditions.', '4. Treat account isolation, fresh authentication, cross-device persistence, and authorization as release gates.', '5. Preserve original responses and assessments so progress can be compared over time.', '', '## Session history', ''];
  for (const e of entries) { const decision = e.response?.decision ?? e.response?.shared_conclusion ?? e.result ?? 'See exercise record'; const assessment = e.assessment?.result ?? 'Not scored'; const nextAction = e.assessment?.next_action ?? e.next_action ?? 'See exercise record for the next verified step'; lines.push(`### ${e.session_id} — ${e.exercise} (${e.room})`, '', `- Decision: ${decision}`, `- Assessment: ${assessment}`, `- Next action: ${nextAction}`, `- Model weights updated: ${e.model_weights_updated ? 'yes' : 'no'}`, ''); }
  fs.writeFileSync(lessonsFile, lines.join('\n'), { encoding: 'utf8', mode: 0o600 });
}
function save(entry) { fs.appendFileSync(logFile, JSON.stringify(entry) + '\n', { encoding: 'utf8', mode: 0o600 }); rebuildLessons(readAll()); }
async function addSession() {
  const rl = createInterface({ input: stdin, output: stdout });
  try {
    const ask = (q) => rl.question(q);
    const room = await ask('Training room: ');
    const exercise = await ask('Exercise name: ');
    const prompt = await ask('Challenge / prompt: ');
    const decision = await ask('Your decision / output: ');
    const evidence = await ask('Evidence or tests checked: ');
    const result = await ask('Assessment (PASS / PARTIAL / RETEST): ');
    const next_action = await ask('Next action: ');
    if (![room, exercise, prompt, decision, result, next_action].every(v => v.trim())) throw new Error('Required fields cannot be blank.');
    const entries = readAll();
    const entry = { session_id: `KC-TRAIN-${String(entries.length + 1).padStart(3, '0')}`, date: new Date().toISOString(), room, exercise, prompt, response: { decision }, assessment: { result, strengths: [], gaps: [], evidence_status: evidence, next_action }, provenance: 'Entered locally by the athlete using the Kettle Culture training companion.', model_weights_updated: false };
    save(entry);
    console.log(`Saved ${entry.session_id}. Total sessions: ${readAll().length}`);
  } finally { rl.close(); }
}
const command = process.argv[2] || 'report';
if (command === 'seed') {
  if (!readAll().some(e => e.session_id === seed.session_id)) save(seed);
  console.log(`Saved/verified ${seed.session_id}. Total sessions: ${readAll().length}`);
  console.log(`Journal: ${logFile}\nLessons: ${lessonsFile}`);
} else if (command === 'add') {
  await addSession();
} else if (command === 'report') {
  const entries = readAll(); rebuildLessons(entries);
  console.log(`KETTLE CULTURE LOCAL TRAINING MEMORY\nSessions: ${entries.length}`);
  console.log(entries.length ? entries.map(e => `${e.session_id} | ${e.exercise} | ${e.assessment.result}`).join('\n') : 'No sessions yet. Run: node scripts-kc-training.mjs seed');
  console.log(`\nLessons file: ${lessonsFile}`);
} else {
  console.error('Usage: node scripts-kc-training.mjs [seed|add|report]'); process.exitCode = 2;
}
