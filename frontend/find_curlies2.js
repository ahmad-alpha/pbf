const fs = require('fs');
const content = fs.readFileSync('src/app/admin/page.tsx', 'utf8');

const regex = /\{([^A-Za-z0-9\.\_'"]+?)\}/g;
let m;
while ((m = regex.exec(content)) !== null) {
    const match = m[1].trim();
    // ignore comments or empty
    if (!match || match.startsWith('/*')) continue;
    if (!match.includes('.')) {
        console.log(`Potential naked object: {${match}}`);
    }
}
