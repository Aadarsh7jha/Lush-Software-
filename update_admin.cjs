const fs = require('fs');

const filePath = 'src/pages/Admin.tsx';
let content = fs.readFileSync(filePath, 'utf-8');

const replacements = [
    [/background: '#1A1D27'/g, "background: '#FFFFFF'"],
    [/background: '#0F1117'/g, "background: '#F6F4EF'"],
    [/background: 'rgba\\(0,0,0,0.7\\)'/g, "background: 'rgba(255,255,255,0.7)'"],
    [/borderColor: 'rgba\\(255,255,255,0.06\\)'/g, "borderColor: 'rgba(0,0,0,0.05)'"],
    [/borderColor: 'rgba\\(255,255,255,0.08\\)'/g, "borderColor: 'rgba(0,0,0,0.08)'"],
    [/borderColor: 'rgba\\(255,255,255,0.1\\)'/g, "borderColor: 'rgba(0,0,0,0.1)'"],
    [/borderColor: 'rgba\\(255,255,255,0.12\\)'/g, "borderColor: 'rgba(0,0,0,0.12)'"],
    [/color: '#F1F5F9'/g, "color: '#111111'"],
    [/color: '#94A3B8'/g, "color: '#6B7280'"],
    [/color: '#64748B'/g, "color: '#4B5563'"],
    [/color: '#475569'/g, "color: '#9CA3AF'"],
    [/color: '#374151'/g, "color: '#9CA3AF'"],
    [/background: 'rgba\\(255,255,255,0.04\\)'/g, "background: '#FFFFFF'"],
    [/background: 'rgba\\(255,255,255,0.02\\)'/g, "background: '#F9FAFB'"],
    [/hover:bg-white\/5/g, "hover:bg-gray-100"],
    [/hover:text-white/g, "hover:text-[#111]"],
    [/text-\\[#94A3B8\\]/g, "text-gray-500"],
    [/const darkBg = '#0F1117'/g, "const darkBg = '#F6F4EF'"],
    [/const darkSurface = '#1A1D27'/g, "const darkSurface = '#FFFFFF'"],
    [/const darkBorder = 'rgba\\(255,255,255,0.08\\)'/g, "const darkBorder = 'rgba(0,0,0,0.08)'"],
    [/const darkText = '#F1F5F9'/g, "const darkText = '#111111'"],
    [/const darkMuted = '#94A3B8'/g, "const darkMuted = '#6B7280'"],
    [/rgba\\(255,255,255,0.1\\)/g, "rgba(0,0,0,0.15)"],
];

for (const [oldVal, newVal] of replacements) {
    content = content.replace(oldVal, newVal);
}

content = content.replace(/text-3xl font-extrabold text-white/g, 'text-3xl font-extrabold text-[#111]');
content = content.replace(/text-white tracking-tight/g, 'text-[#111] tracking-tight');

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Admin.tsx updated to light mode successfully.');
