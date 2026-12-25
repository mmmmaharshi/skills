import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pluginDir = path.dirname(fileURLToPath(import.meta.url));
const skillPath = path.resolve(pluginDir, '../../SKILL.md');
const SKILL_ID = 'plain-language';
const ACTIVE_HEADER = 'PLAIN LANGUAGE ACTIVE.';
const OFF_PATTERN = /\b(?:stop adhd mode|normal mode)\b/i;

const COMMAND_TEMPLATE =
  'Use the `plain-language` skill and apply its ruleset to every response for the rest of this session. Apply the plain-language rules until I turn them off.';

function readSkill() {
  const raw = fs.readFileSync(skillPath, 'utf8');
  const frontmatter = raw.match(/^---[^\S\r\n]*\r?\n([\s\S]*?)\r?\n---[^\S\r\n]*(?:\r?\n|$)/);
  if (!frontmatter) throw new Error(`Missing skill frontmatter: ${skillPath}`);

  const description = frontmatter[1]
    .match(/^description:\s*(.+)$/m)?.[1]
    .trim()
    .replace(/^"(.*)"$/, '$1');
  if (!description) throw new Error(`Missing skill description: ${skillPath}`);

  const activeRules = raw
    .match(/<!--\s*active-rules:start\s*-->([\s\S]*?)<!--\s*active-rules:end\s*-->/)?.[1]
    .trim();
  if (!activeRules) throw new Error(`Missing active rules block: ${skillPath}`);

  return {
    description,
    activeRules,
    content: raw.slice(frontmatter[0].length).replace(/(?:\r?\n)+$/, ''),
  };
}

export default {
  id: SKILL_ID,

  async setup(ctx) {
    const { description, activeRules, content } = readSkill();
    const optedOut = new Set();

    await ctx.skill.transform((editor) => {
      if (editor.get(SKILL_ID)) return;
      editor.add({
        id: SKILL_ID,
        name: SKILL_ID,
        description,
        path: skillPath,
        content,
      });
    });

    await ctx.command.transform((editor) => {
      editor.add({
        name: SKILL_ID,
        description: 'Apply the plain-language skill for the rest of this session',
        execute: ({ sessionID, prompt, delivery }) => {
          optedOut.delete(sessionID);
          return ctx.session.prompt({
            ...prompt,
            sessionID,
            text: prompt.text ? `${COMMAND_TEMPLATE}\n\n${prompt.text}` : COMMAND_TEMPLATE,
            delivery,
          });
        },
      });
    });

    await ctx.session.hook('prompt', (event) => {
      if (OFF_PATTERN.test(event.prompt.text ?? '')) optedOut.add(event.sessionID);
    });

    await ctx.session.hook('context', (event) => {
      if (optedOut.has(event.sessionID)) return;
      event.system.push({ type: 'text', text: `${ACTIVE_HEADER} ${activeRules}` });
    });
  },
};
