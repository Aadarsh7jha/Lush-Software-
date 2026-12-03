import re

file_path = 'src/pages/Admin.tsx'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace hardcoded dark mode styles with light mode classes/styles
replacements = [
    # General UI / Borders
    (r"background: '#1A1D27'", r"background: '#FFFFFF'"),
    (r"background: '#0F1117'", r"background: '#F6F4EF'"),
    (r"background: 'rgba\(0,0,0,0.7\)'", r"background: 'rgba(255,255,255,0.7)'"),
    (r"borderColor: 'rgba\(255,255,255,0.06\)'", r"borderColor: 'rgba(0,0,0,0.05)'"),
    (r"borderColor: 'rgba\(255,255,255,0.08\)'", r"borderColor: 'rgba(0,0,0,0.08)'"),
    (r"borderColor: 'rgba\(255,255,255,0.1\)'", r"borderColor: 'rgba(0,0,0,0.1)'"),
    (r"borderColor: 'rgba\(255,255,255,0.12\)'", r"borderColor: 'rgba(0,0,0,0.12)'"),
    
    # Text colors
    (r"color: '#F1F5F9'", r"color: '#111111'"),
    (r"color: '#94A3B8'", r"color: '#6B7280'"),
    (r"color: '#64748B'", r"color: '#4B5563'"),
    (r"color: '#475569'", r"color: '#9CA3AF'"),
    (r"color: '#374151'", r"color: '#9CA3AF'"),
    
    # Inputs
    (r"background: 'rgba\(255,255,255,0.04\)'", r"background: '#FFFFFF'"),
    (r"background: 'rgba\(255,255,255,0.02\)'", r"background: '#F9FAFB'"),
    
    # Sidebar
    (r"hover:bg-white/5", r"hover:bg-gray-100"),
    (r"hover:text-white", r"hover:text-[#111]"),
    (r"text-\[#94A3B8\]", r"text-gray-500"),
    
    # Dashboard / Main Admin Theme
    (r"const darkBg = '#0F1117'", r"const darkBg = '#F6F4EF'"),
    (r"const darkSurface = '#1A1D27'", r"const darkSurface = '#FFFFFF'"),
    (r"const darkBorder = 'rgba\(255,255,255,0.08\)'", r"const darkBorder = 'rgba(0,0,0,0.08)'"),
    (r"const darkText = '#F1F5F9'", r"const darkText = '#111111'"),
    (r"const darkMuted = '#94A3B8'", r"const darkMuted = '#6B7280'"),
    
    # Scrollbar
    (r"rgba\(255,255,255,0.1\)", r"rgba(0,0,0,0.15)"),
]

for old, new in replacements:
    content = re.sub(old, new, content)

# Fix some specific text-white that should have become text-[#111] (headings, values in stat cards)
content = content.replace('text-3xl font-extrabold text-white', 'text-3xl font-extrabold text-[#111]')
content = content.replace('text-white tracking-tight', 'text-[#111] tracking-tight')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('Admin.tsx updated to light mode successfully.')
