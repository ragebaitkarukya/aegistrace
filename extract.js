const fs = require('fs');

const content = fs.readFileSync('ui-components.md', 'utf8');
const blocks = content.split('```tsx\n');

for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i].split('```')[0];
    const lines = block.split('\n');
    let filenameLine = lines[0].trim();

    if (filenameLine.includes('/')) {
        filenameLine = filenameLine.split('/').pop();
    }

    if (!filenameLine.endsWith('.tsx') && !filenameLine.endsWith('.ts')) {
        filenameLine += '.tsx';
    }

    // Combine rest of lines for code
    const code = lines.slice(1).join('\n');
    const dest = `website/src/components/ui/${filenameLine}`;

    fs.writeFileSync(dest, code);
    console.log(`Wrote ${dest}`);
}
