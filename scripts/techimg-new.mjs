// Square AVIFs for the newer Tech entries (ELO trainer, Makiina motor app).
import sharp from 'sharp';
const home = process.env.HOME;
const enc = (s) => s.resize(1200, 1200).avif({ quality: 55 });
await enc(sharp(`${home}/Documents/robot sim/blender/renders/ref_spawn.png`).extract({ left: 380, top: 0, width: 720, height: 720 })).toFile('public/img/elo.avif');
await enc(sharp(`${home}/Documents/makiina-sdk/motor-app/docs/dashboard.png`).extract({ left: 50, top: 0, width: 1150, height: 1150 })).toFile('public/img/makiina.avif');
