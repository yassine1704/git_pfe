const fs = require('fs');

let content = fs.readFileSync('raw.jsx', 'utf8');

// Replace class= with className=
content = content.replace(/class=/g, 'className=');

// SVG attributes to camelCase
const attrMap = {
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
};

for (const [k, v] of Object.entries(attrMap)) {
  content = content.replace(new RegExp(k + '=', 'g'), v + '=');
}

fs.writeFileSync('clean.jsx', content);
console.log('Done');
