const fs = require('fs');

// 1. Process style.css
let styleContent = fs.readFileSync('f:/potflio/style.css', 'utf8');

// Replace monotone colors
const colorSearch = `:root {
  /* Dynamic Backgrounds */
  --bg-primary: #0c0c0c;
  --bg-secondary: #0a0a0a;
  --bg-elevated: #1a1a1a;
  --bg-card: rgba(22, 22, 22, 0.7);
  
  /* Accents */
  --accent-neon: #a19bff;      /* Soft neon purple/blue */
  --accent-glow: rgba(161, 155, 255, 0.15); /* Match accent-neon with opacity */
  
  /* Gradients */
  --grad-primary: linear-gradient(135deg, #a19bff 0%, #bca5ff 100%);
  --grad-text: linear-gradient(135deg, #ffffff 0%, #bca5ff 100%);
  --grad-card: linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
  
  /* Borders */
  --border: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(255, 255, 255, 0.15);
  
  /* Text */
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --text-muted: #666666;`;

const colorReplace = `:root {
  /* Monotone Palette */
  --bg-primary: #0c0c0c;
  --bg-secondary: #111111;
  --bg-elevated: #181818;
  --bg-card: #141414;
  --border: rgba(255, 255, 255, .06);
  --border-hover: rgba(255, 255, 255, .12);

  --text-primary: #f0f0f0;
  --text-secondary: #8a8a8a;
  --text-muted: #555555;

  /* Accent — subtle warm white instead of neon */
  --accent: #ffffff;
  --accent-dim: rgba(255, 255, 255, .08);
  --accent-glow: rgba(255, 255, 255, .04);
  
  /* Lime gradients */
  --grad-primary: linear-gradient(135deg, #d4ff2b, #a8e600);
  --grad-text: linear-gradient(135deg, #d4ff2b, #a8e600);
  --grad-card: linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
  
  /* Other unchanged roots */`;

styleContent = styleContent.replace(colorSearch, colorReplace);

// Update some other glow variables missing from the initial replace
styleContent = styleContent.replace(/--accent-neon:\s*#\w+;/g, '--accent-neon: #d4ff2b;');
styleContent = styleContent.replace(/linear-gradient\(90deg,\s*#00f0ff,\s*#ff0055,\s*#00f0ff\)/g, 'linear-gradient(90deg, #d4ff2b, #a8e600, #d4ff2b)');
styleContent = styleContent.replace(/var\(--accent-neon\)/g, '#d4ff2b');

// Read the new CSS block from demo.js rewrite layout
const timelineStyles = `
/* ═══════════════════════════════════════════════════════
   TIMELINE PROJECTS SECTION (OVERRIDE)
   ═══════════════════════════════════════════════════════ */
        .timeline-section {
            padding: 80px 20px 150px;
            overflow: hidden;
            position: relative;
        }
        
        .timeline-container {
            position: relative;
            max-width: 1400px;
            margin: 0 auto;
            padding: 40px 0;
            display: flex;
            flex-direction: column;
        }

        .timeline-center-line {
            position: absolute;
            left: 50%;
            top: 20px;
            bottom: 20px;
            width: 4px;
            background: var(--border);
            transform: translateX(-50%);
            z-index: 0;
            border-radius: 2px;
        }

        .timeline-item {
            position: relative;
            display: flex;
            align-items: center;
            width: 100%;
            z-index: 1;
            opacity: 0;
            animation: fadeInScale 0.8s ease-out forwards;
        }

        .timeline-item.left {
            justify-content: flex-end;
            padding-right: 50%;
        }

        .timeline-item.right {
            justify-content: flex-start;
            padding-left: 50%;
        }

        .timeline-pill {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 110px;
            height: 65px;
            border-radius: 32.5px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1px;
            color: #0c0c0c;
            text-align: center;
            padding: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
            transition: all 0.4s ease;
            line-height: 1.2;
            z-index: 10;
            cursor: pointer;
            background: linear-gradient(135deg, #d4ff2b, #a8e600);
        }
        
        .timeline-pill:hover {
            transform: translate(-50%, -50%) scale(1.1);
            box-shadow: 0 8px 30px rgba(212, 255, 43, 0.2);
        }

        .content-wrapper {
            position: relative;
            z-index: 2;
        }

        .timeline-item.left .content-wrapper { display: flex; justify-content: flex-end; }
        .timeline-item.right .content-wrapper { display: flex; justify-content: flex-start; }

        .curve-connector {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            height: 100px;
            z-index: 1;
            opacity: 0.6;
            pointer-events: none;
            color: var(--text-muted);
        }
        
        .curve-connector path {
            vector-effect: non-scaling-stroke;
            stroke-dasharray: 8, 8;
            animation: dashMove 3s linear infinite reverse;
        }
        
        @keyframes dashMove {
            to { stroke-dashoffset: 48; }
        }

        .timeline-item.left .curve-connector { right: 50%; }
        .timeline-item.right .curve-connector { left: 50%; }

        .item-1 { margin-bottom: 20px; margin-top: 40px; }
        .item-1 .curve-connector { width: 140px; }
        .item-1 .content-wrapper { padding-right: 140px; }

        .item-2 { margin-bottom: 60px; }
        .item-2 .curve-connector { width: 220px; }
        .item-2 .content-wrapper { padding-left: 220px; }

        .item-3 { margin-bottom: 30px; }
        .item-3 .curve-connector { width: 100px; }
        .item-3 .content-wrapper { padding-right: 100px; }

        .item-4 { margin-bottom: 80px; }
        .item-4 .curve-connector { width: 180px; }
        .item-4 .content-wrapper { padding-left: 180px; }

        .item-5 { margin-bottom: 40px; }
        .item-5 .curve-connector { width: 150px; }
        .item-5 .content-wrapper { padding-right: 150px; }

        .item-6 { margin-bottom: 100px; }
        .item-6 .curve-connector { width: 120px; }
        .item-6 .content-wrapper { padding-left: 120px; }

        .project-item {
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .cloud-frame {
            position: relative;
            width: 200px;
            height: 180px;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            justify-content: center;
            filter: drop-shadow(0 12px 35px rgba(0, 0, 0, 0.4));
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .project-item.visible .cloud-frame {
            filter: drop-shadow(0 18px 45px rgba(212, 255, 43, 0.15));
            transform: translateY(-8px);
        }

        .cloud-frame:hover {
            filter: drop-shadow(0 20px 50px rgba(212, 255, 43, 0.25));
            transform: translateY(-12px);
        }

        .cloud-shape {
            position: absolute;
            width: 100%;
            height: 100%;
            background: var(--bg-card);
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            border: 2.5px solid var(--border);
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }

        .cloud-content {
            width: 92%;
            height: 92%;
            background: var(--bg-elevated);
            border-radius: 48% 48% 48% 48% / 58% 58% 38% 38%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 60px;
            transition: all 0.3s ease;
        }

        .cloud-frame:hover .cloud-content {
            transform: scale(1.1);
            font-size: 65px;
        }

        .project-info {
            text-align: center;
            max-width: 280px;
            width: 100%;
        }

        .project-number {
            font-size: 12px;
            font-weight: 700;
            color: #d4ff2b;
            letter-spacing: 2px;
            margin-bottom: 8px;
        }

        .project-title {
            font-size: 18px;
            font-weight: 700;
            letter-spacing: -0.3px;
            margin-bottom: 10px;
            color: var(--text-primary);
            line-height: 1.4;
        }

        .project-description {
            font-size: 13px;
            color: var(--text-secondary);
            line-height: 1.7;
            margin-bottom: 14px;
        }

        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            justify-content: center;
            margin-bottom: 16px;
        }

        .tech-tag {
            display: inline-block;
            background: var(--bg-elevated);
            color: #d4ff2b;
            padding: 6px 13px;
            border-radius: 16px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.4px;
            border: 1px solid var(--border);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .tech-tag:hover {
            background: #d4ff2b;
            color: #0c0c0c;
            border-color: #d4ff2b;
            transform: translateY(-2px);
        }

        .github-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: var(--text-primary);
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.5px;
            padding: 10px 18px;
            border: 1.5px solid var(--border);
            border-radius: 6px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            background: var(--bg-card);
            position: relative;
            overflow: hidden;
            z-index: 1;
        }

        .github-link::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: #d4ff2b;
            z-index: -1;
            transition: left 0.3s ease;
        }

        .github-link:hover {
            color: #0c0c0c;
            gap: 8px;
            border-color: #d4ff2b;
        }

        .github-link:hover::before {
            left: 0;
        }

        .timeline-end {
            display: flex;
            justify-content: center;
            margin-top: 50px;
            position: relative;
            z-index: 5;
        }

        .btn-more {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            background: linear-gradient(135deg, #d4ff2b, #a8e600);
            color: #0c0c0c;
            padding: 16px 36px;
            border-radius: 40px;
            font-size: 16px;
            font-weight: 700;
            text-decoration: none;
            letter-spacing: 0.5px;
            box-shadow: 0 10px 30px rgba(212, 255, 43, 0.15);
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            position: relative;
            border: 2px solid transparent;
            overflow: hidden;
        }

        .btn-more:hover {
            transform: translateY(-5px) scale(1.03);
            box-shadow: 0 15px 40px rgba(212, 255, 43, 0.3);
            border-color: rgba(255,255,255,0.5);
        }

        .btn-more span, .btn-more svg {
            z-index: 1;
            position: relative;
        }

        @keyframes fadeInScale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        
        .project-item.visible {
            opacity: 1;
            animation: none;
        }
        .project-item.visible .cloud-frame {
            animation: pulseScale 0.6s ease-out;
        }
        @keyframes pulseScale {
            0% { transform: scale(0.95); opacity: 0; }
            50% { transform: scale(1.02); }
            100% { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 1024px) {
            .timeline-item.left, .timeline-item.right { padding: 0; justify-content: center; }
            .content-wrapper { padding: 0 !important; margin-top: 50px; display: flex; justify-content: center !important; }
            .timeline-pill { top: 0; transform: translate(-50%, -50%); }
            .curve-connector, .timeline-center-line { display: none; }
            .item-1, .item-2, .item-3, .item-4, .item-5, .item-6 { margin-bottom: 80px; margin-top: 40px; }
        }
`;

if(!styleContent.includes('.timeline-section')) {
    styleContent += timelineStyles;
}
fs.writeFileSync('f:/potflio/style.css', styleContent);

// 2. Process index.html
let indexContent = fs.readFileSync('f:/potflio/index.html', 'utf8');

const regexProjects = /(<section id="projects" class="projects section">)[\s\S]*?(<\/section>)/;

const newTimelineHTML = `<section id="projects" class="timeline-section section">
      <div class="bg-watermark" aria-hidden="true">WORK</div>
      <div class="container">
        <div class="section-label reveal">Selected Work</div>
        <h2 class="section-heading reveal">Featured <span class="text-highlight">Projects</span></h2>

        <div class="timeline-container">
            <div class="timeline-center-line"></div>

            <!-- Project 1 (Left) -->
            <div class="timeline-item left item-1 project-item-anim">
                <div class="content-wrapper">
                    <div class="project-item">
                        <div class="cloud-frame">
                            <div class="cloud-shape">
                                <div class="cloud-content">🛡️</div>
                            </div>
                        </div>
                        <div class="project-info">
                            <div class="project-number">01</div>
                            <h3 class="project-title">Raksha — Women Safety App</h3>
                            <p class="project-description">Women safety web application with SOS alerts, voice trigger detection, emergency contacts and safe route navigation.</p>
                            <div class="tech-tags">
                                <span class="tech-tag">HTML</span>
                                <span class="tech-tag">Django</span>
                                <span class="tech-tag">Python</span>
                            </div>
                            <a href="https://github.com/DiscoveringRohit/Raksha" target="_blank" class="github-link">GitHub →</a>
                        </div>
                    </div>
                </div>
                <svg class="curve-connector" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 25 C 25 -10, 75 60, 100 25" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>
                </svg>
                <div class="timeline-pill pill-1">01<br>RAKSHA</div>
            </div>

            <!-- Project 2 (Right) -->
            <div class="timeline-item right item-2 project-item-anim">
                <div class="timeline-pill pill-2">02<br>APNI DUKAN</div>
                <svg class="curve-connector" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 25 C 25 -10, 75 60, 100 25" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>
                </svg>
                <div class="content-wrapper">
                    <div class="project-item">
                        <div class="cloud-frame">
                            <div class="cloud-shape">
                                <div class="cloud-content">💼</div>
                            </div>
                        </div>
                        <div class="project-info">
                            <div class="project-number">02</div>
                            <h3 class="project-title">Apni Dukan</h3>
                            <p class="project-description">Full-stack ecommerce platform with cart system, authentication and payment integration.</p>
                            <div class="tech-tags">
                                <span class="tech-tag">Node</span>
                                <span class="tech-tag">MongoDB</span>
                                <span class="tech-tag">Express</span>
                            </div>
                            <a href="https://github.com/DiscoveringRohit/apni-dukan" target="_blank" class="github-link">GitHub →</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Project 3 (Left) -->
            <div class="timeline-item left item-3 project-item-anim">
                <div class="content-wrapper">
                    <div class="project-item">
                        <div class="cloud-frame">
                            <div class="cloud-shape">
                                <div class="cloud-content">📚</div>
                            </div>
                        </div>
                        <div class="project-info">
                            <div class="project-number">03</div>
                            <h3 class="project-title">DSA by GDG</h3>
                            <p class="project-description">Structured DSA repository covering arrays, trees, graphs, recursion and dynamic programming problems.</p>
                            <div class="tech-tags">
                                <span class="tech-tag">Python</span>
                                <span class="tech-tag">Algorithms</span>
                            </div>
                            <a href="https://github.com/DiscoveringRohit/DSA-by_gdg-" target="_blank" class="github-link">GitHub →</a>
                        </div>
                    </div>
                </div>
                <svg class="curve-connector" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 25 C 25 -10, 75 60, 100 25" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>
                </svg>
                <div class="timeline-pill pill-3">03<br>DSA</div>
            </div>

            <!-- Project 4 (Right) -->
            <div class="timeline-item right item-4 project-item-anim">
                <div class="timeline-pill pill-4">04<br>PORTFOLIO</div>
                <svg class="curve-connector" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 25 C 25 -10, 75 60, 100 25" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>
                </svg>
                <div class="content-wrapper">
                    <div class="project-item">
                        <div class="cloud-frame">
                            <div class="cloud-shape">
                                <div class="cloud-content">🎨</div>
                            </div>
                        </div>
                        <div class="project-info">
                            <div class="project-number">04</div>
                            <h3 class="project-title">Portfolio Website</h3>
                            <p class="project-description">Personal portfolio built with modern UI, smooth animations and clean layout.</p>
                            <div class="tech-tags">
                                <span class="tech-tag">HTML</span>
                                <span class="tech-tag">CSS</span>
                                <span class="tech-tag">JavaScript</span>
                            </div>
                            <a href="https://github.com/DiscoveringRohit/My-portfolio" target="_blank" class="github-link">GitHub →</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Project 5 (Left) -->
            <div class="timeline-item left item-5 project-item-anim">
                <div class="content-wrapper">
                    <div class="project-item">
                        <div class="cloud-frame">
                            <div class="cloud-shape">
                                <div class="cloud-content">🏛️</div>
                            </div>
                        </div>
                        <div class="project-info">
                            <div class="project-number">05</div>
                            <h3 class="project-title">OdishaExplorerHub</h3>
                            <p class="project-description">Hackathon project to explore Odisha tourism, heritage and culture interactively.</p>
                            <div class="tech-tags">
                                <span class="tech-tag">Hackathon</span>
                                <span class="tech-tag">JS</span>
                            </div>
                            <a href="https://github.com/DiscoveringRohit/OdishaExplorerHub" target="_blank" class="github-link">GitHub →</a>
                        </div>
                    </div>
                </div>
                <svg class="curve-connector" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 25 C 25 -10, 75 60, 100 25" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>
                </svg>
                <div class="timeline-pill pill-5">05<br>ODISHA</div>
            </div>

            <!-- Project 6 (Right) -->
            <div class="timeline-item right item-6 project-item-anim">
                <div class="timeline-pill pill-6">06<br>BMW</div>
                <svg class="curve-connector" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <path d="M 0 25 C 25 -10, 75 60, 100 25" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"></path>
                </svg>
                <div class="content-wrapper">
                    <div class="project-item">
                        <div class="cloud-frame">
                            <div class="cloud-shape">
                                <div class="cloud-content">🏎️</div>
                            </div>
                        </div>
                        <div class="project-info">
                            <div class="project-number">06</div>
                            <h3 class="project-title">BMW Landing Page</h3>
                            <p class="project-description">Automotive inspired landing page with responsive layout and smooth CSS animations.</p>
                            <div class="tech-tags">
                                <span class="tech-tag">Responsive</span>
                                <span class="tech-tag">CSS</span>
                            </div>
                            <a href="https://github.com/DiscoveringRohit/BMW" target="_blank" class="github-link">GitHub →</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="timeline-end">
            <a href="https://github.com/DiscoveringRohit" target="_blank" class="btn-more">
                <span>View My GitHub</span>
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
            </a>
        </div>
      </div>
    </section>`;

indexContent = indexContent.replace(regexProjects, newTimelineHTML);
fs.writeFileSync('f:/potflio/index.html', indexContent);


// 3. Process script.js
let scriptContent = fs.readFileSync('f:/potflio/script.js', 'utf8');
const observerCode = `
  /* ═══════════════════════════════════════════════════════
     TIMELINE OBSERVER
     ═══════════════════════════════════════════════════════ */
  const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('visible');
          }
      });
  }, { threshold: 0.25, rootMargin: '0px 0px -50px 0px' });

  $$('.project-item-anim .project-item').forEach(item => {
      timelineObserver.observe(item);
  });
`;

if (!scriptContent.includes('TIMELINE OBSERVER')) {
    scriptContent = scriptContent.replace('})();', observerCode + '\n})();');
    fs.writeFileSync('f:/potflio/script.js', scriptContent);
}

console.log('Migration completed successfully!');
