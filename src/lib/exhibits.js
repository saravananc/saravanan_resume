/**
 * The Archive is authored as a sequence of "exhibits". Each one owns:
 *  - id / index          : identity + ordering
 *  - numeral / kicker     : museum-plaque labelling
 *  - cam                  : the camera POSITION when this exhibit is framed
 *  - target               : the point the camera LOOKS AT
 *  - mood                 : lighting cues the scene lerps toward (spot colour,
 *                           artifact emissive, fog density)
 *
 * The CameraDirector reads the global scroll progress (0..1), finds the two
 * exhibits it falls between, and eases the camera + mood along the path. This
 * keeps the cinematic camera language in ONE declarative place.
 */
export const exhibits = [
  {
    id: 'foyer',
    numeral: '00',
    kicker: 'The Foyer',
    cam: [0, 1.4, 7.4],
    target: [0, 1.1, 0],
    mood: { spot: '#fff2dc', emissive: '#c98a3a', fog: 0.052, spin: 0.16 },
  },
  {
    id: 'about',
    numeral: 'I',
    kicker: "Curator's Note",
    cam: [-2.6, 1.5, 5.2],
    target: [-0.4, 1.2, 0],
    mood: { spot: '#ffe9c8', emissive: '#b9863f', fog: 0.05, spin: 0.1 },
  },
  {
    id: 'experience',
    numeral: 'II',
    kicker: 'The Corridor',
    cam: [3.1, 1.5, 4.6],
    target: [0.6, 1.25, -0.6],
    mood: { spot: '#e9d6ff', emissive: '#7c5cff', fog: 0.048, spin: 0.22 },
  },
  {
    id: 'skills',
    numeral: 'III',
    kicker: 'Instruments & Materials',
    cam: [-3.0, 1.7, 4.4],
    target: [0, 1.35, -0.4],
    mood: { spot: '#cfeeff', emissive: '#49b6ff', fog: 0.05, spin: 0.3 },
  },
  {
    id: 'projects',
    numeral: 'IV',
    kicker: 'The Collection',
    cam: [2.4, 1.4, 5.0],
    target: [-0.2, 1.15, -0.2],
    mood: { spot: '#ffe1c2', emissive: '#e0872f', fog: 0.05, spin: 0.18 },
  },
  {
    id: 'education',
    numeral: 'V',
    kicker: 'Provenance',
    cam: [-1.6, 1.45, 5.6],
    target: [0.1, 1.15, 0],
    mood: { spot: '#f4ead3', emissive: '#c79a55', fog: 0.052, spin: 0.12 },
  },
  {
    id: 'contact',
    numeral: 'VI',
    kicker: 'The Guestbook',
    cam: [0, 1.6, 6.6],
    target: [0, 1.2, -0.2],
    mood: { spot: '#fff3de', emissive: '#d8b06a', fog: 0.055, spin: 0.14 },
  },
];

export const exhibitIds = exhibits.map((e) => e.id);
