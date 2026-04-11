import re

with open('raw.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace class= with className=
text = re.sub(r'\bclass=', 'className=', text)

# Replace svg attributes with camelCase
attrs = {
    'fill-rule': 'fillRule',
    'clip-rule': 'clipRule',
    'stroke-width': 'strokeWidth',
    'stroke-linecap': 'strokeLinecap',
    'stroke-linejoin': 'strokeLinejoin',
    'stroke-dasharray': 'strokeDasharray',
    'stroke-opacity': 'strokeOpacity',
    'fill-opacity': 'fillOpacity',
    'stop-color': 'stopColor',
    'stop-opacity': 'stopOpacity'
}

for k, v in attrs.items():
    text = text.replace(f'{k}=', f'{v}=')

# Add onClick to arrows and close button
# The close button is the one at top-right, left-[1645px] top-[22px] exactly
text = text.replace('<div data-svg-wrapper className="left-[1645px] top-[22px] absolute">', '<div data-svg-wrapper className="left-[1645px] top-[22px] absolute cursor-pointer" onClick={onClose}>')

# The left arrow is around left-[10.74px] top-[469.74px]
text = text.replace('<div data-svg-wrapper className="left-[10.74px] top-[469.74px] absolute">', '<div data-svg-wrapper className="left-[10.74px] top-[469.74px] absolute cursor-pointer" onClick={onPrev}>')
text = text.replace('<div data-svg-wrapper className="left-[8px] top-[490px] absolute">', '<div data-svg-wrapper className="left-[8px] top-[490px] absolute cursor-pointer" onClick={onPrev}>')

# The right arrow is around left-[1649px] top-[490px] or left-[1647px]
text = text.replace('<div data-svg-wrapper className="left-[1649px] top-[490px] absolute">', '<div data-svg-wrapper className="left-[1649px] top-[490px] absolute cursor-pointer" onClick={onNext}>')
text = text.replace('<div data-svg-wrapper className="left-[1647px] top-[490px] absolute">', '<div data-svg-wrapper className="left-[1647px] top-[490px] absolute cursor-pointer" onClick={onNext}>')

with open('clean.jsx', 'w', encoding='utf-8') as f:
    f.write(text)
