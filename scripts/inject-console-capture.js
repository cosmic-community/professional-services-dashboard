const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '..', '.next', 'static');

function injectScript(dir) {
  if (!fs.existsSync(dir)) return;
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      injectScript(filePath);
    } else if (file.endsWith('.html')) {
      let content = fs.readFileSync(filePath, 'utf8');
      
      if (!content.includes('dashboard-console-capture.js')) {
        content = content.replace(
          '</head>',
          '<script src="/dashboard-console-capture.js"></script></head>'
        );
        fs.writeFileSync(filePath, content);
      }
    }
  });
}

injectScript(outputDir);
console.log('Console capture script injected successfully');