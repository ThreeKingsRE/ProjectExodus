import type { KidsBook } from '@/lib/kids/library/types'

// An original sample story by the Projxodus Kids team, to show how the library reads.
// Replace or keep once real authors and illustrators join.
export const pipTheRaindrop: KidsBook = {
  slug: 'pip-the-raindrop',
  title: 'Pip the Raindrop Takes the Long Way Home',
  summary: 'A tiny raindrop falls from a cloud and goes on a big trip through gardens, rivers and the sea before floating home again.',
  ages: '4 to 8',
  shelf: 'little',
  language: 'en',
  topics: ['water-systems'],
  credits: [
    { role: 'Written by', name: 'The Projxodus Kids team' },
    { role: 'Illustrated by', name: 'Sample pictures (waiting for an illustrator)' },
  ],
  license: { name: 'Free to read and share', url: undefined },
  sample: true,
  cover: { kind: 'scene', sky: 'rain', hero: '💧', friends: ['☁️', '🌈'] },
  pages: [
    { text: 'High up in a fluffy gray cloud lived a tiny raindrop named Pip.', alt: 'A smiling raindrop peeking out of a gray cloud.', art: { kind: 'scene', sky: 'day', hero: '☁️', friends: ['💧'] } },
    { text: '"I want to see the world," said Pip. And with a little wiggle, Pip let go.', alt: 'Pip the raindrop jumping out of the cloud.', art: { kind: 'scene', sky: 'rain', hero: '💧', friends: ['☁️', '✨'] } },
    { text: 'Down, down, down Pip fell, past a bird, past a kite, plip! onto a big green leaf.', alt: 'Pip landing on a green leaf, with a bird and a kite in the sky.', art: { kind: 'scene', sky: 'garden', hero: '🌿', friends: ['🐦', '🪁', '💧'] } },
    { text: 'Pip slid off the leaf and soaked into the soil. A thirsty carrot drank a sip. "Thank you, Pip!"', alt: 'Pip soaking into the soil next to a carrot growing underground.', art: { kind: 'scene', sky: 'garden', hero: '🥕', friends: ['🪱', '💧'] } },
    { text: 'Deeper down, Pip found other drops. Together they trickled into a stream that giggled over the stones.', alt: 'Many raindrops flowing together into a small stream over stones.', art: { kind: 'scene', sky: 'day', hero: '🏞️', friends: ['💧', '💧', '🪨'] } },
    { text: 'The stream grew into a river. Fish swam beside Pip, and a heron said hello.', alt: 'A wide river with fish and a heron.', art: { kind: 'scene', sky: 'day', hero: '🐟', friends: ['🦩', '🌊'] } },
    { text: 'The river rolled all the way to the sea. "So much water!" Pip gasped. "And all of us were raindrops once."', alt: 'The river flowing into a big blue sea with a whale.', art: { kind: 'scene', sky: 'sea', hero: '🐳', friends: ['🌊', '🐚'] } },
    { text: 'The sun shone warm on the sea. Pip felt light, lighter, lightest, and floated up into the sky as tiny invisible vapor.', alt: 'The sun shining on the sea while Pip floats upward.', art: { kind: 'scene', sky: 'dusk', hero: '☀️', friends: ['💨', '💧'] } },
    { text: 'Up high it was cool. Pip held hands with a million other drops, and together they made a brand new cloud.', alt: 'A new cloud forming high in the sky.', art: { kind: 'scene', sky: 'dawn', hero: '☁️', friends: ['💧', '💧', '💧'] } },
    { text: '"Home again," Pip yawned. "Tomorrow, let\u2019s take the long way home again."', alt: 'Pip sleeping in the cloud under the stars.', art: { kind: 'scene', sky: 'night', hero: '🌙', friends: ['☁️', '⭐', '💧'] } },
  ],
  talkAboutIt: [
    'Where did Pip go after the leaf?',
    'Where does the water in your sink come from?',
    'Can you draw Pip\u2019s whole trip as a circle?',
  ],
}
