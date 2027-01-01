import prettier from 'prettier';
import fs from 'fs/promises';
import path from 'path';

const changelog_file = await fs.readFile(path.join('./', 'CHANGELOG.md'), 'utf-8');

await fs.writeFile(path.join('./.github', 'RELEASE_NOTE.md'), await prettier.format(/<!-- START: release_note -->(.*?)<!-- END: release_note -->/s.exec(changelog_file)?.[1] ?? '', { parser: 'markdown', ...(await prettier.resolveConfig(path.join('./', '.prettierrc.json'))) }));
