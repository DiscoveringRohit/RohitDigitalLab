const fs = require('fs');

let html = fs.readFileSync('f:/potflio/index.html', 'utf8');

const videoCardContent = (num, title) => `
            <!-- Card ${num} -->
            <a href="#" class="cohort-media-card">
              <div class="cohort-card-image">
                <video playsinline autoplay loop muted class="cohort-card-video">
                  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
                </video>
              </div>
              <div class="cohort-card-overlay">
                <span class="cohort-video-text">Card ${num}: ${title}</span>
              </div>
            </a>`;

const cardsHTML = 
  videoCardContent(1, 'Cinematic Editing Workspace') +
  videoCardContent(2, 'Brain on Grid') +
  videoCardContent(3, 'Smartphone Product Shot') +
  videoCardContent(4, 'Silhouette with Glowing Brain');

const newCardsHTML = `
        <div class="cohort-cards-scroller reveal">
          <div class="cohort-cards-container">
            <div class="cohort-cards-group">
${cardsHTML}
            </div>
            <div class="cohort-cards-group" aria-hidden="true">
${cardsHTML}
            </div>
          </div>
        </div>`;

// Find everything from '<div class="cohort-cards-scroller' down to right before '<p class="cohort-description reveal">'
html = html.replace(/<div class="cohort-cards-scroller reveal">[\s\S]*?<\/div>\s*<\/div>\s*(?=<p class="cohort-description reveal">)/, newCardsHTML + '\n        ');

fs.writeFileSync('f:/potflio/index.html', html);
console.log('HTML updated');
