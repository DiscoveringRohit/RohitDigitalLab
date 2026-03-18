const fs = require('fs');

const demoHtml = fs.readFileSync('f:/potflio/demo/index.html', 'utf8');

let styleMatch = demoHtml.match(/<style>([\s\S]*?)<\/style>/);
let css = styleMatch ? styleMatch[1] : '';

let bodyMatch = demoHtml.match(/<body>([\s\S]*?)<script>/);
let html = bodyMatch ? bodyMatch[1] : '';

let scriptMatch = demoHtml.match(/<script>([\s\S]*?)<\/script>/);
let js = scriptMatch ? scriptMatch[1] : '';

// Preserve body background
let bodyBgMatch = css.match(/body\s*\{[\s\S]*?background:\s*(linear-gradient[^;]+);/);

// Remove global tags
css = css.replace(/html,\s*body\s*\{[\s\S]*?\}/g, '');
css = css.replace(/body\s*\{[\s\S]*?\}/g, '');
css = css.replace(/\*\s*\{[\s\S]*?\}/g, '');
css = css.replace(/:root\s*\{/g, '#cohort {');

// Rename classes to prevent global conflicts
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

let mainHtml = fs.readFileSync('f:/potflio/index.html', 'utf8');
mainHtml = mainHtml.replace('<!-- ═══════════ JOIN ═══════════ -->', newSection + '\n    <!-- ═══════════ JOIN ═══════════ -->');
mainHtml = mainHtml.replace('<li><a href="#projects" class="nav-link" data-section="projects">Projects</a></li>', '<li><a href="#projects" class="nav-link" data-section="projects">Projects</a></li>\n          <li><a href="#cohort" class="nav-link" data-section="cohort">Cohort</a></li>');
fs.writeFileSync('f:/potflio/index.html', mainHtml);

let mainCss = fs.readFileSync('f:/potflio/style.css', 'utf8');
mainCss += `\n/* ═══════════════════════════════════════════════════════\n   COHORT SECTION\n   ═══════════════════════════════════════════════════════ */\n` + css;
fs.writeFileSync('f:/potflio/style.css', mainCss);

let mainJs = fs.readFileSync('f:/potflio/script.js', 'utf8');
mainJs = mainJs.replace(/}\)\(\);([\s]*)$/, `
  /* ═══════════════════════════════════════════════════
     11. COHORT SECTION
     ═══════════════════════════════════════════════════ */
${js}
})();
`);
fs.writeFileSync('f:/potflio/script.js', mainJs);

console.log('Integration completed successfully');
