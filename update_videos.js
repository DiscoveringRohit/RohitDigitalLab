const fs = require('fs');

let html = fs.readFileSync('f:/potflio/index.html', 'utf8');

const videoCardContent = (num) => `
          <a href="#" class="cohort-media-card cohort-video-card">
            <div class="cohort-card-image">
              <video playsinline autoplay loop muted class="cohort-card-video">
                <!-- Using a generic sample video -->
                <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
              </video>
            </div>
            <div class="cohort-card-overlay">
              <span class="cohort-video-text">Card ${num}: Video Title</span>
            </div>
          </a>`;

const newCardsHTML = `
        <div class="cohort-cards-scroller reveal">
          <div class="cohort-cards-container">
            ${[1,2,3,4,1,2,3,4].map(videoCardContent).join('')}
          </div>
        </div>`;

// Replace from <div class="cohort-cards-container reveal"> to the <p class="cohort-description reveal">
html = html.replace(/<div class="cohort-cards-container reveal">[\s\S]*?<\/div>\s*<p class="cohort-description reveal">/, newCardsHTML + `\n        <p class="cohort-description reveal">`);

fs.writeFileSync('f:/potflio/index.html', html);
console.log('HTML updated');
