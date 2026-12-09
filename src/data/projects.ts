import stars from './stars.json';

type Link = { label: string; href: string };
export type Project = {
  id: string;
  name: string;
  summary: string;
  stack: string;
  stars?: number;
  details: string[];
  links: Link[];
  images: { src: string; alt: string }[];
  eink?: boolean;
};

export const projects: Project[] = [
  {
    id: 'unidex',
    name: 'unidex',
    summary:
      'A pocket e-ink computer that clips to your keys or uni lanyard. It shows your next class with a live countdown, records voice notes, has a Pet that meets your friends\' Pets, and plays one-button games.',
    stack: 'C++, Lua, ESP32-S3',
    stars: stars.unidex,
    eink: true,
    details: [
      'It has two buttons and a battery, and sleeps whenever you aren\'t pressing one. Apps are a few lines of Lua, and installing takes about a minute from a browser.',
      'I designed the case too, and sold assembled units. The code is on GitHub, free for non-commercial use, and XDA wrote it up.',
    ],
    links: [
      { label: 'unidex.shop', href: 'https://www.unidex.shop' },
      { label: 'GitHub', href: 'https://github.com/Forrest404/unidex' },
      { label: 'XDA', href: 'https://www.xda-developers.com/open-source-os-waveshare-esp32-s3-epaper/' },
    ],
    images: [
      { src: '/img/unidex-colours.avif', alt: 'Five unidex devices in blue, pink, purple, green and white, each with a different Pet on its e-ink screen' },
    ],
  },
  {
    id: 'elo',
    name: 'ELO Operator Trainer',
    summary:
      'A practice simulator for driving the ELO robot round a kitchen, in a browser or on a Meta Quest. You tidy up, fold a rag and open the fridge, and it scores you.',
    stack: 'TypeScript, three.js, WebXR, MuJoCo, Blender',
    details: [
      'The kitchen is a Blender scene baked into lightmaps, with openable doors and drawers. The robot is rebuilt from its CAD. On a Mac the physics runs in MuJoCo and the headset only draws the scene.',
    ],
    links: [
      { label: 'Try it', href: 'https://elo-kitchen-trainer.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Forrest404/elo-operator-trainer' },
    ],
    images: [{ src: '/img/elo.avif', alt: 'The ELO robot, white and orange on a round base, at a marble kitchen island with sage green cupboards behind it and a task list floating at the left' }],
  },
  {
    id: 'glasses',
    name: 'Clip-on HUD glasses',
    summary:
      'AR glasses that clip onto my Meta glasses and show an image in front of you. A small OLED is reflected off a mirror, through a lens, onto a clear glass in your line of sight.',
    stack: 'C++, ESP32, OLED, laser-cut acrylic',
    details: [
      'I designed the laser-cut case and checked the optics with a ray-trace script before cutting anything.',
      'The firmware is my own: a home clock, and a teleprompter you upload text to from your phone over the glasses\' own WiFi hotspot. Next I\'m making it run wirelessly with my phone as the controller.',
    ],
    links: [],
    images: [{ src: '/img/glasses.avif', alt: 'The clip-on HUD prototype fixed to the arm of a pair of black glasses, with a clear glass angled out in front' }],
  },
  {
    id: 'firesim',
    name: 'Wildfire Sim',
    summary:
      'A 3D wildfire simulator I built in four hours at a Google hackathon. Light a fire on real terrain, send in hand crews, engines, dozers and aircraft, and compare the burn with and without them.',
    stack: 'TypeScript, CesiumJS, Google 3D Tiles',
    details: [
      'It has a real-fire check that re-runs the 2024 Crozier Fire with its recorded weather, and a live tab that shows NASA satellite fire detections. It is a simplified model, not for real decisions.',
    ],
    links: [
      { label: 'Try it', href: 'https://forrest404.github.io/Forrest-Labs-firesim/' },
      { label: 'GitHub', href: 'https://github.com/Forrest404/Forrest-Labs-firesim' },
      { label: 'Demo video', href: 'https://youtu.be/-StYhqkgOZU' },
    ],
    images: [{ src: '/img/firesim.avif', alt: 'A simulated wildfire spreading across forested hills above a town, drawn as a red and yellow overlay with burnt ground behind it' }],
  },
  {
    id: 'rubicon',
    name: 'Rubicon',
    summary:
      'An invite-only professional network for Rubicon Group members. Profiles, a members-only feed, connections, private messages and groups.',
    stack: 'TypeScript, Next.js, Supabase',
    details: [
      'You apply with an email and an admin sends an invite. Each profile is public, unlisted or private, and the database rules are tested before every change.',
    ],
    links: [{ label: 'rubicongroup.app', href: 'https://rubicongroup.app' }],
    images: [{ src: '/img/rubicon.avif', alt: 'The Rubicon front page: a member login box beside a box about applying, under the title Rubicon' }],
  },
  {
    id: 'forrestos',
    name: 'Forrest OS',
    summary:
      'The operating system for the Forrest Phone, a handheld built on an ESP32 touchscreen board. It has a tiled home screen, 20+ apps, a plain-text browser and SD storage.',
    stack: 'C++, ESP32',
    stars: stars.ForrestOS,
    details: ['Apps include weather, browser, clock, calculator and settings, and you can pin your own web tiles to the home screen.'],
    links: [{ label: 'GitHub', href: 'https://github.com/Forrest404/ForrestOS' }],
    images: [{ src: '/img/forrestos.avif', alt: 'The Forrest Phone, a handheld with a tiled Forrest OS home screen of app icons' }],
  },
  {
    id: 'sumo',
    name: 'Sumo robot',
    summary:
      'A robot I built that won a robotics sumo hackathon. It finds the other robot with ultrasonic sensors and pushes it out of the ring.',
    stack: 'Arduino, C++, 3D printing',
    details: ['It has a 3D-printed body and scoop, ultrasonic sensors for eyes, and cardboard arms.'],
    links: [],
    images: [{ src: '/img/sumo.avif', alt: 'A small green robot with two ultrasonic sensors for eyes, a yellow scoop at the front and red cardboard arms, held up in a workshop' }],
  },
  {
    id: 'makiina',
    name: 'Makiina motor app',
    summary:
      'A web app for bench-testing a Makiina robot actuator over USB CAN. A slider moves the shaft, and you can repeat a move between two positions or run stress tests.',
    stack: 'Python, CAN bus',
    details: [
      'A live dashboard shows position, speed, current and temperature, and every run is recorded to a CSV with graphs of anything that went wrong.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Forrest404/makiina-motor-app' },
      { label: 'Page', href: 'https://forrest404.github.io/makiina-motor-app/' },
    ],
    images: [{ src: '/img/makiina.avif', alt: 'The motor dashboard: tiles for position, speed and current, and line graphs of a shaft moving back and forth' }],
  },
  {
    id: 'moodle',
    name: 'Read Moodle',
    summary:
      'Ask your AI agent about your Moodle: deadlines, assignment briefs, readings, grades, and a daily briefing and coursework plan. It is read-only and built for UCL.',
    stack: 'Python, shell, Moodle API',
    details: [
      'You paste one line into your agent and it installs itself. It uses the Moodle API with a key kept in your Keychain, so there is no browser scraping.',
    ],
    links: [
      { label: 'Site', href: 'https://readmoodle.github.io' },
      { label: 'GitHub', href: 'https://github.com/Forrest404/read-moodle-skill' },
    ],
    images: [{ src: '/img/moodle.avif', alt: 'The Read Moodle site: the headline Ask your AI agent what\'s on your Moodle beside an example brief summary' }],
  },
  {
    id: 'vision',
    name: 'FaceVision',
    summary:
      'Face recognition and real-time object segmentation from your camera, all offline. Detection, embeddings and the face database stay on your machine.',
    stack: 'Python, OpenCV, YOLO11-seg, FastSAM',
    stars: stars.vision,
    details: ['The web interface does live recognition, enrolls people from photos, identifies faces in an image, and searches stored photos by face.'],
    links: [{ label: 'GitHub', href: 'https://github.com/Forrest404/vision' }],
    images: [{ src: '/img/vision.avif', alt: 'An example FaceVision result: a drawn head outlined and labelled Alex 0.91, with a laptop and a cup outlined as objects' }],
  },
];
