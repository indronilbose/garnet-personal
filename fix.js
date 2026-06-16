const fs = require('fs');
const glob = require('glob');
const files = glob.sync('src/app/**/*.tsx');
let fixedCount = 0;
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('ssr: false') && !content.includes('use client')) {
    fs.writeFileSync(file, '"use client";\n' + content);
    fixedCount++;
    console.log('Fixed', file);
  }
}
console.log('Total fixed:', fixedCount);
