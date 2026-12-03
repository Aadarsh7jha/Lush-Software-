const fs = require('fs');

const filePath = 'src/components/NotionEditor/index.tsx';
let content = fs.readFileSync(filePath, 'utf-8');

const replacements = [
    // ImageInsertModal
    [/background: 'rgba\\(0,0,0,0.7\\)'/g, "background: 'rgba(255,255,255,0.7)'"],
    [/background: '#1A1D27'/g, "background: '#FFFFFF'"],
    [/rgba\\(255,255,255,0.1\\)/g, "rgba(0,0,0,0.1)"],
    [/text-white/g, "text-[#111]"],
    [/text-gray-400 hover:text-white/g, "text-gray-500 hover:text-[#111]"],
    [/text-gray-300/g, "text-gray-500"],
    [/border-white\/15/g, "border-gray-200"],
    [/hover:border-white\/25/g, "hover:border-gray-300"],
    [/rgba\\(255,255,255,0.05\\)/g, "rgba(0,0,0,0.03)"],
    [/color: '#F1F5F9'/g, "color: '#111'"],
    
    // FloatingBubble
    [/bg-white\/10/g, "bg-gray-100"],
    [/bg-white\/20/g, "bg-gray-200"],
    [/border-white\/20/g, "border-gray-200"],
    [/border-white\/40/g, "border-gray-300"],
    [/placeholder-gray-300/g, "placeholder-gray-400"],
    [/rgba\\(255,255,255,\.2\\)/g, "rgba(0,0,0,0.1)"],
];

for (const [oldVal, newVal] of replacements) {
    content = content.replace(oldVal, newVal);
}

// Fix buttons that should actually remain text-white
content = content.replace(/text-\[#111\] text-\[12px\] font-bold/g, 'text-white text-[12px] font-bold');

fs.writeFileSync(filePath, content, 'utf-8');
console.log('NotionEditor updated to light mode successfully.');
