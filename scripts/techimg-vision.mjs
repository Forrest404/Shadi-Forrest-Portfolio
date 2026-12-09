// FaceVision example image: a drawn illustration of the two modes (face match box, object masks). Not a real capture.
import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200" font-family="Helvetica, Arial, sans-serif">
<rect width="1200" height="1200" fill="#12161c"/>
<rect x="60" y="60" width="1080" height="1080" rx="14" fill="#1b212a"/>
<rect x="60" y="1040" width="1080" height="100" rx="0" fill="#161b22"/>
<g fill="#2a323d"><rect x="60" y="760" width="1080" height="280"/></g>
<!-- desk -->
<rect x="60" y="860" width="1080" height="180" fill="#232a34"/>
<!-- person: shoulders, neck, head -->
<path d="M250 1040 C250 900 400 840 600 840 C800 840 950 900 950 1040 Z" fill="#39424f"/>
<rect x="555" y="760" width="90" height="110" fill="#4a5462"/>
<ellipse cx="600" cy="600" rx="135" ry="170" fill="#4a5462"/>
<!-- face box -->
<rect x="450" y="420" width="300" height="360" fill="none" stroke="#7cc4f0" stroke-width="5"/>
<rect x="450" y="372" width="228" height="48" fill="#7cc4f0"/>
<text x="466" y="406" font-size="30" font-weight="700" fill="#10151b">Alex  0.91</text>
<!-- landmarks -->
<g fill="#f0b86e"><circle cx="548" cy="575" r="7"/><circle cx="652" cy="575" r="7"/><circle cx="600" cy="640" r="7"/><circle cx="560" cy="702" r="7"/><circle cx="640" cy="702" r="7"/></g>
<!-- object masks -->
<path d="M810 860 L810 780 Q810 760 830 760 L930 760 Q950 760 950 780 L950 860 Z" fill="#e0605a" fill-opacity="0.45" stroke="#e0605a" stroke-width="4"/>
<text x="810" y="745" font-size="26" font-weight="700" fill="#e0605a">cup 0.87</text>
<path d="M130 870 L260 800 L400 800 L400 870 Z" fill="#6ec47c" fill-opacity="0.45" stroke="#6ec47c" stroke-width="4"/>
<text x="130" y="785" font-size="26" font-weight="700" fill="#6ec47c">laptop 0.93</text>
<text x="90" y="1100" font-size="26" fill="#8b95a3">Example output. Faces matched and objects outlined, all on the device.</text>
</svg>`;
await sharp(Buffer.from(svg)).resize(1200, 1200).avif({ quality: 55 }).toFile('public/img/vision.avif');
await sharp(Buffer.from(svg)).resize(600, 600).png().toFile(process.argv[2] || '/dev/null');
