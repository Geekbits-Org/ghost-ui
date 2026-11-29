const { applyStyleSlots } = require('./component-styling');
const { token, section, sectionTitle, cardTitle, surface, focusWithin } = require('./component-defaults');

const choice = (key, values, fallback = 'default') => values
  .filter(value => value !== fallback)
  .reduceRight((otherwise, value) => `{{#match ${key} "${value}"}}${value}{{else}}${otherwise}{{/match}}`, fallback);

const sizes = ['sm', 'default', 'lg'];

function utilComponent({ name, type, description, markup, css, slots, parameters, notes }) {
  return applyStyleSlots({
    name,
    type,
    description,
    dependencies: [],
    ghost_version: '>=5.0.0',
    parameters,
    files: [
      { name: `${name}.hbs`, type: 'partial', target: `partials/components/${name}.hbs`, content: markup },
      { name: `${name}.css`, type: 'style', target: `assets/css/components/${name}.css`, content: css }
    ],
    gscan: { rules_satisfied: ['GS010-PJ-VALID'], notes }
  }, slots);
}

// 1. switch
const toggleSwitch = utilComponent({
  name: 'switch',
  type: 'components:ui',
  description: 'Accessible zero-JS native toggle switch (role="switch") with default and selectable card styles.',
  markup: `<label class="ghcn-ui-switch" data-variant="${choice('variant', ['default', 'card'])}" data-size="${choice('size', sizes)}">
  <span class="ghcn-ui-switch__copy">
    <span class="ghcn-ui-switch__label">{{#if label}}{{label}}{{else}}Weekly digest email{{/if}}</span>
    {{#if description}}<span class="ghcn-ui-switch__desc">{{description}}</span>{{/if}}
  </span>
  <span class="ghcn-ui-switch__control">
    <input
      class="ghcn-ui-switch__input"
      type="checkbox"
      role="switch"
      {{#if name}}name="{{name}}"{{/if}}
      {{#if value}}value="{{value}}"{{/if}}
      {{#if checked}}checked{{/if}}
      {{#if disabled}}disabled{{/if}}
    />
    <span class="ghcn-ui-switch__track" aria-hidden="true"><span class="ghcn-ui-switch__thumb"></span></span>
  </span>
</label>`,
  css: `.ghcn-ui-switch { box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; font-family: inherit; font-size: ${token('text-small')}; color: var(--foreground); cursor: pointer; }
.ghcn-ui-switch *, .ghcn-ui-switch *::before, .ghcn-ui-switch *::after { box-sizing: border-box; }
.ghcn-ui-switch:where([data-variant="card"]) { ${surface} padding: 14px 16px; transition: border-color 150ms ease, background-color 150ms ease; }
.ghcn-ui-switch:where([data-variant="card"]):hover { border-color: color-mix(in srgb, var(--foreground) 22%, var(--border)); }
.ghcn-ui-switch:where([data-variant="card"]):has(input:checked) { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 5%, var(--card)); }
.ghcn-ui-switch:has(input:disabled) { opacity: .55; cursor: not-allowed; }
.ghcn-ui-switch__copy { display: grid; gap: 3px; min-width: 0; }
.ghcn-ui-switch__label { font-weight: 600; line-height: 1.35; color: var(--foreground); }
.ghcn-ui-switch__desc { font-size: 13px; line-height: 1.45; color: var(--muted-foreground); }
.ghcn-ui-switch__control { position: relative; flex: 0 0 auto; display: inline-flex; }
.ghcn-ui-switch__input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: inherit; }
.ghcn-ui-switch__track { position: relative; display: inline-flex; align-items: center; width: 42px; height: 24px; padding: 2px; border-radius: 9999px; background: var(--input, var(--border)); transition: background-color 160ms ease; }
.ghcn-ui-switch__thumb { width: 20px; height: 20px; border-radius: 9999px; background: #ffffff; box-shadow: 0 1px 3px rgba(0, 0, 0, .22); transform: translateX(0); transition: transform 160ms ease; }
.ghcn-ui-switch__input:checked + .ghcn-ui-switch__track { background: var(--primary); }
.ghcn-ui-switch__input:checked + .ghcn-ui-switch__track .ghcn-ui-switch__thumb { transform: translateX(18px); }
.ghcn-ui-switch__input:focus-visible + .ghcn-ui-switch__track { outline: 2px solid var(--ring, var(--primary)); outline-offset: 2px; }
.ghcn-ui-switch:where([data-size="sm"]) .ghcn-ui-switch__track { width: 34px; height: 20px; }
.ghcn-ui-switch:where([data-size="sm"]) .ghcn-ui-switch__thumb { width: 16px; height: 16px; }
.ghcn-ui-switch:where([data-size="sm"]) .ghcn-ui-switch__input:checked + .ghcn-ui-switch__track .ghcn-ui-switch__thumb { transform: translateX(14px); }
.ghcn-ui-switch:where([data-size="lg"]) .ghcn-ui-switch__track { width: 50px; height: 28px; }
.ghcn-ui-switch:where([data-size="lg"]) .ghcn-ui-switch__thumb { width: 24px; height: 24px; }
.ghcn-ui-switch:where([data-size="lg"]) .ghcn-ui-switch__input:checked + .ghcn-ui-switch__track .ghcn-ui-switch__thumb { transform: translateX(22px); }
@media (prefers-reduced-motion: reduce) { .ghcn-ui-switch__track, .ghcn-ui-switch__thumb { transition: none; } }`,
  slots: {
    class: ['ghcn-ui-switch'],
    inputClass: ['ghcn-ui-switch__input'],
    labelClass: ['ghcn-ui-switch__label']
  },
  parameters: {
    variant: { description: 'Presentation: default or card.', options: ['default', 'card'], default: 'default' },
    size: { description: 'Switch scale: sm, default, or lg.', options: sizes, default: 'default' },
    label: { description: 'Primary switch label.', default: 'Weekly digest email' },
    description: { description: 'Optional muted helper text below the label.' },
    name: { description: 'Optional native form input name.' },
    value: { description: 'Optional form value.' },
    checked: { description: 'Boolean. Checked state.' },
    disabled: { description: 'Boolean. Disabled state.' }
  },
  notes: 'Zero-JS native checkbox input with role="switch".'
});

// 2. radio-group
const radioGroup = utilComponent({
  name: 'radio-group',
  type: 'components:ui',
  description: 'Accessible native radio button group with default and selectable card styles.',
  markup: `<fieldset class="ghcn-ui-radio" data-variant="${choice('variant', ['default', 'card'])}" data-size="${choice('size', sizes)}">
  <legend class="ghcn-ui-radio__legend">{{#if legend}}{{legend}}{{else}}Delivery frequency{{/if}}</legend>
  <div class="ghcn-ui-radio__options">
    <label class="ghcn-ui-radio__option">
      <span class="ghcn-ui-radio__control">
        <input class="ghcn-ui-radio__input" type="radio" name="{{#if name}}{{name}}{{else}}ghcn-radio{{/if}}" value="{{#if option1Value}}{{option1Value}}{{else}}option-1{{/if}}" checked />
        <span class="ghcn-ui-radio__dot" aria-hidden="true"></span>
      </span>
      <span class="ghcn-ui-radio__copy">
        <span class="ghcn-ui-radio__label">{{#if option1}}{{option1}}{{else}}Every new post{{/if}}</span>
        {{#if option1Desc}}<span class="ghcn-ui-radio__desc">{{option1Desc}}</span>{{/if}}
      </span>
    </label>
    <label class="ghcn-ui-radio__option">
      <span class="ghcn-ui-radio__control">
        <input class="ghcn-ui-radio__input" type="radio" name="{{#if name}}{{name}}{{else}}ghcn-radio{{/if}}" value="{{#if option2Value}}{{option2Value}}{{else}}option-2{{/if}}" />
        <span class="ghcn-ui-radio__dot" aria-hidden="true"></span>
      </span>
      <span class="ghcn-ui-radio__copy">
        <span class="ghcn-ui-radio__label">{{#if option2}}{{option2}}{{else}}Weekly Sunday digest{{/if}}</span>
        {{#if option2Desc}}<span class="ghcn-ui-radio__desc">{{option2Desc}}</span>{{/if}}
      </span>
    </label>
    {{#if option3}}
    <label class="ghcn-ui-radio__option">
      <span class="ghcn-ui-radio__control">
        <input class="ghcn-ui-radio__input" type="radio" name="{{#if name}}{{name}}{{else}}ghcn-radio{{/if}}" value="{{#if option3Value}}{{option3Value}}{{else}}option-3{{/if}}" />
        <span class="ghcn-ui-radio__dot" aria-hidden="true"></span>
      </span>
      <span class="ghcn-ui-radio__copy">
        <span class="ghcn-ui-radio__label">{{option3}}</span>
        {{#if option3Desc}}<span class="ghcn-ui-radio__desc">{{option3Desc}}</span>{{/if}}
      </span>
    </label>
    {{/if}}
  </div>
</fieldset>`,
  css: `.ghcn-ui-radio { box-sizing: border-box; margin: 0; padding: 0; border: 0; width: 100%; font-family: inherit; font-size: ${token('text-small')}; color: var(--foreground); }
.ghcn-ui-radio *, .ghcn-ui-radio *::before, .ghcn-ui-radio *::after { box-sizing: border-box; }
.ghcn-ui-radio__legend { padding: 0; margin-bottom: 10px; font-size: 13.5px; font-weight: 600; color: var(--foreground); }
.ghcn-ui-radio__options { display: grid; gap: 10px; }
.ghcn-ui-radio__option { display: flex; align-items: flex-start; gap: 10px; cursor: pointer; }
.ghcn-ui-radio:where([data-variant="card"]) .ghcn-ui-radio__option { ${surface} padding: 13px 15px; transition: border-color 150ms ease, background-color 150ms ease; }
.ghcn-ui-radio:where([data-variant="card"]) .ghcn-ui-radio__option:hover { border-color: color-mix(in srgb, var(--foreground) 22%, var(--border)); }
.ghcn-ui-radio:where([data-variant="card"]) .ghcn-ui-radio__option:has(input:checked) { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 5%, var(--card)); }
.ghcn-ui-radio__control { position: relative; flex: 0 0 auto; margin-top: 2px; display: inline-flex; }
.ghcn-ui-radio__input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: inherit; }
.ghcn-ui-radio__dot { width: 18px; height: 18px; border-radius: 9999px; border: 1.5px solid var(--input, var(--border)); background: var(--background); display: grid; place-items: center; transition: border-color 150ms ease; }
.ghcn-ui-radio__dot::after { content: ""; width: 8px; height: 8px; border-radius: 9999px; background: var(--primary); transform: scale(0); transition: transform 140ms ease; }
.ghcn-ui-radio__input:checked + .ghcn-ui-radio__dot { border-color: var(--primary); }
.ghcn-ui-radio__input:checked + .ghcn-ui-radio__dot::after { transform: scale(1); }
.ghcn-ui-radio__input:focus-visible + .ghcn-ui-radio__dot { outline: 2px solid var(--ring, var(--primary)); outline-offset: 2px; }
.ghcn-ui-radio__copy { display: grid; gap: 2px; min-width: 0; }
.ghcn-ui-radio__label { font-weight: 500; line-height: 1.4; color: var(--foreground); }
.ghcn-ui-radio__desc { font-size: 12.5px; line-height: 1.45; color: var(--muted-foreground); }
.ghcn-ui-radio:where([data-size="sm"]) { font-size: 13px; }
.ghcn-ui-radio:where([data-size="sm"]) .ghcn-ui-radio__dot { width: 16px; height: 16px; }
.ghcn-ui-radio:where([data-size="sm"]) .ghcn-ui-radio__dot::after { width: 6px; height: 6px; }
.ghcn-ui-radio:where([data-size="lg"]) { font-size: 15px; }
.ghcn-ui-radio:where([data-size="lg"]) .ghcn-ui-radio__dot { width: 20px; height: 20px; }
.ghcn-ui-radio:where([data-size="lg"]) .ghcn-ui-radio__dot::after { width: 10px; height: 10px; }`,
  slots: {
    class: ['ghcn-ui-radio'],
    legendClass: ['ghcn-ui-radio__legend'],
    optionClass: ['ghcn-ui-radio__option']
  },
  parameters: {
    variant: { description: 'Presentation: default or card.', options: ['default', 'card'], default: 'default' },
    size: { description: 'Control scale: sm, default, or lg.', options: sizes, default: 'default' },
    legend: { description: 'Group heading label.', default: 'Delivery frequency' },
    name: { description: 'Shared native radio group name.', default: 'ghcn-radio' },
    option1: { description: 'First option label.', default: 'Every new post' },
    option1Desc: { description: 'Optional first option description.' },
    option1Value: { description: 'Optional first option value.' },
    option2: { description: 'Second option label.', default: 'Weekly Sunday digest' },
    option2Desc: { description: 'Optional second option description.' },
    option2Value: { description: 'Optional second option value.' },
    option3: { description: 'Optional third option label.' },
    option3Desc: { description: 'Optional third option description.' },
    option3Value: { description: 'Optional third option value.' }
  },
  notes: 'Zero-JS semantic fieldset/legend native radio group.'
});

// 3. tooltip
const tooltip = utilComponent({
  name: 'tooltip',
  type: 'components:ui',
  description: 'Pure CSS hover and keyboard-focus tooltip for metadata hints, icons, and badges.',
  markup: `<span class="ghcn-ui-tooltip" data-placement="${choice('placement', ['top', 'bottom', 'left', 'right'], 'top')}" data-variant="${choice('variant', ['default', 'light'])}">
  <button type="button" class="ghcn-ui-tooltip__trigger">
    {{#> @partial-block}}{{#if label}}{{label}}{{else}}Hover or focus me{{/if}}{{/@partial-block}}
  </button>
  <span class="ghcn-ui-tooltip__bubble" role="tooltip">{{#if content}}{{content}}{{else}}Pure CSS tooltip — accessible via keyboard focus and hover.{{/if}}</span>
</span>`,
  css: `.ghcn-ui-tooltip { box-sizing: border-box; position: relative; display: inline-flex; align-items: center; font-family: inherit; }
.ghcn-ui-tooltip *, .ghcn-ui-tooltip *::before, .ghcn-ui-tooltip *::after { box-sizing: border-box; }
.ghcn-ui-tooltip__trigger { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border: 1px solid var(--border); border-radius: ${token('control-radius')}; background: var(--card, var(--background)); color: var(--foreground); font: inherit; font-size: 13.5px; font-weight: 500; cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease; }
.ghcn-ui-tooltip__trigger:hover { background: var(--secondary); }
.ghcn-ui-tooltip__bubble { position: absolute; z-index: 40; width: max-content; max-width: 240px; padding: 7px 11px; border-radius: 7px; background: var(--foreground); color: var(--background); font-size: 12px; font-weight: 500; line-height: 1.4; text-align: center; box-shadow: 0 8px 20px rgba(0, 0, 0, .18); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 150ms ease, transform 150ms ease, visibility 150ms ease; }
.ghcn-ui-tooltip:where([data-variant="light"]) .ghcn-ui-tooltip__bubble { background: var(--popover, var(--card)); color: var(--popover-foreground, var(--foreground)); border: 1px solid var(--border); box-shadow: 0 8px 24px rgba(0, 0, 0, .1); }
.ghcn-ui-tooltip:where([data-placement="top"]) .ghcn-ui-tooltip__bubble { bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%) translateY(4px); }
.ghcn-ui-tooltip:where([data-placement="bottom"]) .ghcn-ui-tooltip__bubble { top: calc(100% + 8px); left: 50%; transform: translateX(-50%) translateY(-4px); }
.ghcn-ui-tooltip:where([data-placement="left"]) .ghcn-ui-tooltip__bubble { right: calc(100% + 8px); top: 50%; transform: translateY(-50%) translateX(4px); }
.ghcn-ui-tooltip:where([data-placement="right"]) .ghcn-ui-tooltip__bubble { left: calc(100% + 8px); top: 50%; transform: translateY(-50%) translateX(-4px); }
.ghcn-ui-tooltip:hover .ghcn-ui-tooltip__bubble,
.ghcn-ui-tooltip:focus-within .ghcn-ui-tooltip__bubble { opacity: 1; visibility: visible; }
.ghcn-ui-tooltip:where([data-placement="top"]):is(:hover, :focus-within) .ghcn-ui-tooltip__bubble,
.ghcn-ui-tooltip:where([data-placement="bottom"]):is(:hover, :focus-within) .ghcn-ui-tooltip__bubble { transform: translateX(-50%) translateY(0); }
.ghcn-ui-tooltip:where([data-placement="left"]):is(:hover, :focus-within) .ghcn-ui-tooltip__bubble,
.ghcn-ui-tooltip:where([data-placement="right"]):is(:hover, :focus-within) .ghcn-ui-tooltip__bubble { transform: translateY(-50%) translateX(0); }
@media (prefers-reduced-motion: reduce) { .ghcn-ui-tooltip__bubble { transition: none; } }
${focusWithin('.ghcn-ui-tooltip')}`,
  slots: {
    class: ['ghcn-ui-tooltip'],
    triggerClass: ['ghcn-ui-tooltip__trigger'],
    bubbleClass: ['ghcn-ui-tooltip__bubble']
  },
  parameters: {
    placement: { description: 'Bubble side: top, bottom, left, or right.', options: ['top', 'bottom', 'left', 'right'], default: 'top' },
    variant: { description: 'Bubble surface: default (inverted contrast) or light.', options: ['default', 'light'], default: 'default' },
    label: { description: 'Trigger button text when not used as a partial block.', default: 'Hover or focus me' },
    content: { description: 'Tooltip message text.' }
  },
  notes: 'Pure CSS tooltip responding to hover and keyboard :focus-within.'
});

// 4. timeline
const timeline = utilComponent({
  name: 'timeline',
  type: 'components:ui',
  description: 'Vertical editorial timeline for publication changelogs, company milestones, and author biographies.',
  markup: `<ol class="ghcn-timeline" data-variant="${choice('variant', ['default', 'compact', 'card'])}">
  <li class="ghcn-timeline__item">
    <span class="ghcn-timeline__dot" aria-hidden="true"></span>
    <div class="ghcn-timeline__content">
      <time class="ghcn-timeline__date">{{#if item1Date}}{{item1Date}}{{else}}Nov 2026{{/if}}</time>
      <h3 class="ghcn-timeline__title">{{#if item1Title}}{{item1Title}}{{else}}Launched Ghostcn 1.6{{/if}}</h3>
      <p class="ghcn-timeline__body">{{#if item1Body}}{{item1Body}}{{else}}Expanded the native Handlebars library with editorial, membership, and layout blocks.{{/if}}</p>
    </div>
  </li>
  <li class="ghcn-timeline__item">
    <span class="ghcn-timeline__dot" aria-hidden="true"></span>
    <div class="ghcn-timeline__content">
      <time class="ghcn-timeline__date">{{#if item2Date}}{{item2Date}}{{else}}Aug 2026{{/if}}</time>
      <h3 class="ghcn-timeline__title">{{#if item2Title}}{{item2Title}}{{else}}Reached 10,000 readers{{/if}}</h3>
      <p class="ghcn-timeline__body">{{#if item2Body}}{{item2Body}}{{else}}Introduced paid supporter tiers and member-only weekly dispatches.{{/if}}</p>
    </div>
  </li>
  {{#if item3Title}}
  <li class="ghcn-timeline__item">
    <span class="ghcn-timeline__dot" aria-hidden="true"></span>
    <div class="ghcn-timeline__content">
      {{#if item3Date}}<time class="ghcn-timeline__date">{{item3Date}}</time>{{/if}}
      <h3 class="ghcn-timeline__title">{{item3Title}}</h3>
      {{#if item3Body}}<p class="ghcn-timeline__body">{{item3Body}}</p>{{/if}}
    </div>
  </li>
  {{else}}
  <li class="ghcn-timeline__item">
    <span class="ghcn-timeline__dot" aria-hidden="true"></span>
    <div class="ghcn-timeline__content">
      <time class="ghcn-timeline__date">Jan 2026</time>
      <h3 class="ghcn-timeline__title">Published Issue #1</h3>
      <p class="ghcn-timeline__body">Started an independent Ghost publication focused on thoughtful craft and design.</p>
    </div>
  </li>
  {{/if}}
  {{#if item4Title}}
  <li class="ghcn-timeline__item">
    <span class="ghcn-timeline__dot" aria-hidden="true"></span>
    <div class="ghcn-timeline__content">
      {{#if item4Date}}<time class="ghcn-timeline__date">{{item4Date}}</time>{{/if}}
      <h3 class="ghcn-timeline__title">{{item4Title}}</h3>
      {{#if item4Body}}<p class="ghcn-timeline__body">{{item4Body}}</p>{{/if}}
    </div>
  </li>
  {{/if}}
</ol>`,
  css: `.ghcn-timeline { box-sizing: border-box; position: relative; display: grid; gap: 24px; margin: ${token('section-space')} 0; padding: 0 0 0 24px; list-style: none; font-family: inherit; color: var(--foreground); }
.ghcn-timeline *, .ghcn-timeline *::before, .ghcn-timeline *::after { box-sizing: border-box; }
.ghcn-timeline::before { content: ""; position: absolute; top: 8px; bottom: 8px; left: 5px; width: 2px; background: var(--border); }
.ghcn-timeline__item { position: relative; display: grid; }
.ghcn-timeline__dot { position: absolute; left: -24px; top: 6px; width: 12px; height: 12px; border-radius: 9999px; border: 2px solid var(--primary); background: var(--background); box-shadow: 0 0 0 4px var(--background); }
.ghcn-timeline__item:first-child .ghcn-timeline__dot { background: var(--primary); }
.ghcn-timeline__content { display: grid; gap: 4px; }
.ghcn-timeline__date { font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--primary); }
.ghcn-timeline__title { ${cardTitle} margin: 0; font-size: 16.5px; }
.ghcn-timeline__body { margin: 2px 0 0; font-size: 14px; line-height: 1.6; color: var(--muted-foreground); }
.ghcn-timeline:where([data-variant="compact"]) { gap: 14px; }
.ghcn-timeline:where([data-variant="compact"]) .ghcn-timeline__body { font-size: 13.5px; }
.ghcn-timeline:where([data-variant="card"]) { gap: 16px; }
.ghcn-timeline:where([data-variant="card"]) .ghcn-timeline__content { ${surface} padding: 16px 18px; box-shadow: 0 1px 2px rgba(0, 0, 0, .03); }
.ghcn-timeline:where([data-variant="card"]) .ghcn-timeline__dot { top: 20px; }`,
  slots: {
    class: ['ghcn-timeline'],
    itemClass: ['ghcn-timeline__item'],
    titleClass: ['ghcn-timeline__title']
  },
  parameters: {
    variant: { description: 'Timeline style: default, compact, or card.', options: ['default', 'compact', 'card'], default: 'default' },
    item1Date: { description: 'Milestone 1 date.' },
    item1Title: { description: 'Milestone 1 heading.' },
    item1Body: { description: 'Milestone 1 description.' },
    item2Date: { description: 'Milestone 2 date.' },
    item2Title: { description: 'Milestone 2 heading.' },
    item2Body: { description: 'Milestone 2 description.' },
    item3Date: { description: 'Optional milestone 3 date.' },
    item3Title: { description: 'Optional milestone 3 heading.' },
    item3Body: { description: 'Optional milestone 3 description.' },
    item4Date: { description: 'Optional milestone 4 date.' },
    item4Title: { description: 'Optional milestone 4 heading.' },
    item4Body: { description: 'Optional milestone 4 description.' }
  },
  notes: 'Pure CSS semantic ordered list timeline.'
});

// 5. skeleton
const skeleton = utilComponent({
  name: 'skeleton',
  type: 'components:ui',
  description: 'Accessible shimmer loading placeholder presets (card, post, avatar, text) with reduced-motion support.',
  markup: `<div class="ghcn-skeleton" data-variant="${choice('variant', ['card', 'post', 'avatar', 'text'], 'card')}" role="status" aria-busy="true" aria-label="{{#if label}}{{label}}{{else}}Loading content{{/if}}">
  {{#match variant "avatar"}}
    <span class="ghcn-skeleton__block ghcn-skeleton__circle"></span>
    <div class="ghcn-skeleton__stack">
      <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--md"></span>
      <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--sm"></span>
    </div>
  {{else}}{{#match variant "text"}}
    <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--lg"></span>
    <span class="ghcn-skeleton__block ghcn-skeleton__line"></span>
    <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--md"></span>
  {{else}}{{#match variant "post"}}
    <div class="ghcn-skeleton__stack">
      <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--sm"></span>
      <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--lg"></span>
      <span class="ghcn-skeleton__block ghcn-skeleton__line"></span>
    </div>
    <span class="ghcn-skeleton__block ghcn-skeleton__thumb"></span>
  {{else}}
    <span class="ghcn-skeleton__block ghcn-skeleton__media"></span>
    <div class="ghcn-skeleton__body">
      <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--sm"></span>
      <span class="ghcn-skeleton__block ghcn-skeleton__line ghcn-skeleton__line--lg"></span>
      <span class="ghcn-skeleton__block ghcn-skeleton__line"></span>
    </div>
  {{/match}}{{/match}}{{/match}}
</div>`,
  css: `@keyframes ghcn-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.ghcn-skeleton { box-sizing: border-box; width: 100%; font-family: inherit; }
.ghcn-skeleton *, .ghcn-skeleton *::before, .ghcn-skeleton *::after { box-sizing: border-box; }
.ghcn-skeleton__block { display: block; border-radius: 6px; background: linear-gradient(90deg, var(--muted) 25%, color-mix(in srgb, var(--foreground) 7%, var(--muted)) 50%, var(--muted) 75%); background-size: 200% 100%; animation: ghcn-shimmer 1.6s ease-in-out infinite; }
.ghcn-skeleton:where([data-variant="card"]) { ${surface} overflow: hidden; }
.ghcn-skeleton__media { width: 100%; aspect-ratio: 16 / 9; border-radius: 0; }
.ghcn-skeleton__body { display: grid; gap: 10px; padding: 18px; }
.ghcn-skeleton:where([data-variant="post"]) { ${surface} display: flex; align-items: center; justify-content: space-between; gap: 18px; padding: 16px 18px; }
.ghcn-skeleton__thumb { flex: 0 0 96px; height: 72px; border-radius: 8px; }
.ghcn-skeleton:where([data-variant="avatar"]) { display: flex; align-items: center; gap: 12px; }
.ghcn-skeleton__circle { flex: 0 0 44px; width: 44px; height: 44px; border-radius: 9999px; }
.ghcn-skeleton:where([data-variant="text"]) { display: grid; gap: 10px; }
.ghcn-skeleton__stack { flex: 1 1 auto; min-width: 0; display: grid; gap: 8px; }
.ghcn-skeleton__line { height: 12px; width: 100%; }
.ghcn-skeleton__line--sm { width: 38%; height: 10px; }
.ghcn-skeleton__line--md { width: 64%; }
.ghcn-skeleton__line--lg { width: 82%; height: 16px; }
@media (prefers-reduced-motion: reduce) { .ghcn-skeleton__block { animation: none; background: var(--muted); } }`,
  slots: {
    class: ['ghcn-skeleton']
  },
  parameters: {
    variant: { description: 'Placeholder shape: card, post, avatar, or text.', options: ['card', 'post', 'avatar', 'text'], default: 'card' },
    label: { description: 'Accessible status text.', default: 'Loading content' }
  },
  notes: 'Pure CSS animated shimmer with prefers-reduced-motion fallback.'
});

// 6. error-card
const errorCard = utilComponent({
  name: 'error-card',
  type: 'components:layout',
  description: 'Drop-in 404/500 error page block for Ghost error.hbs with status code, native search trigger, and home CTA.',
  markup: `<section class="ghcn-error-card" data-variant="${choice('variant', ['default', 'minimal', 'bordered'])}" aria-labelledby="ghcn-error-heading">
  <p class="ghcn-error-card__code">{{#if statusCode}}{{statusCode}}{{else}}404{{/if}}</p>
  <h1 class="ghcn-error-card__title" id="ghcn-error-heading">{{#if heading}}{{heading}}{{else}}Page not found{{/if}}</h1>
  <p class="ghcn-error-card__desc">{{#if description}}{{description}}{{else}}The page you are looking for may have been moved, renamed, or unpublished.{{/if}}</p>
  <div class="ghcn-error-card__actions">
    <a class="ghcn-error-card__btn ghcn-error-card__btn--primary" href="{{@site.url}}">{{#if homeLabel}}{{homeLabel}}{{else}}Back to homepage{{/if}}</a>
    {{#unless hideSearch}}
    <button type="button" class="ghcn-error-card__btn ghcn-error-card__btn--outline" data-ghost-search>
      <svg aria-hidden="true" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="m13.5 13.5 3.5 3.5"/></svg>
      <span>{{#if searchLabel}}{{searchLabel}}{{else}}Search stories{{/if}}</span>
    </button>
    {{/unless}}
  </div>
</section>`,
  css: `.ghcn-error-card { ${surface} margin: clamp(32px, 6vw, 72px) auto; width: min(100% - 32px, 560px); padding: clamp(28px, 5vw, 48px) clamp(20px, 4vw, 40px); text-align: center; display: grid; justify-items: center; gap: 12px; font-family: inherit; box-shadow: 0 1px 3px rgba(0, 0, 0, .04); }
.ghcn-error-card *, .ghcn-error-card *::before, .ghcn-error-card *::after { box-sizing: border-box; }
.ghcn-error-card:where([data-variant="minimal"]) { background: transparent; border: 0; box-shadow: none; }
.ghcn-error-card:where([data-variant="bordered"]) { background: transparent; border-style: dashed; box-shadow: none; }
.ghcn-error-card__code { margin: 0; font-size: clamp(44px, 7vw, 68px); font-weight: 800; line-height: 1; letter-spacing: -.05em; font-variant-numeric: tabular-nums; color: var(--primary); }
.ghcn-error-card__title { ${sectionTitle} margin: 4px 0 0; }
.ghcn-error-card__desc { margin: 0; max-width: 44ch; color: var(--muted-foreground); font-size: 15px; line-height: 1.6; }
.ghcn-error-card__actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px; margin-top: 10px; }
.ghcn-error-card__btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 0 18px; border: 1px solid transparent; border-radius: ${token('control-radius')}; font: inherit; font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; transition: opacity 150ms ease, background-color 150ms ease; }
.ghcn-error-card__btn--primary { background: var(--primary); color: var(--primary-foreground); }
.ghcn-error-card__btn--primary:hover { opacity: .9; }
.ghcn-error-card__btn--outline { background: var(--background); color: var(--foreground); border-color: var(--border); }
.ghcn-error-card__btn--outline:hover { background: var(--secondary); }
${focusWithin('.ghcn-error-card')}`,
  slots: {
    class: ['ghcn-error-card'],
    codeClass: ['ghcn-error-card__code'],
    titleClass: ['ghcn-error-card__title'],
    buttonClass: ['ghcn-error-card__btn']
  },
  parameters: {
    variant: { description: 'Card framing: default, minimal, or bordered.', options: ['default', 'minimal', 'bordered'], default: 'default' },
    statusCode: { description: 'HTTP error code (e.g. Ghost {{statusCode}}).', default: '404' },
    heading: { description: 'Main error heading.', default: 'Page not found' },
    description: { description: 'Helpful recovery message.' },
    homeLabel: { description: 'Homepage CTA button text.', default: 'Back to homepage' },
    searchLabel: { description: 'Native search button text.', default: 'Search stories' },
    hideSearch: { description: 'Hide the native Ghost search button when true.' }
  },
  notes: 'Designed for Ghost error.hbs with native @site.url and data-ghost-search.'
});

// 7. skip-link
const skipLink = utilComponent({
  name: 'skip-link',
  type: 'components:layout',
  description: 'WCAG keyboard-accessible "Skip to content" link hidden visually until focused via Tab.',
  markup: `<a class="ghcn-skip-link" href="{{#if href}}{{href}}{{else}}#main-content{{/if}}" data-variant="${choice('variant', ['default', 'pill'])}" data-always-visible="{{#if alwaysVisible}}true{{else}}false{{/if}}">{{#if label}}{{label}}{{else}}Skip to main content{{/if}}</a>`,
  css: `.ghcn-skip-link { box-sizing: border-box; position: fixed; top: 12px; left: 12px; z-index: 90; display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border-radius: ${token('control-radius')}; background: var(--primary); color: var(--primary-foreground); font-family: inherit; font-size: 14px; font-weight: 600; text-decoration: none; box-shadow: 0 10px 24px rgba(0, 0, 0, .2); transform: translateY(-160%); opacity: 0; transition: transform 150ms ease, opacity 150ms ease; }
.ghcn-skip-link:where([data-variant="pill"]) { border-radius: 9999px; }
.ghcn-skip-link:focus,
.ghcn-skip-link:focus-visible { transform: translateY(0); opacity: 1; outline: 2px solid var(--ring, var(--foreground)); outline-offset: 2px; }
.ghcn-skip-link[data-always-visible="true"] { position: relative; top: auto; left: auto; z-index: auto; transform: none; opacity: 1; }
@media (prefers-reduced-motion: reduce) { .ghcn-skip-link { transition: none; } }`,
  slots: {
    class: ['ghcn-skip-link']
  },
  parameters: {
    variant: { description: 'Shape: default or pill.', options: ['default', 'pill'], default: 'default' },
    href: { description: 'Target landmark anchor id.', default: '#main-content' },
    label: { description: 'Link text.', default: 'Skip to main content' },
    alwaysVisible: { description: 'Keep visible inline (useful for style previews).' }
  },
  notes: 'Zero-JS WCAG 2.1 Level A bypass block link for default.hbs.'
});

// 8. mobile-dock
const mobileDock = utilComponent({
  name: 'mobile-dock',
  type: 'components:layout',
  description: 'Thumb-friendly mobile bottom navigation bar with Home, Ghost Search, Member Portal, and Top actions.',
  markup: `<nav class="ghcn-mobile-dock" data-variant="${choice('variant', ['default', 'floating', 'minimal'])}" data-always-visible="{{#if alwaysVisible}}true{{else}}false{{/if}}" aria-label="{{#if ariaLabel}}{{ariaLabel}}{{else}}Mobile navigation{{/if}}">
  <a class="ghcn-mobile-dock__item" href="{{@site.url}}">
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 10 3.5l7 6V16.5a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1V9.5Z"/></svg>
    <span>{{#if homeLabel}}{{homeLabel}}{{else}}Home{{/if}}</span>
  </a>
  <button type="button" class="ghcn-mobile-dock__item" data-ghost-search>
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="m13.5 13.5 3.5 3.5"/></svg>
    <span>{{#if searchLabel}}{{searchLabel}}{{else}}Search{{/if}}</span>
  </button>
  {{#if @site.members_enabled}}
    {{#if @member}}
    <a class="ghcn-mobile-dock__item" href="#/portal/account" data-portal="account">
      <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="7" r="3.25"/><path d="M4 16.5a6 6 0 0 1 12 0"/></svg>
      <span>Account</span>
    </a>
    {{else}}
    <a class="ghcn-mobile-dock__item ghcn-mobile-dock__item--accent" href="#/portal/signup" data-portal="signup">
      <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="m3.5 6 6.5 4.75L16.5 6"/></svg>
      <span>{{#if subscribeLabel}}{{subscribeLabel}}{{else}}Subscribe{{/if}}</span>
    </a>
    {{/if}}
  {{/if}}
  <a class="ghcn-mobile-dock__item" href="#top">
    <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15.5V4.5M5.5 9 10 4.5 14.5 9"/></svg>
    <span>{{#if topLabel}}{{topLabel}}{{else}}Top{{/if}}</span>
  </a>
</nav>`,
  css: `.ghcn-mobile-dock { box-sizing: border-box; position: fixed; left: 0; right: 0; bottom: 0; z-index: 45; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; align-items: center; gap: 4px; padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px)); border-top: 1px solid var(--border); background: color-mix(in srgb, var(--background) 92%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); font-family: inherit; }
.ghcn-mobile-dock *, .ghcn-mobile-dock *::before, .ghcn-mobile-dock *::after { box-sizing: border-box; }
@media (min-width: 768px) { .ghcn-mobile-dock:not([data-always-visible="true"]) { display: none; } }
.ghcn-mobile-dock[data-always-visible="true"] { position: relative; left: auto; right: auto; bottom: auto; z-index: auto; width: min(100%, 420px); margin-inline: auto; }
.ghcn-mobile-dock:where([data-variant="floating"]) { left: 12px; right: 12px; bottom: 12px; max-width: 420px; margin-inline: auto; border: 1px solid var(--border); border-radius: 9999px; padding: 6px 10px; box-shadow: 0 12px 30px rgba(0, 0, 0, .14); }
.ghcn-mobile-dock:where([data-variant="floating"][data-always-visible="true"]) { left: auto; right: auto; bottom: auto; }
.ghcn-mobile-dock:where([data-variant="minimal"]) { background: var(--background); backdrop-filter: none; -webkit-backdrop-filter: none; }
.ghcn-mobile-dock__item { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-height: 46px; padding: 4px 6px; border: 0; border-radius: ${token('control-radius')}; background: transparent; color: var(--muted-foreground); font: inherit; font-size: 11px; font-weight: 600; line-height: 1; text-decoration: none; cursor: pointer; transition: color 150ms ease, background-color 150ms ease; }
.ghcn-mobile-dock:where([data-variant="floating"]) .ghcn-mobile-dock__item { border-radius: 9999px; }
.ghcn-mobile-dock__item:hover { color: var(--foreground); background: var(--secondary); }
.ghcn-mobile-dock__item--accent { color: var(--primary); }
${focusWithin('.ghcn-mobile-dock')}`,
  slots: {
    class: ['ghcn-mobile-dock'],
    linkClass: ['ghcn-mobile-dock__item']
  },
  parameters: {
    variant: { description: 'Dock style: default (edge-to-edge), floating (pill), or minimal.', options: ['default', 'floating', 'minimal'], default: 'default' },
    ariaLabel: { description: 'Accessible nav label.', default: 'Mobile navigation' },
    homeLabel: { description: 'Home item label.', default: 'Home' },
    searchLabel: { description: 'Search item label.', default: 'Search' },
    subscribeLabel: { description: 'Subscribe item label for visitors.', default: 'Subscribe' },
    topLabel: { description: 'Top anchor label.', default: 'Top' },
    alwaysVisible: { description: 'Render inline at all viewport widths (useful for previews).' }
  },
  notes: 'Uses Ghost native @site.url, data-ghost-search, and data-portal actions.'
});

module.exports = [toggleSwitch, radioGroup, tooltip, timeline, skeleton, errorCard, skipLink, mobileDock];
