from pathlib import Path

root = Path('src')
patterns = [
    ('bg-[#c9a84c]/10', 'bg-[color:rgba(var(--accent-rgb),0.1)]'),
    ('bg-[#c9a84c]/5', 'bg-[color:rgba(var(--accent-rgb),0.05)]'),
    ('bg-[#c9a84c]/3', 'bg-[color:rgba(var(--accent-rgb),0.15)]'),
    ('text-[#c9a84c]/70', 'text-[color:rgba(var(--accent-rgb),0.7)]'),
    ('text-[#c9a84c]/60', 'text-[color:rgba(var(--accent-rgb),0.6)]'),
    ('border-[#c9a84c]/20', 'border-[color:rgba(var(--accent-rgb),0.2)]'),
    ('border-[#c9a84c]/10', 'border-[color:rgba(var(--accent-rgb),0.1)]'),
    ('bg-[#c9a84c]', 'bg-[color:var(--accent)]'),
    ('hover:bg-[#f0d080]', 'hover:bg-[color:var(--accent-soft)]'),
    ('text-[#c9a84c]', 'text-[color:var(--accent)]'),
    ('bg-[#0a0a0f]/95', 'bg-[rgba(var(--bg-rgb),0.95)]'),
    ('bg-[#0a0a0f]', 'bg-[color:var(--bg)]'),
    ('bg-[#0d0d18]', 'bg-[color:var(--surface)]'),
    ('bg-[#07070c]', 'bg-[color:var(--surface-alt)]'),
    ('text-[#0a0a0f]/60', 'text-[color:rgba(var(--bg-rgb),0.6)]'),
    ('text-[#0a0a0f]', 'text-[color:var(--bg)]'),
    ('from-[#c9a84c]', 'from-[color:var(--accent)]'),
    ('to-[#f0d080]', 'to-[color:var(--accent-soft)]'),
    ('from-[#0a0a0f]', 'from-[color:var(--bg)]'),
    ('via-[#0a0a0f]/85', 'via-[color:rgba(var(--bg-rgb),0.85)]'),
    ('to-[#0a0a0f]/40', 'to-[color:rgba(var(--bg-rgb),0.4)]'),
    ('border-[#c9a84c]', 'border-[color:var(--accent)]'),
]

for path in root.rglob('*.tsx'):
    text = path.read_text(encoding='utf-8')
    orig = text
    for a, b in patterns:
        text = text.replace(a, b)
    if text != orig:
        path.write_text(text, encoding='utf-8')
        print(f'Updated {path}')
