const fs = require('fs');
const glob = require('glob');
const files = glob.sync('src/app/**/*.tsx');
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  if (content.startsWith('"use client";\n')) {
     // I added this to 4 files, we should remove it from the ones with metadata
     if (content.includes('metadata') || content.includes('Metadata')) {
       content = content.replace('"use client";\n', '');
       changed = true;
     }
  }

  if (!content.includes('use client')) {
    const rx = /,\s*\{\s*ssr\s*:\s*false\s*\}/g;
    if (rx.test(content)) {
       content = content.replace(rx, '');
       changed = true;
    }
  }
  
  if (changed) {
    fs.writeFileSync(file, content);
    console.log('Cleaned', file);
  }
}
