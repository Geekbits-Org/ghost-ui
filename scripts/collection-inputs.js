const Handlebars = require('handlebars');

// Existing installs keep the standalone #get. An explicit opt-in distinguishes
// an intentionally empty array from an absent input or Ghost's ambient posts.
const resources = {
  'tag-grid':'tags', 'tag-bar':'tags', 'author-list':'authors',
  'featured-posts':'posts', 'post-carousel':'posts', 'category-section':'posts',
  'related-posts':'posts', 'series-nav':'posts',
  'pricing-table':'tiers', 'tier-comparison':'tiers'
};

function allowProvidedData(component) {
  const resource = resources[component.name];
  if (!resource) return;
  const partial = component.files.find(f => f.type === 'partial');
  const source = partial.content;
  const lines = [0];
  for (const match of source.matchAll(/\n/g)) lines.push(match.index + 1);
  const offset = loc => lines[loc.line - 1] + loc.column;
  const contents = node => source.slice(offset(node.loc.start), offset(node.loc.end));
  const queries = [];
  function collect(program) {
    for (const node of program?.body || []) {
      if (node.type !== 'BlockStatement') continue;
      if (node.path.original === 'get') {
        if (node.params[0].value !== resource) throw new Error('Unexpected collection in ' + component.name);
        queries.push(node);
      } else {
        collect(node.program);
        collect(node.inverse);
      }
    }
  }
  collect(Handlebars.parse(source));
  if (!queries.length) throw new Error('Missing query in ' + component.name);
  // The standalone #get can have an independent failure branch. Only copy
  // the success program, retaining its own empty-list handling.
  const supplied = contents(queries[0].program);
  if (queries.some(q => contents(q.program) !== supplied)) {
    throw new Error('Different collection templates in ' + component.name);
  }
  // Ghost resolves #get asynchronously after inline partials leave scope.
  // A companion file keeps one editable layout for both data paths.
  const scope = Handlebars.parse(source).body.find(n => n.type === 'BlockStatement' && n.path.original === 'with');
  if (!scope) throw new Error('Missing collection scope in ' + component.name);
  const id = component.name + '-items';
  const render = '{{> "components/' + id + '" this ghcnInput=ghostcnStyles}}';
  const content = '{{#with ghcnInput as |ghostcnStyles|}}{{#with ../this}}' +
    supplied + '{{/with}}{{/with}}';
  Handlebars.parse(content);
  component.files.push({ name: id + '.hbs', target: 'partials/components/' + id + '.hbs', type: 'partial', content });
  const region = queries.length === 1 ? queries[0] : scope.program;
  const start = offset(region.loc.start), end = offset(region.loc.end);
  let standalone = source.slice(start, end);
  for (const q of queries.slice().reverse()) {
    standalone = standalone.slice(0, offset(q.program.loc.start) - start) + render +
      standalone.slice(offset(q.program.loc.end) - start);
  }
  partial.content = source.slice(0, start) +
    '{{#if ghostcnStyles.useProvided}}' + render + '{{else}}' + standalone + '{{/if}}' + source.slice(end);
  Handlebars.parse(partial.content);
  component.parameters ??= {};
  component.parameters.useProvided = {
    description: 'Render the caller’s ' + resource + ' collection, including an empty result, without a second Ghost query. Supply already filtered and ordered records.'
  };
}

module.exports = { allowProvidedData };
