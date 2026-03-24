const https = require('https');
const fs = require('fs');

console.log("Fetching global transparent vector bounds...");
https.get('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg', {
    headers: { 'User-Agent': 'Mozilla/5.0' }
}, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        // Enforce strict neon purple fills
        data = data.replace(/fill="[^"]+"/g, 'fill="#b700ff"');
        data = data.replace(/fill="#cecece"/gi, 'fill="#b700ff"');
        data = data.replace(/fill="#c0c0c0"/gi, 'fill="#b700ff"');
        data = data.replace(/fill="#d3d3d3"/gi, 'fill="#b700ff"');
        data = data.replace(/style="([^"]*)"/g, (match, styles) => {
            return 'style="' + styles.replace(/fill:[^;]+/g, 'fill:#b700ff') + '"';
        });
        
        fs.writeFileSync('assets/world-map.svg', data);
        console.log("Rendered successfully to assets/world-map.svg!");
    });
}).on('error', (err) => console.log('Network Exception:', err.message));
