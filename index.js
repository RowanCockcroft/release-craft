'use strict';
function renderRelease(text, version) {
  if (!/^\d+\.\d+\.\d+$/.test(version || '')) throw new Error('Version must use x.y.z format');
  const groups = { feat: 'Features', fix: 'Fixes', docs: 'Documentation' };
  const items = { Features: [], Fixes: [], Documentation: [], 'Other Changes': [] };
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim().replace(/^[-*] /, '');
    if (!line) continue;
    const match = /^(feat|fix|docs)(?:\([^)]+\))?(!)?:\s+(.+)$/i.exec(line);
    const group = match ? groups[match[1].toLowerCase()] : 'Other Changes';
    items[group].push(match ? match[3] : line);
  }
  let output = '# Release ' + version;
  for (const [group, entries] of Object.entries(items)) {
    if (!entries.length) continue;
    output += '\n\n## ' + group + '\n\n' + entries.map(x => '- ' + x).join('\n');
  }
  return output + '\n';
}
if (require.main === module) {
  const fs = require('node:fs');
  try { process.stdout.write(renderRelease(fs.readFileSync(process.argv[3] || '', 'utf8'), process.argv[2])); }
  catch (error) { console.error('Usage: node index.js <x.y.z> <changes.txt>\n' + error.message); process.exitCode = 1; }
}
module.exports = { renderRelease };
