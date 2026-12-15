import Handlebars from 'handlebars';

// Synthetic data only. This is shared by static docs and the local playground,
// never used by production themes, never connected to Ghost/Stripe/email APIs.
// Text-free artwork survives the lead, thumbnail and article crops.
const editorialImage = (background: string, ink: string, motif: string) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><rect width="1200" height="675" fill="${background}"/><g fill="${ink}">${motif}</g></svg>`
);
export const demoImage = editorialImage('#ded4c3', '#38362f', '<path d="M315 475V220L560 120l205 100v255L560 575z"/><path d="M560 170v348l160-71V250z" fill="#b68f74"/><path d="M359 249l157-66v324l-157-55z" fill="#f4ece1"/><path d="M817 232v245l76-34V272z" fill="#9a8c74"/>');
const secondImage = editorialImage('#cbd1c5', '#374738', '<circle cx="600" cy="337" r="210"/><path d="M380 336h440v35H380z" fill="#f0ede1"/><circle cx="600" cy="337" r="116" fill="#aab4a1"/><path d="M573 121h54v431h-54z" fill="#677c65" opacity=".8"/>');
const thirdImage = editorialImage('#dbc7bb', '#6a483e', '<path d="M334 454l140-235 127 208 126-208 140 235z"/><path d="M312 485h576v40H312z" fill="#9c6956"/><circle cx="603" cy="166" r="44" fill="#f5e4cd"/>');
export const demoAuthor = { name: 'Alex Reader', url: '/author/alex/', bio: 'Writing about independent publishing, thoughtful design, and building a home for your readers.', location: 'Everywhere', count: { posts: 12 } };
const coAuthor = { name: 'Jordan Lee', url: '/author/jordan/', bio: 'Editorial design and typography for independent publications.', location: 'Remote', count: { posts: 7 } };
const tags = [
  { name: 'Publishing', slug: 'publishing', description: 'Stories about independent publishing.', url: '/tag/publishing/', visibility: 'public', count: { posts: 14 } },
  { name: 'Design', slug: 'design', description: 'The details that make it yours.', url: '/tag/design/', visibility: 'public', count: { posts: 9 } },
  { name: 'Membership', slug: 'membership', description: 'Building sustainable reader communities.', url: '/tag/membership/', visibility: 'public', count: { posts: 6 } },
  { name: 'Engineering', slug: 'engineering', description: 'Theme craft, CSS tokens, and performance.', url: '/tag/engineering/', visibility: 'public', count: { posts: 11 } }
];
export const demoPost = { title: 'A home for independent ideas', url: '/a-home-for-independent-ideas/', excerpt: 'Good stories deserve a place of their own. Build a publication around your ideas, your community, and your voice.', custom_excerpt: 'Good stories deserve a place of their own.', feature_image: demoImage, feature_image_alt: 'An abstract illustration of folded paper', primary_author: demoAuthor, authors: [demoAuthor, coAuthor], primary_tag: tags[0], tags, access: true, visibility: 'members', comments: true };
export const demoPosts = [
  demoPost,
  { ...demoPost, title: 'Make room for your readers', url: '/make-room-for-your-readers/', feature_image: secondImage, feature_image_alt: 'An abstract illustration of intersecting circles', excerpt: 'A thoughtful reading experience starts with space for the story and a clear path to what comes next.' },
  { ...demoPost, title: 'The details that make it yours', url: '/the-details-that-make-it-yours/', feature_image: thirdImage, feature_image_alt: 'An abstract illustration of two hills and the sun', excerpt: 'The small choices that make your publication feel unmistakably yours.' },
];
const tiers = [{ id: 'demo-free', type: 'free', name: 'Reader', description: 'Follow the publication.', benefits: ['New posts in your inbox'] }, { id: 'demo-paid', type: 'paid', name: 'Supporter', description: 'Support independent writing.', currency: 'USD', monthly_price: 500, yearly_price: 5000, benefits: ['Everything in Reader', 'Members-only stories'] }];
export const previewStates = ['visitor', 'free', 'paid', 'disabled', 'invite', 'restricted'];
export const previewDemoContext = { ...demoPost, posts: demoPosts, pagination: { page: 2, pages: 4, prev: 1, next: 3 } };
export const demoParameters: Record<string, Record<string, string>> = {
  button: { text: 'Read the story' },
  card: { heading: 'Make yourself at home', description: 'A small card, ready for your content.', body: 'Build something for your readers.', footer: 'Your publication. Your style.' },
  badge: { text: 'Featured' },
  input: { label: 'Email address', type: 'email', name: 'email', placeholder: 'you@example.com', hint: 'We will keep your email private.', hintId: 'demo-email-hint' },
  alert: { heading: 'You are all set', description: 'Your theme is ready to customize.' },
  'post-grid': { heading: 'Latest stories' }, 'author-list': { heading: 'Meet the authors' }, 'tag-grid': { heading: 'Explore topics' },
  'archive-header': { heading: 'Publishing', description: 'Ideas for a publication of your own.', eyebrow: 'Topic', archiveImage: demoImage, imageAlt: 'Demo archive image' },
  avatar: { name: 'Alex Reader' },
  accordion: { heading: 'How does membership work?', body: 'Choose a free or paid tier in Ghost Portal to unlock member-only essays and newsletters.' },
  'theme-toggle': { ariaLabel: 'Color theme' },
  'announcement-bar': { text: 'Issue 14 is live — read our spring editorial report.', linkText: 'Read issue', href: '/archive/' },
  'reading-progress': { initialValue: '42' },
  'share-buttons': { heading: 'Share' },
  breadcrumbs: { homeLabel: 'Home' },
  'visibility-badge': { membersLabel: 'Members only' },
  callout: { heading: 'Editorial note', body: 'Ghost partials inherit your active accent color, border radius, and color scheme automatically.' },
  tabs: { tab1Label: 'Overview', tab1Body: 'Add Ghost-native Handlebars partials straight to your theme with zero runtime lock-in.', tab2Label: 'Styling', tab2Body: 'Override tokens in ghostcn.css or pass call-site classes via class and slot parameters.', tab3Label: 'Members', tab3Body: 'Native Portal links and data-members-form states work out of the box.' },
  dialog: { triggerText: 'Open dialog', heading: 'Stay in the loop', description: 'Get weekly essays and theme updates.', body: 'Press Escape or click outside to close. Powered by the native HTML <dialog> element.', actionText: 'Subscribe', dataPortal: 'signup' },
  dropdown: { label: 'More actions', item1Label: 'Latest issues', item1Href: '/archive/', item2Label: 'About the journal', item2Href: '/about/', item3Label: 'Manage membership', item3Href: '#/portal/account' },
  separator: { label: 'Continue reading' },
  'empty-state': { heading: 'No stories here yet', description: 'New essays will appear here as soon as they are published.', actionText: 'Browse all stories', actionHref: '/archive/' },
  textarea: { label: 'Your message', name: 'message', placeholder: 'Share feedback or pitch a story...', hint: 'We read every note from subscribers.', hintId: 'demo-message-hint' },
  select: { label: 'Topic', name: 'topic', placeholder: 'Choose a topic', option1: 'Editorial & essays', option2: 'Design systems', option3: 'Membership strategy', hint: 'Filter stories by section.', hintId: 'demo-topic-hint' },
  checkbox: { label: 'Send weekly editorial digest', description: 'One curated summary every Sunday morning. Unsubscribe anytime.', name: 'digest' },
  hero: { eyebrow: 'Independent Publishing', heading: 'Stories worth reading slowly', description: 'Essays on design, craft, and building a lasting publication around your readers.', primaryText: 'Subscribe free', primaryPortal: 'signup', secondaryText: 'Browse archive', secondaryHref: '/archive/', coverImage: demoImage, imageAlt: 'Featured publication illustration' },
  'post-list': { heading: 'Recent dispatches' },
  'author-stack': {},
  'code-copy': {},
  'image-lightbox': {},
  'back-to-top': { label: 'Back to top', alwaysVisible: 'true' },
  'reading-meta': {},
  'subscribe-bar': { placeholder: 'you@example.com', buttonText: 'Subscribe' },
  'search-trigger': { label: 'Search posts...', shortcut: '⌘K' },
  'tier-comparison': { heading: 'Compare membership plans', description: 'Choose the level of access that fits how you read.' },
  'social-links': { github: 'https://github.com/ghostcn', bluesky: 'https://bsky.app/profile/ghostcn.dev', email: 'hello@example.com' },
  'tag-bar': { allLabel: 'All stories', showCounts: 'true' },
  'series-nav': { usePrimaryTag: "true", eyebrow: 'Series', heading: 'Building an Independent Publication' },
  'magazine-grid': { heading: 'Top stories', actionText: 'View archive', actionHref: '/archive/' },
  'comments-section': { heading: 'Discussion', description: 'Share your perspective with fellow subscribers.' },
  'reader-controls': { ariaLabel: 'Reading display preferences' },
  'pull-quote': { quote: 'Independent publishing works best when the design gets out of the way and lets ideas breathe.', attribution: 'Alex Reader', role: 'Editor, Ghostcn Journal' },
  'account-card': { heading: 'Sign in to your account', description: 'Manage your newsletter preferences, billing plan, and member-only access.' },
  'sticky-subscribe': { heading: 'Enjoying this story?', description: 'Get new essays delivered straight to your inbox.', alwaysVisible: 'true' },
  'faq-section': { "q1":"How does paid membership work?","a1":"Choose a monthly or annual tier in Ghost Portal for instant access to member-only stories, full archives, and community discussions.","q2":"Where can I change my plan?","a2":"Visit your account to see the available options.", eyebrow: 'Membership FAQ', heading: 'Frequently asked questions', description: 'Everything you need to know about free and paid subscriptions.' },
  'stat-strip': { stat1Value: '14,200+', stat1Label: 'Active readers', stat2Value: '180+', stat2Label: 'Published issues', stat3Value: '54%', stat3Label: 'Average open rate' },
  switch: { label: 'Weekly editorial digest', description: 'Receive one curated roundup every Sunday morning.', checked: 'true' },
  'radio-group': { "name":"cadence", legend: 'Email cadence', option1: 'Every new post', option1Desc: 'Delivered immediately when published.', option2: 'Weekly Sunday digest', option2Desc: 'A calm single summary once a week.', option3: 'Monthly highlights', option3Desc: 'Only our flagship long-form essays.' },
  tooltip: { label: 'Hover or focus me', content: 'Focus or tap for details. Press Escape to dismiss.' },
  timeline: { "item1Date":"Nov 2026","item1Title":"Launched Ghostcn 1.6","item1Body":"Expanded the native Handlebars library with editorial, membership, and layout blocks.","item2Date":"Aug 2026","item2Title":"Reached 10,000 readers","item2Body":"Introduced paid supporter tiers and member-only weekly dispatches.",},
  skeleton: { variant: 'card' },
  'error-card': { statusCode: '404', heading: 'Page not found', description: 'The page you are looking for may have been moved, renamed, or unpublished.' },
  'skip-link': { label: 'Skip to main content', alwaysVisible: 'true' },
  'mobile-dock': { alwaysVisible: 'true' },
  'load-more': { label: 'Load more stories' },
  'category-section': { tag: 'design', heading: 'Design & Typography', description: 'Systems, visual rhythm, and interfaces built to age gracefully.' },
  'post-carousel': { heading: 'Curated stories' },
  recommendations: { eyebrow: 'Network', heading: 'Recommended reading', description: 'Independent publications we read and recommend every week.' },
  'issue-archive': { heading: 'Issue archive', description: 'Every published dispatch in reverse chronological order.' },
  'feature-grid': { "item1Title":"Full archive access","item1Body":"Read every long-form essay, deep dive, and research report ever published, ad-free.","item2Title":"Weekly inbox dispatch","item2Body":"A calm, curated edition delivered every Thursday morning—formatted for effortless reading.","item3Title":"Subscriber discussions","item3Body":"Join thoughtful comment threads, Q&As, and reader roundtables directly on every post.", eyebrow: 'Membership', heading: 'What members unlock', description: 'Reader-supported publishing built for calm, focused reading.' },
  'testimonial-grid': { "item1Quote":"The single newsletter I actually look forward to opening every Thursday morning. Sharp reporting, zero filler.","item1Initial":"M","item1Name":"Maya Lin","item1Role":"Design Director","item2Quote":"Worth the annual membership for the archive alone. Every essay ages like a print monograph.","item2Initial":"D","item2Name":"Daniel Okafor","item2Role":"Founder & Architect","item3Quote":"Calm, ad-free, deeply researched—this is what independent publishing on the open web should feel like.","item3Initial":"S","item3Name":"Sofia Berg","item3Role":"Annual Supporter", eyebrow: 'Readers', heading: 'Loved by thoughtful readers' },
  'banner-cta': { eyebrow: 'Supporter Tier', heading: 'Become a founding supporter', description: 'Back independent journalism and unlock the complete archive, member discussions, and seasonal editions.', primaryText: 'Join membership', primaryPortal: 'signup', secondaryText: 'Learn more', secondaryHref: '/membership/' },
  'contact-form': { "action":"/demo-contact/", eyebrow: 'Contact', heading: 'Get in touch', description: 'Have a story tip, sponsorship inquiry, or membership question? Send a note below.' },
  'logo-cloud': { "logo1":"Monocle Studio","logo2":"Koto Press","logo3":"Nordic Craft","logo4":"Avenue Labs", heading: 'Read by teams and subscribers at' },
  drawer: { triggerText: 'Open drawer', heading: 'Publication menu', description: 'Quick links and member shortcuts.', actionText: 'Subscribe', dataPortal: 'signup' },
  'cookie-banner': { policyHref: '/privacy/', alwaysVisible: 'true' },
  'copy-field': { label: 'RSS feed URL', value: 'https://journal.example.com/rss/', hint: 'Paste into NetNewsWire, Feedly, or Readwise Reader.' },
  toast: { message: 'Link copied to clipboard.', variant: 'success', inline: 'true' },
  'koenig-cards': {}
};

const sampleKoenigContent = `<p>Every Ghost post is authored in Koenig. Styling these native cards with Ghostcn tokens keeps article embeds visually cohesive with your header, footer, and membership UI.</p>
<div class="kg-card kg-callout-card kg-callout-card-grey"><div class="kg-callout-emoji">✦</div><div class="kg-callout-text">Callout cards inherit your card surface, border radius, and muted foreground automatically in light and dark mode.</div></div>
<figure class="kg-card kg-bookmark-card"><a class="kg-bookmark-container" href="https://ghost.org"><div class="kg-bookmark-content"><div class="kg-bookmark-title">Independent Publishing on Ghost</div><div class="kg-bookmark-description">Build a publication around your ideas, your audience, and your own design system.</div><div class="kg-bookmark-metadata"><span class="kg-bookmark-author">Ghost</span><span class="kg-bookmark-publisher">ghost.org</span></div></div><div class="kg-bookmark-thumbnail"><img src="${demoImage}" alt="" /></div></a></figure>
<div class="kg-card kg-toggle-card" data-kg-toggle-state="open"><div class="kg-toggle-heading"><h4 class="kg-toggle-heading-text">How do Koenig cards adapt to dark mode?</h4><button type="button" class="kg-toggle-card-icon" aria-label="Expand toggle to read content"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button></div><div class="kg-toggle-content"><p>All surfaces, rules, and interactive accents bind directly to your active Ghostcn CSS variables.</p></div></div>
<blockquote class="kg-blockquote-alt">Good typography and calm card surfaces let long-form reporting breathe.</blockquote>
<div class="kg-card kg-button-card kg-align-left"><a href="#/portal/signup" class="kg-btn kg-btn-accent">Become a supporter</a></div>`;

export function renderPreviewTemplate(partials: Record<string, string>, template: string, options: { state?: string; context?: Record<string, unknown>; access?: boolean; locales?: Record<string, string> } = {}) {
  const state = options.state || 'visitor';
  const postContext = options.access === undefined ? demoPost : { ...demoPost, access: options.access };
  const hbs = Handlebars.create();
  hbs.registerPartial(partials);
  hbs.registerHelper('foreach', (items: any[], opts) => {
    const eligible = (items || []).filter(item => opts.hash.visibility !== 'public' || item.visibility !== 'internal');
    const start = Math.max(0, (Number(opts.hash.from) || 1) - 1);
    const count = Number(opts.hash.limit) || eligible.length;
    const visible = eligible.slice(start, start + count);
    if (!visible.length) return opts.inverse ? opts.inverse({}) : '';
    return visible.map((item, index) => opts.fn(item, { data: { ...opts.data, index, first: index === 0, last: index === visible.length - 1 } })).join('');
  });
  hbs.registerHelper('prev_post', opts => opts.fn({ ...demoPost, title: 'The previous story', url: '/previous-story/' }, { data: opts.data }));
  hbs.registerHelper('next_post', opts => opts.fn({ ...demoPost, title: 'The next story', url: '/next-story/' }, { data: opts.data }));
  hbs.registerHelper('get', function (this: {url?: string}, resource, opts) {
    const posts = String(opts.hash.filter || '').includes('id:-')
      ? demoPosts.filter(post => post.url !== (this.url || postContext.url))
      : demoPosts;
    const results = resource === 'tiers' ? { tiers } : resource === 'authors' ? { authors: [demoAuthor] }
      : resource === 'tags' ? { tags } : { posts, pagination: { total: posts.length } };
    return opts.fn(results, { data: opts.data });
  });
  hbs.registerHelper('match', function (this: unknown, value, expected, opts) { return value === expected ? opts.fn(this) : opts.inverse(this); });
  hbs.registerHelper('has', function (this: unknown, opts) { return String(opts.data?.index) === opts.hash.index ? opts.fn(this) : opts.inverse(this); });
  hbs.registerHelper('post', opts => opts.fn(postContext, { data: opts.data }));
  hbs.registerHelper('primary_author', function (this: typeof demoPost, opts) { return opts.fn(this.primary_author, { data: opts.data }); });
  hbs.registerHelper('img_url', value => value);
  hbs.registerHelper('url', function (this: { url?: string }, opts) {
    const pathUrl = this.url || '/a-home-for-independent-ideas/';
    return opts?.hash?.absolute ? `https://example.com${pathUrl}` : pathUrl;
  });
  hbs.registerHelper('encode', value => encodeURIComponent(String(value ?? '')));
  hbs.registerHelper('excerpt', function (this: { excerpt: string }) { return this.excerpt; });
  hbs.registerHelper('asset', value => `/theme-assets/${value}`);
  hbs.registerHelper('reading_time', () => '4 min read');
  hbs.registerHelper('comment_count', () => '4 comments');
  hbs.registerHelper('comments', () => new hbs.SafeString('<div class="ghcn-comments-preview" role="note">Ghost native comments render here on your live publication.</div>'));
  hbs.registerHelper('recommendations', () => new hbs.SafeString('<ul class="recommendations"><li class="recommendation"><a class="recommendation-url" href="https://example.com/koto"><span class="recommendation-favicon" aria-hidden="true"></span><h5 class="recommendation-title">Koto Weekly</h5><p class="recommendation-description">Minimalist notes on architecture, craft, and print design.</p></a></li><li class="recommendation"><a class="recommendation-url" href="https://example.com/dispatch"><span class="recommendation-favicon" aria-hidden="true"></span><h5 class="recommendation-title">The Independent Dispatch</h5><p class="recommendation-description">Deep dives into reader-supported media and editorial business models.</p></a></li></ul>'));
  hbs.registerHelper('date', opts => opts.hash.format === 'YYYY' ? '2026' : opts.hash.format === 'YYYY-MM-DD' ? '2026-10-01' : '1 Oct 2026');
  hbs.registerHelper('plural', (count, opts) => String(count === 0 ? opts.hash.empty : count === 1 ? opts.hash.singular : opts.hash.plural).replace('%', String(count)));
  hbs.registerHelper('social_url', () => 'https://example.com');
  hbs.registerHelper('page_url', page => `/page/${page}/`);
  hbs.registerHelper('navigation', () => new hbs.SafeString('<ul class="nav"><li class="nav-current"><a href="/">Home</a></li><li><a href="/about/">About</a></li><li><a href="/archive/">Archive</a></li></ul>'));
  hbs.registerHelper('search', () => new hbs.SafeString('<button type="button" class="ghcn-icon-button ghcn-button--ghost" aria-label="Search"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="m15 15 6 6" stroke="currentColor" stroke-width="2"/></svg></button>'));
  hbs.registerHelper('price', (amount, opts) => new Intl.NumberFormat('en', { style: 'currency', currency: opts.hash.currency }).format(amount / 100));
  hbs.registerHelper('t', (key: string, opts) => {
    const raw = (options.locales && Object.prototype.hasOwnProperty.call(options.locales, key)) ? options.locales[key] : String(key ?? '');
    const hash = opts?.hash || {};
    return raw.replace(/\{([a-zA-Z0-9_]+)\}/g, (m, name) => (hash[name] !== undefined ? String(hash[name]) : m));
  });
  hbs.registerHelper('content', function (this: { content?: unknown }) {
    if (typeof this?.content === 'string') return this.content;
    return new hbs.SafeString(sampleKoenigContent);
  });
  const site = { title: 'Ghostcn Journal', url: '/', description: 'Independent ideas, shared with your readers.', locale: 'en', twitter: '@ghostcn', facebook: 'ghostcn', comments_enabled: true, members_enabled: state !== 'disabled', paid_members_enabled: state !== 'disabled' && state !== 'free-only', members_invite_only: state === 'invite', allow_self_signup: !['disabled', 'invite', 'restricted'].includes(state) };
  const data = { site, member: ['free', 'paid'].includes(state) ? { name: 'Alex Reader', email: 'alex@example.com', paid: state === 'paid' } : undefined };
  const context = options.context || (options.access === undefined ? previewDemoContext : { ...previewDemoContext, access: options.access });
  return hbs.compile(template)(context, { data });
}

export function previewInvocation(partialName: string, parameters: Record<string, unknown>) {
  // Values are bound as data, never interpolated into executable Handlebars source.
  if (!/^[a-zA-Z0-9/_-]+$/.test(partialName)) throw new Error('Unsafe partial name.');
  const keys = Object.keys(parameters);
  if (keys.some(key => !/^[a-zA-Z][a-zA-Z0-9]*$/.test(key))) throw new Error('Unsafe preview parameter.');
  return `{{> "${partialName}" ${keys.map(key => `${key}=${key}`).join(' ')}}}`;
}

// Supply the host markup that article enhancements normally get from Ghost.
export function previewHost(name: string, html: string) {
  if (name === 'table-of-contents') html += '<article class="ghcn-article-content"><h2>Start with your story</h2><p>Demo article.</p><h3>Make room for readers</h3><p>A subsection.</p><h2>Keep it yours</h2><p>Your theme, your style.</p></article>';
  if (name === 'code-copy') html += '<article class="ghcn-article-content"><pre><code class="language-handlebars">&#123;&#123;&gt; &quot;components/callout&quot;\n  variant=&quot;tip&quot;\n  heading=&quot;Pro tip&quot;\n  body=&quot;Click Copy to grab this snippet.&quot;\n}}</code></pre></article>';
  if (name === 'image-lightbox') html += `<article class="ghcn-article-content"><figure class="kg-card kg-image-card"><img src="${demoImage}" alt="Folded paper editorial illustration" /><figcaption>Click the image to open the native lightbox viewer.</figcaption></figure></article>`;
  if (name === 'reader-controls') html += '<article class="ghcn-article-content"><p>Good stories deserve comfortable typography. Use the controls above to switch between compact, default, and large text sizes or toggle between Sans and Serif.</p></article>';
  if (name === 'reading-progress') html += '<article class="ghcn-article-content"><h2>Reading progress</h2>' + '<p>Scroll to see your place in this story.</p>'.repeat(35) + '</article>';
  if (name === 'load-more') html = '<div data-ghcn-feed><article>First story</article></div>' + html;
  if (name === 'skip-link') html += '<section id="main-content" tabindex="-1">Main content</section>';
  return html;
}
