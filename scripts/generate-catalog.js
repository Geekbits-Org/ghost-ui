const fs = require('node:fs');
const path = require('node:path');

// Generate both discovery surfaces from the same manifests the CLI installs.
module.exports = function generateCatalog(components) {
  const root = path.join(__dirname,'..');
  const readme = path.join(root,'README.md');
  const source = fs.readFileSync(readme,'utf8');
  const ordered = [...components].sort((a,b)=>a.name.localeCompare(b.name));
  const code = value => '`' + value + '`';
  const rows = ordered.map(m => [
    code(m.name) + (m.releaseChannel === 'development' ? ' (dev)' : ''),
    m.description.replaceAll('|','\\|'), m.files.map(f=>code(f.name)).join(', ')
  ].join(' | '));
  const table = ['| Component | Description | Files |','| :--- | :--- | :--- |',...rows.map(row=>'| '+row+' |')].join('\n');
  const updated = source.replace(/\| Component \| Description \| Files \|[\s\S]*?(?=\r?\n\r?\n)/,()=>table);
  if (updated !== source) fs.writeFileSync(readme,updated);
  const args = {
    'radio-group':'name="${1:cadence}"', 'contact-form':'contactHref="${1:mailto:editor@example.org}"',
    'series-nav':'seriesSlug="${1:series}"', 'stat-strip':'stat1Label="${1:Label}" stat1Value="${2:Value}"',
    'testimonial-grid':'item1Name="${1:Name}" item1Quote="${2:Quote}"', 'logo-cloud':'logo1="${1:Name}"',
    'faq-section':'q1="${1:Question}" a1="${2:Answer}"', 'feature-grid':'item1Title="${1:Title}" item1Body="${2:Description}"',
    timeline:'item1Title="${1:Milestone}" item1Date="${2:Date}"', 'category-section':'tag="${1:slug}"',
    'copy-field':'value="${1:Text to copy}"', 'pull-quote':'quote="${1:Quote}"'
  };
  const snippets = Object.fromEntries(ordered.map(m=>{
    const choices = m.parameters?.variant?.options;
    const param = args[m.name] || (choices?.length ? 'variant="${1|' + choices.join(',') + '|}"' : '');
    const body = m.name === 'pagination' ? '{{pagination}}' : '{{> "components/'+m.name+'"'+(param?' '+param:'')+'}}';
    return ['Ghostcn '+m.name, {prefix:'ghcn-'+m.name,scope:'handlebars',body:body+'$0',description:m.description}];
  }));
  fs.writeFileSync(path.join(root,'docs/examples/ghostcn.code-snippets'),JSON.stringify(snippets,null,2)+'\n');
};

