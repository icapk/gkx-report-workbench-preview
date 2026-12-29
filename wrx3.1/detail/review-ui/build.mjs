import { build, transform } from 'esbuild';
import postcss from 'postcss';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const vendor = path.join(here, '../vendor');
const result = await build({
  absWorkingDir: here, entryPoints: ['Panel.jsx'], outfile: '../vendor/arco-review.js',
  bundle: true, minify: true, write: false, metafile: true, legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' }, target: 'es2020',
});

// The paper, its toolbar and their dialogs share the iframe with the review UI.
for (const file of result.outputFiles) {
  if (!file.path.endsWith('.css')) {
    await writeFile(file.path, file.contents);
    continue;
  }
  const sheet = postcss.parse(file.text);
  sheet.walkRules(rule => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    rule.selectors = rule.selectors.map(selector => {
      if (selector === 'body' || selector === 'html' || selector === ':root') return ':where(.qa-arco)';
      if (selector.startsWith('body[arco-theme=dark]')) return selector.replace('body[arco-theme=dark]', 'body[arco-theme=dark] :where(.qa-arco)');
      return ':where(.qa-arco) ' + selector;
    });
    if (rule.selectors.every(s => s === ':where(.qa-arco)')) {
      rule.walkDecls(decl => { if (!decl.prop.startsWith('--')) decl.remove(); });
      if (!rule.nodes.length) rule.remove();
    }
  });
  const css = await transform(sheet.toString(), { loader:'css', minify:true });
  await writeFile(file.path, css.code);
}

const packages = new Set();
for (const input of Object.keys(result.metafile.inputs)) {
  const match = input.match(/(?:^|\/)node_modules\/((?:@[^/]+\/)?[^/]+)\//);
  if (match) packages.add(match[1]);
}
const notices = [];
for (const name of [...packages].sort()) {
  const dir = path.join(here, 'node_modules', name);
  const pkg = JSON.parse(await readFile(path.join(dir, 'package.json'), 'utf8'));
  const files = (await readdir(dir)).filter(f => /^(licen[sc]e|copying|notice)([.-].*)?$/i.test(f));
  const license = await Promise.all(files.map(f => readFile(path.join(dir, f), 'utf8')));
  notices.push([name+' '+pkg.version+' ('+pkg.license+')', ...license].join('\n'));
}
await writeFile(path.join(vendor, 'arco-review.LICENSE.txt'), notices.join('\n\n'));

// The static site already uses content hashes for nested report and session URLs.
const root = path.resolve(here, '../..');
const { createHash } = await import('node:crypto');
async function updateRef(parent, ref) {
  const page = path.join(root,parent);
  const bytes = await readFile(path.resolve(path.dirname(page),ref));
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0,12);
  const html = await readFile(page,'utf8');
  const matches=[...html.matchAll(/["']([^"'\s]+)\?v=([a-f0-9]{12})(?=["'])/g)].filter(match=>match[1]===ref);
  if (matches.length!==1) throw Error('Expected one '+ref+' in '+parent);
  const start=matches[0].index+1+ref.length+3;
  const old=matches[0][2];
  if (old!==hash) await writeFile(page,html.slice(0,start)+hash+html.slice(start+12));
}
for (const ref of ['network.js','engine.js','view.js','view.css','../detail/vendor/arco-review.js','../detail/quality-review-data.js','../detail/quality-network.css']) await updateRef('agent-visualization/index.html',ref);
await updateRef('assets/session-pane.js','../agent-visualization/index.html');
await updateRef('assets/FlowRouter-DaE8lE-W.js','./session-pane.js');
const entries=[['index.html','home-_0B7HH4c.js'],['clarification.html','clarification-CddRIy6X.js'],['report-status.html','report-status-preview.js']];
for (const [page,entry] of entries) {
  await updateRef('assets/'+entry,'./FlowRouter-DaE8lE-W.js');
  await updateRef(page,'./assets/'+entry);
  if (page!=='report-status.html') await updateRef(page,'./assets/FlowRouter-DaE8lE-W.js');
}
for (const ref of ['../agent-visualization/network.js','../agent-visualization/view.css','quality-review-data.js','quality-network.css','vendor/arco-review.css','vendor/arco-review.js','quality-cycle.js','quality-review.css','workspace.js']) await updateRef('detail/index.html',ref);
await updateRef('assets/session-reports.js','../detail/index.html');
for (const page of ['index.html','clarification.html','report-status.html']) {
  await updateRef(page,'./detail/quality-review-data.js');
  await updateRef(page,'./detail/quality-cycle.js');
  await updateRef(page,'./assets/session-reports.js');
}
