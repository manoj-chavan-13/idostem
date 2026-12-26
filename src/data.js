const S = 'https://idostem.com/static/'
export const img = {
  logo: S + 'idostem-logo.png',
  a: S + 'Images/lab1.png',
  b: S + 'Images/lab2.png',
  c: S + 'Images/lab3.png',
  d: S + 'Images/lab4.png',
  arm: S + 'Images/output_still_image_80fca1a1-ead2-4ebc-9c18-ef2234c88e3d.jpg',
  e: S + 'Images/1774160077073.jpg',
  f: S + 'Images/1774160075550.jpg',
  g: S + 'Images/1774160077630.jpg',
}
export const menu = [
  [
    'Programs',
    [
      ['Why STEM & Robotics', 'why-stem'],
      ['Educational Programs', 'programs'],
      ['Academic Learning Materials', 'learning-materials'],
      ['Practical Robotics Projects', 'projects'],
    ],
  ],
  [
    'For Schools',
    [
      ['Partner Schools', 'partners'],
      ['Free School Innovation Labs', 'schools'],
      ['Trainers & Training Support', 'trainers'],
      ['Teaching Methodology', 'methodology'],
    ],
  ],
  [
    'Achievements',
    [
      ['Milestones & DPIIT', 'achievements'],
      ['Robo Spark Exhibition', 'robo-spark'],
      ['Gallery', 'gallery'],
    ],
  ],
]
export const pages = [
  ['Join Us', 'join'],
  ['Events', 'events'],
  ['Careers', 'careers'],
]
export const projects = [
  [
    'Obstacle avoiding robot',
    'An ultrasonic sensor helps it steer around obstacles.',
  ],
  ['Smart dustbin', 'The lid opens when someone comes near.'],
  ['Water level indicator', 'Shows the level with LED and buzzer alerts.'],
  ['Line following robot', 'Sensors guide it along a dark line.'],
  ['Fire fighting robot', 'Moves towards a fire and sprays water.'],
  ['17+ student builds', 'Toll gate, smart stick, solar tracker and more.'],
]
export const steps = [
  ['Introduction', 'Relatable examples.'],
  ['Demonstration', 'Show how models work.'],
  ['Exploration', 'Observe and question.'],
  ['Practice', 'Guided hands-on work.'],
  ['Evaluation', 'Discuss and assess.'],
]
const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`
export const stock = {
  kids: u('photo-1509062522246-3755977927d7'),
  team: u('photo-1522202176988-66273c2fd55f'),
  robot: u('photo-1485827404703-89b55fcc595e'),
  code: u('photo-1581091226825-a6a2a5aee158'),
  circuit: u('photo-1518770660439-4636190af475'),
  student: u('photo-1503676260728-1c00da094a0b'),
}
