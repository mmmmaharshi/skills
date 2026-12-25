import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pluginDir = path.dirname(fileURLToPath(import.meta.url));
const skillPath = path.resolve(pluginDir, '../../SKILL.md');
const SKILL_ID = 'plain-language';
const ACTIVE_HEADER =
  'PLAIN LANGUAGE ACTIVE. Apply the plain-language rules below to every response. "stop adhd mode" or "normal mode" turns them off for this session.';

const COMMAND_TEMPLATE =
  'Use the `plain-language` skill and apply its ruleset to every response for the rest of this session. These rules persist until I say "stop adhd mode" or "normal mode".';

function readSkill() {
  const raw = fs.readFileSync(skillPath, 'utf8');
  const frontmatter = raw.match(/^---[^\S\r\n]*\r?\n([\s\S]*?)\r?\n---[^\S\r\n]*(?:\r?\n|$)/);
  if (!frontmatter) throw new Error(`Missing skill frontmatter: ${skillPath}`);

  const description = frontmatter[1]
    .match(/^description:\s*(.+)$/m)?.[1]
    .trim()
    .replace(/^"(.*)"$/, '$1');
  if (!description) throw new Error(`Missing skill description: ${skillPath}`);

  return {
    description,
    content: raw.slice(frontmatter[0].length).replace(/(?:\r?\n)+$/, ''),
  };
}

export default {
  id: SKILL_ID,

  async setup(ctx) {
    const { description, content } = readSkill();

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
        execute: ({ sessionID, prompt, delivery }) =>
          ctx.session.prompt({
            ...prompt,
            sessionID,
            text: prompt.text ? `${COMMAND_TEMPLATE}\n\n${prompt.text}` : COMMAND_TEMPLATE,
            delivery,
          }),
      });
    });

    await ctx.session.hook('context', (event) => {
      event.system.push({ type: 'text', text: `${ACTIVE_HEADER}\n\n${content}` });
    });
  },
};
