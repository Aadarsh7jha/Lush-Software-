const fs = require('fs');

const filePath = 'src/components/NotionEditor/EditorStyles.css';
let content = fs.readFileSync(filePath, 'utf-8');

const replacements = [
    [/background: rgba\\(17, 24, 39, 0\.85\\);/g, "background: rgba(255, 255, 255, 0.95);"],
    [/border: 1px solid rgba\\(255,255,255,0\.1\\);/g, "border: 1px solid rgba(0,0,0,0.08);"],
    [/color: #e5e7eb;/g, "color: #4b5563;"],
    [/background: rgba\\(255,255,255,0\.15\\);/g, "background: rgba(0,0,0,0.05);"],
    [/color: #fff;/g, "color: #111;"],
];

for (const [oldVal, newVal] of replacements) {
    content = content.replace(oldVal, newVal);
}

// Ensure the code block syntax highlighter (lowlight) stays readable, but it's fine for now since the block itself is dark.

fs.writeFileSync(filePath, content, 'utf-8');
console.log('EditorStyles.css updated to light mode successfully.');
