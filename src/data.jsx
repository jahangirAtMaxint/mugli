// All the silly content for the page lives here, so components stay tidy.

export const muggleJokes = [
  "Is this a wand? No, it's a duck. 🦆",
  'I once flew! (On an aeroplane.) ✈️',
  'My spell for toast: press lever. 🍞',
  "Quack! (That's my only spell.)",
  'Accio sandwich! …no? Fridge it is. 🥪',
  'I can make light appear! *flicks switch* 💡',
  'Why did the Muggle bring a ladder? To reach the higher Wi-Fi. 📶',
  "My owl is called 'email'. It never gets lost. Mostly. 📧",
  "What's a Muggle's favourite potion? A nice cup of tea. ☕",
  'I apparated to work today! (Bus. It was the bus.) 🚌',
  "My duck says wands are just fancy chopsticks. 🥢",
  "Knock knock. Who's there? Not an owl. We have doorbells. 🔔",
  'I turned water into ice! Freezer. Took four hours. 🧊',
  "Why don't Muggles play hide and seek with wizards? Too much invisibility. 🙈",
];

export const inventions = [
  {
    name: 'The Fellytone',
    aka: 'a.k.a. "telephone"',
    color: '#7a1f2b',
    sticker: { text: 'MUST SEE', color: '#7a1f2b' },
    icon: 'phone',
    text: (
      <>
        You shout numbers at it and a distant relative's voice comes out. No owls were harmed.
        Must be held <em>very close</em> to the ear, or so we're told.
      </>
    ),
    confusion: '🌀🌀🌀🌀🌀',
  },
  {
    name: 'Eckeltricity',
    aka: 'a.k.a. "electricity"',
    color: '#14224d',
    icon: 'bolt',
    text: (
      <>
        Invisible lightning that lives in the walls and powers everything. Muggles keep it in
        tiny holes and simply <em>trust</em> it. Absolutely bonkers.
      </>
    ),
    confusion: '🌀🌀🌀🌀',
  },
  {
    name: 'The Rubber Duck',
    aka: 'a.k.a. "rubber duck"',
    color: '#7a1f2b',
    sticker: { text: 'FAN FAVE', color: '#14224d' },
    icon: 'duck',
    text: (
      <>
        Its true purpose remains one of history's great mysteries. Leading theories: bath-time
        guardian, tiny yellow oracle, or extremely quiet pet.
      </>
    ),
    confusion: '🌀🌀🌀🌀🌀🌀 (off the chart)',
  },
  {
    name: 'The Escalator',
    aka: 'a.k.a. "moving stairs (that behave)"',
    color: '#14224d',
    icon: 'stairs',
    text: (
      <>
        Like our staircases, except they go where you actually want, every single time.
        Frankly, a little suspicious.
      </>
    ),
    confusion: '🌀🌀🌀',
  },
  {
    name: 'Plug Sockets',
    aka: 'a.k.a. "the little faces in the wall"',
    color: '#7a1f2b',
    icon: 'socket',
    text: (
      <>
        A tiny, surprised face that feeds Eckeltricity to toasters. Do <strong>not</strong> poke
        it with your wand. (Or a fork. Ask us how we know.)
      </>
    ),
    confusion: '🌀🌀🌀🌀',
  },
];

export const spells = [
  'Abraca-dabbly-doo',
  'Toastus Maximus',
  'Wi-Fi-endium Leviosa',
  'Bibbidi-Beep-Boop',
];

export const spellOutcomes = [
  (s) => `You shouted "${s}"… a pigeon looked at you. That's it.`,
  (s) => `"${s}"! …The wand made a small, sad squeak.`,
  (s) => `You cast "${s}". Somewhere, a kettle boiled. Unrelated.`,
  (s) => `"${s}"!!! Nothing happened, but you looked very confident.`,
];

export const reviews = [
  {
    stars: '★★★★★',
    text: 'I put a coin in the slot of a "vending machine" and a crisp packet fell out. I\'ve been doing it all week. I now own 214 crisp packets and zero regrets.',
    name: 'Barnaby Fizzlewick',
    role: 'Retired Cauldron Inspector',
    avatar: 'barnaby',
  },
  {
    stars: '★★★★☆',
    text: 'Lost one star because the "remote control" doesn\'t control anything remotely interesting. Did, however, change the picture-box 600 times. Glorious.',
    name: 'Prudence Wobblebottom',
    role: 'Professional Broom Polisher',
    avatar: 'prudence',
  },
  {
    stars: '★★★★★',
    text: 'A Muggle showed me a "microwave". You put cold soup in a box, it hums for two minutes and becomes hot soup. No incantation! I cried. Then I burnt my tongue.',
    name: 'Sir Grumbleton Hootsworth',
    role: 'Owl Post Manager (Worried)',
    avatar: 'grumbleton',
  },
];

export const perks = [
  '🍞 Unlimited toast',
  '🛗 Lifetime escalator access',
  '🦆 One (1) rubber duck',
  '📞 Free Fellytone calls*',
];

export const joinMessages = [
  'Welcome aboard! Your rubber duck is on its way (by regular post, not owl). 🦆',
  "You're already a member. You've always been a member. 🧑‍🤝‍🧑",
  'Signed up AGAIN? Bonus toast unlocked! 🍞🍞',
  "Okay okay, you're very enthusiastic. We love that. 💖",
];
