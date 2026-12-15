import {test} from 'node:test';
import assert from 'node:assert/strict';
import {componentPartials, getComponent} from '../utils/registry';
import {previewInvocation, renderPreviewTemplate} from '../utils/preview-renderer';

async function render(name:string, params:Record<string,unknown>={}, state='visitor') {
  const parts = componentPartials((await getComponent(name))!);
  const partial = parts['components/' + name];
  return renderPreviewTemplate({...parts,component:partial},previewInvocation('component',Object.fromEntries(Object.entries(params).filter(([key])=>key!=='primary_tag'))),{state,context:params});
}

test('closed signup protects both Portal attributes and direct signup links',async()=>{
  for (const state of ['invite','disabled','restricted','paid','free']) {
    for (const name of ['hero','banner-cta']) {
      for (const params of [{primaryPortal:'signup'},{primaryHref:'#/portal/signup'}]) {
        const html = await render(name,{primaryText:'Join',...params},state);
        assert.doesNotMatch(html,/data-portal="signup"|#\/portal\/signup|data-members-form=/,name+' '+state);
      }
      assert.match(await render(name,{primaryText:'Read',primaryHref:'/stories/'},state),/href="\/stories\/"/);
    }
    for (const name of ['mobile-dock','newsletter-form','sticky-subscribe','subscribe-bar']) {
      assert.doesNotMatch(await render(name,{},state),/data-portal="signup"|#\/portal\/signup|data-members-form=/,name+' '+state);
    }
  }
});

test('unconfigured forms, notifications and promotional blocks stay quiet',async()=>{
  assert.doesNotMatch(await render('toast'),/Link copied|class="ghcn-toast"/);
  assert.doesNotMatch(await render('radio-group'),/type="radio"/);
  assert.doesNotMatch(await render('contact-form',{action:'#'}),/<form/);
  assert.match(await render('contact-form',{contactHref:'mailto:editor@example.org'}),/mailto:editor/);
  assert.doesNotMatch(await render('stat-strip'),/<dd/);
  assert.doesNotMatch(await render('testimonial-grid'),/<figure/);
  assert.doesNotMatch(await render('logo-cloud'),/<li\b/);
  assert.doesNotMatch(await render('series-nav',{primary_tag:{slug:'news'}}),/<nav/);
});

test('new display options preserve intended semantics',async()=>{
  assert.match(await render('error-card',{retryHref:'/original/'}),/href="\/original\/">Try again/);
  assert.match(await render('empty-state',{reason:'search'}),/No matching stories/);
  assert.match(await render('separator',{decorative:true}),/aria-hidden="true"/);
  assert.match(await render('account-card',{hideEmail:true},'paid'),/Manage plan/);
  assert.doesNotMatch(await render('account-card',{hideEmail:true},'paid'),/alex@example/);
  assert.match(await render('alert',{urgent:true,actionHref:'/retry',actionText:'Retry'}),/role="alert"[\s\S]*href="\/retry">Retry/);
});

