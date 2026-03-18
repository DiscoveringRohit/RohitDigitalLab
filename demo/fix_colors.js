const fs = require('fs');
let c = fs.readFileSync('index.html', 'utf8');
c = c.replace(/#c0ff00/gi, '#d4ff2b')
     .replace(/#d4ff33/gi, '#a8e600')
     .replace(/#0a0e27/gi, '#0c0c0c')
     .replace(/#050508/gi, '#050505')
     .replace(/rgba\(255, 255, 255, 0\.08\)/gi, 'rgba(20, 20, 25, 0.6)')
     .replace(/rgba\(192, 255, 0, 0\.15\)/gi, 'rgba(255, 255, 255, 0.1)')
     .replace(/#b8c5d6/gi, '#8a8a8a')
     .replace(/#1e3c72/gi, '#181818')
     .replace(/rgba\(192, 255, 0,/gi, 'rgba(212, 255, 43,')
     .replace(/rgba\(30, 60, 114,/gi, 'rgba(24, 24, 24,')
     .replace(/%231e3c72/gi, '%23181818')
     .replace(/%23c0ff00/gi, '%23d4ff2b');
fs.writeFileSync('index.html', c, 'utf8');
