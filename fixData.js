import fs from 'fs';

const filePath = './backend/scripts/campaignData_temp.js';
let content = fs.readFileSync(filePath, 'utf8');

// The garbage starts after the first 'export default campaignData;'
const marker = 'export default campaignData;';
const parts = content.split(marker);

if (parts.length > 1) {
    const cleanContent = parts[0] + marker + '\n';
    fs.writeFileSync(filePath, cleanContent);
    console.log('Fixed campaignData_temp.js');
} else {
    console.log('Could not find marker.');
}
