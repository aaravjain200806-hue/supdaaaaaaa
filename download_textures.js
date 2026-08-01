const fs = require('fs');
const https = require('https');
const path = require('path');

const dir = path.join(__dirname, 'public', 'textures');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const files = {
  'earth-diffuse.jpg': 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
  'earth-topology.png': 'https://unpkg.com/three-globe/example/img/earth-topology.png',
  'earth-water.png': 'https://unpkg.com/three-globe/example/img/earth-water.png',
  'earth-night.jpg': 'https://unpkg.com/three-globe/example/img/earth-night.jpg',
  'earth-clouds.png': 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png'
};

async function download() {
  for (const [filename, url] of Object.entries(files)) {
    await new Promise((resolve, reject) => {
      https.get(url, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          https.get(res.headers.location, (res2) => {
            const stream = fs.createWriteStream(path.join(dir, filename));
            res2.pipe(stream);
            stream.on('finish', () => resolve(console.log('Downloaded', filename)));
          }).on('error', reject);
        } else if (res.statusCode !== 200) {
          console.error(`Failed to download ${filename}: ${res.statusCode}`);
          resolve();
        } else {
          const stream = fs.createWriteStream(path.join(dir, filename));
          res.pipe(stream);
          stream.on('finish', () => resolve(console.log('Downloaded', filename)));
        }
      }).on('error', reject);
    });
  }
}

download();
