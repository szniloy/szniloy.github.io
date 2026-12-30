/* =====================================================================
   PROJECT DEMOS — SETTINGS (the only file you need to edit)

   Click a project card to open a popup with a live
   prototype, a video walkthrough, or a Figma / web prototype.

   ► HOW TO ADD A DEMO TO ANY PROJECT (current or future)
     1. In the PROJECTS section, give the card a key:
          <div class="proj-card reveal" data-demo="myapp" style="...">
     2. Add an entry with the SAME key to PROJECT_DEMOS below.
        Pick ONE type:

        VIDEO (screen recording of the app, portrait, .mp4):
          myapp: {
            type:'video',
            src:'resources/videos/myapp.mp4',   // put the file in resources/videos/
            name:'My App', tagline:'Short line. <em>Highlighted part.</em>',
            about:'One or two sentences about the app.',
            logo:'🚀', accent:'#7C6CFF',
            repo:'https://github.com/szniloy/myapp',
            chapters:[['Home',0],['Checkout',12]]   // optional: [label, second]
          },

        FIGMA PROTOTYPE (or any web link, e.g. Figma Make, appetize.io):
          myapp: {
            type:'embed',
            src:'https://www.figma.com/proto/XXXX/...',   // Figma share link, or a local
                                                         // prototype: 'resources/prototypes/myapp/index.html'
            name:'My App', tagline:'...', about:'...', logo:'🚀', accent:'#7C6CFF', repo:'...'
          },
          Tip: in Figma set the prototype device to "None" so it fills the phone.

        FULL WEB APP (like Rondo, Tautline, Daylong and Filmglade: its own folder in resources/prototypes/):
          myapp: { type:'app', src:'resources/prototypes/myapp/index.html', name:'...', ... }

        BUILT-IN CODED PROTOTYPE (already made: 'food'):
          myapp: { type:'prototype', prototype:'food', name:'...', ... }

     3. Leave src:'' to hide the popup until the video/link is ready.
        The card then behaves exactly like a normal card.
   ===================================================================== */
const BOOK_CALL_URL = 'https://cal.com/mdniloydev/15min';

const PROJECT_DEMOS = {
  rondo: {
    type:'app', src:'resources/prototypes/rondo/index.html', bg:'#F0BE45',
    name:'Rondo', tagline:'Spin the table. <em>Ring for dinner.</em>',
    about:'Version 2 of my Restaurant App, with a new name, a new look and a new way to order. Spin the table to choose a dish, tap out what you don\'t want, ring the bell to order, or book a table. It is a demo, so nothing you type is sent or saved.',
    logo:'🛎️', accent:'#F5C94A', meta:['Version 2','32 screens'],
    repo:'https://github.com/szniloy/rondo-food-app-v2'
  },
  tautline: {
    type:'app', src:'resources/prototypes/tautline/index.html', bg:'#E2738F',
    name:'Tautline', tagline:'Every chat <em>is a cord.</em>',
    about:'A 3D chat app for the people you talk to most. Your closest five hang at the top as cords, and a knot means something is unread. Pull a cord to open the chat, send a voice note, start a group, make a call, then design your own cord and wall. It is a demo, so the people are made up and nothing you type is sent.',
    logo:'<svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="#FFF4E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4v7a7 7 0 0 0 14 0V4M12 18v3"/></svg>', accent:'#E2738F', meta:['87 screens'],
    repo:'https://github.com/szniloy/app_chat'   // ← change to the Tautline repo when its code is uploaded
  },
  books: {
    type:'video', src:'',// ← add e.g. 'resources/videos/book-store.mp4'
    name:'Book Store', tagline:'Where stories <em>come to life.</em>',
    about:'Catalog browsing, book details, cart and checkout, recorded on a real device.',
    logo:'📚', accent:'#F7931E', repo:'https://github.com/szniloy/book_store_app',
    chapters:[['Home & discovery',0],['Book details',8],['Start reading',16]]
  },
  daylong: {
    type:'app', src:'resources/prototypes/daylong/index.html', bg:'#A9CFEC',
    name:'Daylong', tagline:'Live a day in a home <em>before you buy it.</em>',
    about:'A 3D real estate app for home buyers. Turn the home with your finger, drag the sun to change the time, hear how loud each room gets, place your own sofa, then book a visit, make an offer and follow it to the keys. It is a demo, so nothing you type is sent and no money moves.',
    logo:'🏡', accent:'#8FC0EA', meta:['71 screens'],
    repo:'https://github.com/szniloy/daylong-real-estate-app'
  },
  filmglade: {
    type:'app', src:'resources/prototypes/filmglade/index.html', bg:'#0B2226',
    name:'Filmglade', tagline:'Don\'t scroll for a film. <em>Step inside one.</em>',
    about:'A 3D streaming app for movies and web series. Every title is a live 3D world, not a flat thumbnail. Swipe to travel between them, pick an episode without leaving the player, save a seat for a friend in a 3D cinema, or tell it when you want to be asleep. It is a demo, so the films are made up, no money moves and nothing you type is sent.',
    logo:'<svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="#0B2226" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11a8 8 0 0 1 16 0v9"/><path d="M10 10.500v6l5-3z" fill="#0B2226"/></svg>', accent:'#7FD1CC', meta:['37 screens'],
    repo:''   // ← add the Filmglade repo when its code is uploaded
  },
  coffee: {
    type:'video', src:'resources/videos/stampuccino-app.mp4',
    name:'Stampuccino', tagline:'Coffee ordering &amp; <em>loyalty app.</em>',
    about:'Order ahead, customise every drink, pay in seconds and collect a stamp with every sip. The app also has a loyalty card, a stamp card and a profile page.',
    logo:'☕', accent:'#E08A3C', repo:'',
    chapters:[['Onboarding',0],['Sign in',6],['Home',9],['Menu',12],['Drink details',15],['Cart',24],['Checkout',30],['Loyalty &amp; stamp card',45],['Profile',54]]
  },
};
