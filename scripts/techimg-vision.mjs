// FaceVision image: square crop of the live view around the user's own face, leaving bystanders out.
import sharp from 'sharp';
await sharp(`${process.env.HOME}/Downloads/IMG_4039.JPG`)
  .extract({ left: 1000, top: 380, width: 1700, height: 1700 })
  .resize(1200, 1200).avif({ quality: 55 }).toFile('public/img/vision.avif');
await sharp(`${process.env.HOME}/Downloads/IMG_4039.JPG`).extract({ left: 1000, top: 380, width: 1700, height: 1700 }).resize(600, 600).jpeg().toFile(process.argv[2] || '/dev/null');
