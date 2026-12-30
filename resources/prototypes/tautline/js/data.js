// People, groups and conversations used in the app.
const one = (a, b, pat, shape, tone, metal) => ({ cords: [[a, b, pat]], shape, tone, metal });

export const ME = { id: 'me', name: 'Noor Haddad', first: 'You', note: 311, user: 'noor', phone: '+44 7700 900 146', bio: 'Slow replies, long voice notes.', photo: '', design: one('#1F4FE0', '#FFFFFF', 'spiral', 'ball', '#FFFFFF') };

export const PEOPLE = {
  maya: { name: 'Maya Okafor', photo: 'img/p-maya.webp', first: 'Maya', phone: '+44 7700 900 381', bio: 'Flat hunting. Send help.', on: 'Online', note: 329.6, design: one('#E8341C', '#FFF1DC', 'fleck', 'ball', '#FFF1DC'), words: ['harbour', 'lemon', 'forty', 'slate'] },
  mum: { name: 'Mum', photo: 'img/p-mum.webp', first: 'Mum', phone: '+44 7700 900 102', bio: 'Call me when you are home', on: 'Last seen 9:12', note: 293.7, design: one('#F5B816', '#FFFFFF', 'check', 'pill', '#1F4FE0'), words: ['kettle', 'north', 'violet', 'eleven'] },
  theo: { name: 'Theo Lindqvist', photo: 'img/p-theo.webp', first: 'Theo', phone: '+46 70 555 0142', bio: 'In the studio until six', on: 'Last seen yesterday', note: 392, design: one('#0E8A5F', '#F7A8C4', 'half', 'stack', '#F7A8C4'), words: ['paper', 'comet', 'olive', 'nine'] },
  jonah: { name: 'Jonah Reyes', photo: 'img/p-jonah.webp', first: 'Jonah', phone: '+1 512 555 0177', bio: 'It is a good hat', on: 'Online', note: 246.9, design: one('#1A1A22', '#FF7A1A', 'spiral', 'ring', '#FF7A1A'), words: ['anchor', 'pepper', 'sixty', 'birch'] },
  elif: { name: 'Elif Demir', photo: 'img/p-elif.webp', first: 'Elif', phone: '+90 532 555 0119', bio: 'Window seat, always', on: 'Online', note: 440, design: one('#F28BB4', '#7A1230', 'fleck', 'drop', '#7A1230'), words: ['marble', 'fig', 'thirty', 'ferry'] },
  sam: { name: 'Sam Whitlock', first: 'Sam', phone: '+44 7700 900 265', bio: 'Left back, mostly bench', on: 'Last seen 8:40', note: 349.2, design: one('#9BD8E8', '#12305A', 'check', 'bell', '', 1), words: ['tunnel', 'mint', 'seven', 'cedar'] },
  priya: { name: 'Priya Nair', first: 'Priya', phone: '+44 7700 900 733', bio: 'Two monitors, no plants', on: 'Last seen Monday', note: 261.6, design: one('#5B2A86', '#F5B816', 'fleck', 'stack', '#F5B816'), words: ['window', 'salt', 'twelve', 'raven'] },
};
export const GROUPS = {
  lisbon: { name: 'Lisbon in May', tag: 'Lisbon', of: ['jonah', 'elif', 'maya', 'me'], note: 196, bio: '14 to 18 May', shape: 'bell', metal: 1 },
  football: { name: 'Sunday football', tag: 'Football', of: ['sam', 'theo', 'jonah', 'me'], note: 220, bio: 'Hackney Marshes, 10:00', shape: 'ball', tone: '#F4F4F0' },
};

export const RAIL = ['maya', 'lisbon', 'mum', 'theo', 'jonah'];
export const LIST = [
  ['maya', '9:38', 2], ['lisbon', '9:31', 48], ['mum', '9:12', 1], ['football', '8:40', 0], ['me', 'Yesterday', 0], ['theo', 'Yesterday', 0], ['jonah', 'Yesterday', 0], ['elif', 'Monday', 0], ['priya', 'Sunday', 0], ['sam', '12 Dec', 0],
];

let n = 0;
const m = (from, t, time, x = {}) => ({ id: 'm' + ++n, from, t, time, ...x });
export const CHATS = {
  maya: [
    { day: 'Yesterday' },
    m('me', 'Any luck with the agent?', '18:02', { seen: 1 }),
    m('maya', 'Two viewings booked. One of them has a bath, so I am already biased.', '18:10'),
    m('me', 'A bath is worth £50 a month. Science.', '18:11', { seen: 1, react: '😂' }),
    { day: 'Today' },
    m('maya', 'Ok. I have seen it. The flat on Harbour Street.', '9:20'),
    m('maya', 'Morning light in the front room', '9:21', { img: 'flat' }),
    m('me', 'Oh wow. How loud is the road?', '9:24', { seen: 1 }),
    m('maya', '', '9:27', { voice: 14, words: 'So I stood there for ten minutes with the window open and honestly you hear birds, and then one bus, and then birds again.' }),
    m('me', 'Birds and one bus. I can live with that.', '9:30', { seen: 1, react: '❤️' }),
    m('maya', 'They need an answer by Friday though', '9:37', { tie: 'Tell Maya yes or no on the flat' }),
    m('maya', 'Can you send me your payslips tonight?', '9:38', { tie: 'Send Maya my payslips' }),
  ],
  lisbon: [
    { day: 'Today' },
    m('jonah', 'Booked it. The house with the pond.', '8:52', { img: 'house', who: 1 }),
    m('jonah', '€112 each, pay me whenever', '8:52', { who: 1 }),
    m('elif', 'JONAH. It has a pond.', '8:54', { who: 1, react: '🔥' }),
    m('maya', 'So we are locked in, 14 to 18 May?', '8:57', { who: 1 }),
    m('elif', 'Locked in. Flights are up tomorrow, I will book for everyone.', '9:03', { who: 1 }),
    m('elif', 'Noor, window or aisle?', '9:04', { who: 1 }),
    m('jonah', 'I am bringing the hat', '9:15', { who: 1 }),
    m('maya', 'Please do not bring the hat', '9:16', { who: 1 }),
    m('jonah', 'The hat is non negotiable', '9:31', { who: 1 }),
  ],
  mum: [
    { day: 'Today' },
    m('mum', 'Morning love. Did you book the train?', '9:05'),
    m('me', 'Doing it at lunch, promise', '9:08', { seen: 1 }),
    m('mum', 'Call me tonight, your aunt has news', '9:12'),
  ],
  theo: [
    { day: 'Yesterday' },
    m('theo', 'Studio is free on Saturday if you want to print the poster', '16:20'),
    m('me', 'Yes please. Is noon ok?', '16:32', { seen: 1 }),
    m('theo', 'Noon is perfect. Bring paper.', '16:33'),
  ],
  jonah: [
    { day: 'Yesterday' },
    m('me', 'Is the hat a joke or a plan?', '20:14', { seen: 1 }),
    m('jonah', 'It is a lifestyle', '20:15'),
  ],
  football: [
    { day: 'Today' },
    m('sam', 'We have nine. Need two more for Sunday.', '8:31', { who: 1 }),
    m('theo', 'I am in', '8:34', { who: 1 }),
    m('me', 'In. I will bring the pump on Sunday.', '8:36', { seen: 1 }),
    m('sam', 'What time should we start?', '8:38', { who: 1, poll: [{ t: '10:00', v: ['sam', 'theo'] }, { t: '11:00', v: ['jonah'] }] }),
    m('sam', 'Ten people now. Someone wake Jonah up.', '8:40', { who: 1 }),
  ],
  elif: [{ day: 'Monday' }, m('elif', 'Found your scarf. It lives with me now.', '14:02'), m('me', 'Treat it well', '14:20', { seen: 1 })],
  me: [
    { day: 'Monday' },
    m('me', 'Harbour Street listing: https://tautline.example/harbour-street', '20:14'),
    m('me', 'Plumber, ask for Dee: 020 7946 0958', '20:31'),
    { day: 'Yesterday' },
    m('me', '', '12:06', { file: { n: 'Payslips Oct to Dec.pdf', s: '1.4 MB' } }),
    m('me', 'Kofi prints posters, Theo swears by him: +44 7700 900 617', '16:40'),
    m('me', 'Wi-Fi at the studio: paper-lantern-9', '16:42'),
  ],
  priya: [{ day: 'Sunday' }, m('priya', 'Slides are in the folder. You are first on Thursday.', '19:44'), m('me', 'Thank you, you are the best', '19:50', { seen: 1 }), m('me', 'Can you check the last slide when you have a second?', '19:55', { seen: 1, rush: 1, later: 'Saw it, will answer tomorrow' })],
  sam: [{ day: '12 December' }, m('me', 'Good game, how is the knee?', '13:10', { seen: 1 }), m('sam', 'Bigger than the other one', '13:31')],
};
export const KNOTS = [
  { id: 'k1', text: 'Call Mum, your aunt has news', who: 'mum', when: 'Tonight, 19:00', group: 'Today' },
  { id: 'k2', text: 'Take paper to the studio', who: 'theo', when: 'Saturday, 11:30', group: 'This week' },
  { id: 'k3', text: 'Bring the pump', who: 'football', when: 'Sunday, 9:15', group: 'This week' },
];
export const CALLS = [
  ['mum', 'You called', 'Yesterday, 21:04', '18 min'], ['maya', 'Missed', 'Yesterday, 17:40', ''], ['theo', 'Called you', 'Monday, 12:15', '6 min'], ['lisbon', 'Group call', 'Sunday, 20:30', '41 min'], ['priya', 'You called', '18 Dec, 10:02', '3 min'],
];
// first match wins; the last line is what they say when nothing matches
export const REPLIES = {
  maya: [[/payslip|send|tonight/i, 'You are a hero. I will send everything over in one go.'], [/bus|loud|road|noise/i, 'One bus. I counted.'], [/yes|love|take|ok/i, 'Then I am telling them yes before someone else does.'], [/bath/i, 'The bath is huge. I did not lead with it because I wanted you to think I was serious.'], [/./, ['Agreed. I will ring the agent at lunch.', 'Ha. Ok, telling the agent exactly that.', 'Noted. Also, there is a tiny balcony.']]],
  mum: [[/call|ring/i, 'Lovely. After seven, I have choir.'], [/train|book|ticket/i, 'Get the early one, it is cheaper.'], [/news|aunt/i, 'Not over text!'], [/./, ['Have you eaten?', 'All right love. Wear a coat.']]],
  lisbon: [[/window|aisle/i, 'Done, you are in 14A next to me.', 'elif'], [/hat/i, 'The hat has its own seat.', 'jonah'], [/pay|112|money/i, 'No rush, honestly.', 'jonah'], [/./, ['Yes to all of that.', 'I am so ready for this.'], 'maya']],
  football: [[/./, ['Good. Kick off is ten sharp.', 'Legend.'], 'sam']],
  theo: [[/./, ['Sounds good. The kettle will be on.', 'Perfect.']]],
  jonah: [[/./, ['Respect the hat.', 'Ha, fair.']]],
  _: [[/./, ['Got it.', 'Sounds good to me.', 'Ha, yes.']]],
};

// demo pictures for the profile photo gallery
export const PHOTOS = [['p-g1', 'Portrait, long hair'], ['p-g2', 'Portrait, short hair'], ['p-g3', 'Portrait, curls and glasses'], ['p-g4', 'Portrait, top bun'], ['cat', 'Cat'], ['coffee', 'Coffee'], ['rocket', 'Rocket at dusk'], ['stars', 'Stars']].map(([f, l]) => [`img/${f}.webp`, l]);
export const SPOTS = [['Harbour Street Bakery', 300, 330], ['Lido Park', 610, 250], ['Lock Bridge', 455, 470], ['Mill Yard Studio', 200, 590], ['Old Market Hall', 690, 610], ['Canal Café', 520, 700]];
