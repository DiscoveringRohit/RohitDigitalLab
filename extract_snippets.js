const fs = require('fs');

const demoHtml = fs.readFileSync('f:/potflio/demo/index.html', 'utf8');

let styleMatch = demoHtml.match(/<style>([\s\S]*?)<\/style>/);
let css = styleMatch ? styleMatch[1] : '';

let bodyMatch = demoHtml.match(/<body>([\s\S]*?)<script>/);
let html = bodyMatch ? bodyMatch[1] : '';

let scriptMatch = demoHtml.match(/<script>([\s\S]*?)<\/script>/);
let js = scriptMatch ? scriptMatch[1] : '';

let bodyBgMatch = css.match(/body\s*\{[\s\S]*?background:\s*(linear-gradient[^;]+);/);

css = css.replace(/html,\s*body\s*\{[\s\S]*?\}/g, '');
css = css.replace(/body\s*\{[\s\S]*?\}/g, '');
css = css.replace(/\*\s*\{[\s\S]*?\}/g, '');
css = css.replace(/:root\s*\{/g, '#cohort {');

const classes = [
  'bg-container', 'gradient-base', 'motion-streaks', 'streak',
  'mountains', 'particles', 'particle', 'content', 'badge',
  'badge-dot', 'badge-text', 'typography-section', 'subtitle',
  'headline', 'cards-container', 'media-card', 'card-image',
  'card-svg', 'description'
];

classes.forEach(cls => {
    let re = new RegExp('\\b' + cls + '\\b', 'g');
    css = css.replace(re, 'cohort-' + cls);
    html = html.replace(re, 'cohort-' + cls);
    js = js.replace(re, 'cohort-' + cls);
});

css = css.replace(/\.cohort-bg-container\s*\{\s*position:\s*fixed;/g, '.cohort-bg-container {\n            position: absolute;');

if (bodyBgMatch) {
    let bg = bodyBgMatch[1];
    css += `\n#cohort { background: ${bg}; position: relative; overflow: hidden; }\n`;
}

css += `\n#cohort .cohort-content { min-height: 100vh; position: relative; z-index: 10; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 80px 40px; }\n`;

let newSection = `
    <!-- ═══════════ COHORT ═══════════ -->
    <section id="cohort" class="cohort section" style="padding: 0;">
${html}
    </section>
`;

fs.writeFileSync('f:/potflio/snippet_html.txt', newSection);
fs.writeFileSync('f:/potflio/snippet_css.txt', css);
fs.writeFileSync('f:/potflio/snippet_js.txt', js);
