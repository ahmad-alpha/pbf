const fs = require('fs');
const content = fs.readFileSync('src/app/admin/page.tsx', 'utf8');

const suspects = ['editForm', 'productErrors', 'eventErrors'];
const lines = content.split('\n');
suspects.forEach(s => {
    lines.forEach((line, i) => {
        if (line.includes(`{${s}}`) || line.includes(`{ ${s} }`) || line.match(new RegExp(`\\{\\s*${s}\\s*\\}`))) {
            console.log(`Found direct usage of ${s} on line ${i + 1}: ${line.trim()}`);
        }
        // Also look for it alone in a JSX context
        if (line.includes(`<`) && line.includes(`>${s}<`)) {
            console.log(`Found ${s} possibly rendered as text on line ${i + 1}: ${line.trim()}`);
        }
    });
});
