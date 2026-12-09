// Square AVIFs for ELO (in play), Rubicon (live login page) and Read Moodle (site hero).
import sharp from 'sharp';
const d = process.argv[2];
const enc = (s) => s.resize(1200, 1200).avif({ quality: 55 });
await enc(sharp(`${d}/elo2.png`).extract({ left: 180, top: 0, width: 720, height: 720 })).toFile('public/img/elo.avif');
await enc(sharp(`${d}/rublive.png`).extract({ left: 190, top: 40, width: 620, height: 620 })).toFile('public/img/rubicon.avif');
await enc(sharp(`${d}/moodle.png`).extract({ left: 60, top: 100, width: 1060, height: 1060 })).toFile('public/img/moodle.avif');
