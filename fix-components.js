const fs = require('fs');
const path = require('path');

const dir = 'website/src/components/ui';
const files = fs.readdirSync(dir);

for (const file of files) {
    if (file.endsWith('.tsx')) {
        const fullPath = path.join(dir, file);
        let content = fs.readFileSync(fullPath, 'utf8');

        // Remove demo.tsx onwards
        const demoIndex = content.indexOf('\ndemo.tsx\n');
        if (demoIndex !== -1) {
            content = content.substring(0, demoIndex);
        }

        // Add "use client" if it has hooks without it
        const needsUseClient =
            content.includes('useState') ||
            content.includes('useEffect') ||
            content.includes('useRef') ||
            content.includes('framer-motion') ||
            content.includes('motion/react') ||
            content.includes('useScroll') ||
            content.includes('radix-ui');

        if (needsUseClient || file === "multi-type-ripple-buttons.tsx" || file === "animated-glassy-pricing.tsx") {
            // remove any existing 'use client'
            content = content.replace(/['"]use client['"];?\n?/, '');
            content = '"use client";\n' + content;
        }

        fs.writeFileSync(fullPath, content);
    }
}
console.log("Fixed files");
