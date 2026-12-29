// Sample clips shown in MotionStudio. All six were made in-house for this site
// (no client or stock footage). Layer times are the clips' real edit points, so
// the timeline under the player matches what is on screen.
// To add a clip: put <id>.mp4 and <id>.jpg in public/motion and add it here.
export const motionClips = [
  {
    id: 'type',
    title: 'Kinetic typography',
    use: 'Launch teasers, ad hooks, event openers',
    duration: 6,
    size: '1280 × 720',
    layers: [
      { track: 'Type', items: [['STOP', 0, 0.75], ['THE', 0.75, 1.5], ['SCROLL', 1.5, 2.25], ['WITH', 2.25, 3], ['MOTION', 3, 4.5], ['MOVES', 4.5, 6]] },
      { track: 'Shapes', items: [['Circle wipe', 2.25, 3], ['Stripe wipe', 5.36, 6]] },
      { track: 'Effects', items: [['Slam', 0, 0.75], ['Wave', 3, 4.5], ['Trails', 4.5, 5.25]] },
    ],
  },
  {
    id: 'logo',
    title: 'Logo animation',
    use: 'Video intros, app splash screens, end cards',
    duration: 5,
    size: '1280 × 720',
    layers: [
      { track: 'Logo', items: [['Slice reveal', 1.55, 4.1], ['Exit', 4.1, 5]] },
      { track: 'Shapes', items: [['Drop', 0.25, 1.15], ['Badge and rings', 1.15, 5]] },
      { track: 'Effects', items: [['Burst', 1.15, 2.6], ['Shine', 2.7, 3.6]] },
    ],
  },
  {
    id: 'promo',
    title: 'Product promo',
    use: 'App launches, SaaS demos, landing pages',
    duration: 6,
    size: '1280 × 720',
    layers: [
      { track: 'Headline', items: [['Your product. Shown at its best.', 0.5, 5.5]] },
      { track: 'Phone', items: [['App 1', 1.5, 3.2], ['App 2', 3.2, 4.2], ['App 3', 4.2, 5.7]] },
      { track: 'Screens', items: [['Project wall', 0, 6]] },
    ],
  },
  {
    id: 'form',
    title: '3D loop',
    use: 'Website heroes, stage screens, music visuals',
    duration: 6,
    size: '1280 × 720',
    layers: [
      { track: 'Mesh', items: [['Liquid ring', 0, 6]] },
      { track: 'Lights', items: [['Lime key', 0, 3], ['Orange rim', 3, 6]] },
      { track: 'Camera', items: [['Seamless loop', 0, 6]] },
    ],
  },
  {
    id: 'cine',
    title: 'Colour grading and titles',
    use: 'Brand films, travel, real estate, weddings',
    duration: 8,
    size: '1280 × 720',
    compare: true,
    layers: [
      { track: 'Title', items: [['LAST LIGHT', 1.6, 7]] },
      { track: 'Grade', items: [['Sunset grade', 0, 8]] },
      { track: 'Shot', items: [['Lake at dusk', 0, 8]] },
    ],
  },
  {
    id: 'reel',
    title: 'Vertical reel',
    use: 'Instagram Reels, YouTube Shorts, ads',
    duration: 6,
    size: '720 × 1280',
    vertical: true,
    layers: [
      { track: 'Captions', items: [['Hook them fast', 0, 1.5], ['Cut on the beat', 1.5, 3], ['Keep the energy', 3, 4.5], ['Then loop it', 4.5, 6]] },
      { track: 'Cuts', items: [['Shot 1', 0, 1.5], ['Shot 2', 1.5, 3], ['Shot 3', 3, 4.5], ['Shot 4', 4.5, 6]] },
      { track: 'Zooms', items: [['Punch in', 0, 0.5], ['Punch in', 1.5, 2], ['Punch in', 3, 3.5], ['Punch in', 4.5, 5]] },
    ],
  },
];
