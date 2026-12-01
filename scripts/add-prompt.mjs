import assert from 'node:assert/strict';
import { readFile, rename, writeFile } from 'node:fs/promises';
import agents from '../data/agents.json' with { type: 'json' };
import archive from '../data/history.json' with { type: 'json' };
import { promptHash, validatePrompt } from '../lib/prompts.mjs';

const [argument, title, baselineSha, file] = process.argv.slice(2);
const agent = agents.find(({ id }) => id === Number(argument));
assert.ok(agent && title?.trim() && !title.includes('\n') && file,
  'Usage: npm run add-prompt -- <agent number> "<title>" <full reviewed SHA> <local prompt.txt>');
const body = (await readFile(file, 'utf8')).trimEnd() + '\n';
validatePrompt(body, agent, baselineSha);
assert.ok(archive.versions[agent.id].some(({ sha }) => sha === baselineSha), 'Add the reviewed source to the archive first');

const source = new URL('../', import.meta.url);
const indexPath = new URL('data/prompts.json', source);
const records = JSON.parse(await readFile(indexPath, 'utf8'));
const current = records[agent.id].at(-1);
const sha256 = promptHash(body);
if (current.sha256 === sha256 && current.title === title && current.baselineSha === baselineSha) {
  console.log(`Agent ${agent.id} v${current.versionNumber} already contains this prompt`);
} else {
  const versionNumber = current.versionNumber + 1;
  const publishedDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(new Date());
  const promptPath = new URL(`prompts/agent-${agent.id}/v${versionNumber}.txt`, source);
  try {
    await writeFile(promptPath, body, { flag: 'wx' });
  } catch (error) {
    if (error.code !== 'EEXIST' || await readFile(promptPath, 'utf8') !== body) throw error;
  }
  records[agent.id].push({ versionNumber, title, publishedDate, baselineSha, sha256 });
  const pendingIndex = new URL(`data/.prompts-${process.pid}.json`, source);
  await writeFile(pendingIndex, JSON.stringify(records, null, 2) + '\n');
  await rename(pendingIndex, indexPath);
  console.log(`Prepared Agent ${agent.id} v${versionNumber}`);
}
