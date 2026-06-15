const fs = require('fs');

function convertToJSX(html) {
  let mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (!mainMatch) return '';
  let content = mainMatch[1];
  
  content = content.replace(/class=/g, 'className=');
  content = content.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
  
  // self close inputs if not closed
  content = content.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
  
  // same for img
  content = content.replace(/<img([^>]*[^\/])>/g, '<img$1 />');

  // same for hr
  content = content.replace(/<hr([^>]*[^\/])>/g, '<hr$1 />');

  // Fix specific known styles
  content = content.replace(/style="([^"]+)"/g, (match, p1) => {
    const props = p1.split(';').filter(Boolean).map(s => {
      let [k, ...vs] = s.split(':');
      if (vs.length === 0) return '';
      let v = vs.join(':').trim();
      k = k.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      return `${k}: '${v}'`;
    }).filter(Boolean);
    return `style={{ ${props.join(', ')} }}`;
  });
  
  // Fix strokes or attributes that might be camelCase but aren't strictly required here unless using SVG
  // Replace stroke-width to strokeWidth
  content = content.replace(/stroke-width=/g, 'strokeWidth=');
  content = content.replace(/stroke-linecap=/g, 'strokeLinecap=');
  content = content.replace(/stroke-linejoin=/g, 'strokeLinejoin=');

  return content;
}

const pages = [
  { file: 'stitch-screens/home.html', dest: 'src/app/page.tsx', name: 'Home' },
  { file: 'stitch-screens/volunteer.html', dest: 'src/app/volunteer/page.tsx', name: 'Volunteer' },
  { file: 'stitch-screens/dashboard.html', dest: 'src/app/dashboard/page.tsx', name: 'Dashboard' }
];

for (const p of pages) {
  if (!fs.existsSync(p.file)) {
    console.log('Skipping ' + p.file + ', does not exist');
    continue;
  }
  const html = fs.readFileSync(p.file, 'utf8');
  const jsx = convertToJSX(html);
  
  const destDir = p.dest.split('/').slice(0, -1).join('/');
  fs.mkdirSync(destDir, { recursive: true });
  
  fs.writeFileSync(p.dest, `export default function ${p.name}() {\n  return (<main className="flex-grow">${jsx}</main>);\n}\n`);
  console.log('Written ' + p.dest);
}
