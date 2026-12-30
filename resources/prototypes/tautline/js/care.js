// Small answers to real chat problems: left on read, forgotten replies, wrong sends, and people pretending to be family.
export function care(c) {
  const { S, $, $$, esc, I, ib, bar, btn, row, tog, av, who, short, isG, PEOPLE, CHATS, LIST, KNOTS, ME, VIEW, SHEET, ACT, FLOWS, SPECIAL, REQUESTS, go, back, redraw, home, shut, sheet, toast, pluck, buzz, note, tagOf, drawMsgs, dropChat } = c;
  S.kt = 'knots'; S.fam = ''; S.set.undo = true;
  const lastOf = id => CHATS[id]?.filter(m => !m.day).at(-1), asks = t => /\?|^(please|call|send|tell|bring)\b|\b(can|could|will|would) you\b/i.test(t || '');

  /* loose ends: who is waiting for you, and who you are waiting for. Worked out on the phone. */
  const loose = () => {
    const you = [], them = [];
    for (const [id] of LIST) {
      if (id === 'me' || S.clock[id] || !CHATS[id]) continue; const l = CHATS[id].filter(m => !m.day), mine = l.findLastIndex(m => m.from === 'me');
      if (isG(id)) { const name = ME.name.split(' ')[0].toLowerCase(), m = l.slice(mine + 1).findLast(x => asks(x.t) && x.t.toLowerCase().includes(name)); if (m && !m.saw) you.push([id, m]); continue; }
      const m = l.at(-1); if (!m || m.sched) continue; if (m.from !== 'me') { if (asks(m.t) && !m.saw) you.push([id, m]); } else if (asks(m.t)) them.push([id, m]);
    }
    return { you, them };
  };
  const knotsHtml = VIEW.knots.html;
  VIEW.knots.html = () => {
    const n = loose().you.length, seg = `<div class="seg still kseg">${[['knots', 'Knots'], ['loose', `Loose ends${n ? ' ' + n : ''}`]].map(([k, l]) => `<button data-a="ktab:${k}" aria-pressed="${S.kt === k}">${l}</button>`).join('')}</div>`;
    if (S.kt === 'knots') return knotsHtml().replace('</h1>', '</h1>' + seg.replace('kseg"', 'kseg" style="margin-left:58px"'));
    const { you, them } = loose(), it = (id, m, w) => `<div class="lcard"><button data-a="open:${id}" class="lt">${av(m.from === 'me' ? id : m.from, 46)}<span class="g"><span class="b el">${esc(who(id).name)}</span><span class="lab" style="opacity:.75">${w ? m.later || `Asked at ${m.time}` : m.time}</span></span></button><p>${esc(m.t)}</p><div class="seg">${w ? `<button data-a="nudge:${id}">Give a gentle tug</button>` : `<button data-a="open:${id}" aria-pressed="true">Answer</button><button data-a="sawm:${id}:${m.id}">I saw it</button>`}</div></div>`;
    return `<div class="body wallt" style="padding:calc(var(--top) + 6px) 16px calc(var(--bot) + 96px) 78px"><h1 class="title still" style="font-size:34px">Knots</h1>${seg}${you.length ? `<h2 class="grp" style="margin-top:4px">Waiting for you</h2>${you.map(([i, m]) => it(i, m)).join('')}` : '<h2 class="title" style="padding:26px 0 8px">You owe nobody a reply</h2><p>Questions people ask you show up here if you have not answered yet.</p>'}${them.length ? `<h2 class="grp">You are waiting for</h2>${them.map(([i, m]) => it(i, m, 1)).join('')}` : ''}<p class="lab" style="padding-top:10px;opacity:.8">Found on your phone. We never see it.</p></div>`;
  };

  /* I saw it, not now */
  SHEET.saw = () => `<h2 class="title">I saw it, not now</h2><p class="mut" style="padding:4px 0 8px">They get a small note instead of silence, and you get a knot so you do not forget.</p>${[['Tonight', 'tonight', 'Tonight, 19:00'], ['Tomorrow', 'tomorrow', 'Tomorrow, 9:00'], ['When I can', 'when I can', '']].map(([l, w, k]) => row(`sawit:${w}:${k.replace(':', '.')}`, k ? 'timer' : 'eye', l, k ? 'We remind you ' + k[0].toLowerCase() + k.slice(1) : 'No reminder', '')).join('')}`;
  const pickm = () => (CHATS[S.sawc] || []).find(m => m.id === S.sawid);
  Object.assign(ACT, {
    ktab: k => { S.kt = k; redraw(); }, saw: () => { S.sawc = S.arg; S.sawid = S.sel; sheet('saw'); }, sawm: (id, m) => { S.sawc = id; S.sawid = m; sheet('saw'); },
    sawit: (w, k) => { const m = pickm(), id = S.sawc; m.saw = w; if (k) KNOTS.push({ id: 's' + m.id, text: `Answer ${isG(id) ? short(m.from) + ' in ' + tagOf(id) : short(id)}`, who: id, when: k.replace('.', ':'), group: /^Tonight/.test(k) ? 'Today' : 'This week' }); shut(); if (S.at === 'chat') drawMsgs(); else redraw(); pluck(note(id), .1); buzz(8); toast(`${short(m.from)} knows you will answer ${w}`); },
    nudge: id => { const m = lastOf(id); m.later = 'Tugged just now'; redraw(); pluck(note(id), .13, 1.5); buzz([10, 40, 10]); toast(`One quiet tug sent to ${short(id)}`); },
    norush: () => { const v = $('#tx')?.value.trim() || S.draft; shut(); if (!v) return; S.draft = ''; c.send(v, { rush: 1 }); c.recmp(); },
    undo: id => { const l = CHATS[S.arg], i = l.findIndex(m => m.id === id), m = l[i]; if (!m?.un) return; clearTimeout(m.un); l.splice(i, 1); S.draft = m.t || ''; drawMsgs(); c.recmp(); toast('Taken back. It never left your phone.'); buzz(10); },
  });
  const later = SHEET.later; SHEET.later = () => row('norush', 'bell', 'Send with no rush', 'Arrives silently. They feel no pressure to answer.', '') + later();
  // three seconds before anything really leaves
  S.holdSend = (chat, m, then) => { if (!S.set.undo || chat === 'me') return then(); m.un = setTimeout(() => { m.un = 0; if (S.at === 'chat' && S.arg === chat) drawMsgs(); then(); }, 3000); if (S.at === 'chat' && S.arg === chat) drawMsgs(m.id); };

  /* someone says they are family, from a new number */
  REQUESTS.fake = { name: '+44 7700 900 844', first: 'This number', phone: '+44 7700 900 844', bio: '', on: '', note: 233, risk: 'maya', design: { cords: [['#6B7280', '#B9BDC4', 'dash']], shape: 'ball', tone: '#6B7280' }, words: [], via: 'Not in your contacts', t: 'Hi it is Maya, I dropped my phone in the sink. This is my new number, save it. Can you send £280 today? I will explain later' };
  S.req = ['daniel', 'fake'];
  const reqs = VIEW.requests.html;
  VIEW.requests.html = () => { let h = reqs(); if (S.req.includes('fake')) { const i = h.indexOf(esc(REQUESTS.fake.t)), a = h.lastIndexOf('<div class="rqc">', i), z = h.indexOf('</div></div>', i) + 12; h = h.slice(0, a) + `<div class="rqc risk"><div class="rhead">${I.flag}<span>This may be a scam</span></div><div style="display:flex;gap:14px;align-items:center">${av('fake', 56)}<span class="g"><span class="b" style="font-size:18px">${REQUESTS.fake.name}</span><br><span class="lab mut">Not in your contacts</span></span></div><p style="padding:12px 0">${esc(REQUESTS.fake.t)}</p><ul>${['Says they are Maya, but Maya has another number', 'Asks for money, and fast', 'Tells you to save a new number'].map(t => `<li>${t}</li>`).join('')}</ul>${btn('askword', 'Ask for the family word')}<div class="seg" style="margin-top:8px"><button data-a="refuse:fake">Delete</button><button data-a="blockq:fake">Block and report</button></div></div>` + h.slice(z); } return h.replaceAll('data-a="ask:report"', 'data-a="blockq:daniel"'); };
  VIEW.famword = { cls: 'solid', html: () => `${bar('Family word')}<div class="body"><h2 class="title" style="padding:6px 0 8px">One word only your people know</h2><p class="mut" style="padding-bottom:16px">Voices and photos can be faked. A word you agreed on in person cannot. If someone writes from a new number, ask for it.</p><label class="lab b" for="fw">Your word</label><input class="inp" id="fw" maxlength="24" autocomplete="off" style="margin:6px 0 10px" value="${esc(S.fam)}"><p class="lab mut" style="padding-bottom:18px">Tell them out loud, never in a chat. It stays on this phone.</p>${btn('savefam', S.fam ? 'Change the word' : 'Keep this word')}</div>` };
  VIEW.famask = { cls: 'solid', html: () => `${bar('Checking')}<div class="body"><div class="fchat"><div class="m me"><span class="bub">Before anything else, what is our family word?</span></div>${S.fk > 0 ? '<div class="m"><span class="bub">What word?? I forgot. Please hurry I really need it</span></div>' : '<div class="typing" style="color:var(--mut)">+44 7700 900 844 is typing</div>'}</div>${S.fk > 1 ? `<div class="rqc risk" style="margin-top:18px"><div class="rhead">${I.flag}<span>That is not your word</span></div><p style="padding-bottom:14px">Do not send money or codes. Call Maya on the number you already have.</p>${btn('call:maya', 'Call the real Maya')}<div style="height:8px"></div>${btn('blockq:fake', 'Block and report', 's')}</div>` : ''}</div>`, on: () => { if (S.fk) return; setTimeout(() => { if (S.at !== 'famask') return; S.fk = 1; redraw(); pluck(233, .1); setTimeout(() => { if (S.at !== 'famask') return; S.fk = 2; redraw(); buzz([40, 60, 40]); }, 1500); }, 2000); } };
  Object.assign(ACT, {
    askword: () => { if (!S.fam) { S.famNext = 1; go('famword'); return toast('Choose your family word first'); } S.fk = 0; go('famask'); },
    savefam: () => { const v = $('#fw').value.trim(); if (v.length < 3) { $('#fw').focus(); return toast('Use three letters or more'); } S.fam = v; if (S.famNext) { S.famNext = 0; S.stack.pop(); S.at = ''; S.stack.push(['requests', null]); S.fk = 0; return go('famask'); } back(); toast('Kept on this phone'); },
    blockq: id => { S.blocked.push(REQUESTS[id].name); S.req = S.req.filter(x => x !== id); if (S.at === 'famask') back(); redraw(); toast('Blocked and reported'); },
  });
  const sec = VIEW.security.html; VIEW.security.html = () => sec().replace('<h2 class="grp">Locked chats', `${row('go:famword', 'people', 'Family word', S.fam ? 'Set' : 'Catches people pretending to be family')}<h2 class="grp">Locked chats`);
  const prv = VIEW.privacy.html; VIEW.privacy.html = () => prv().replace('<button class="row" role="switch" aria-checked="' + !!S.set.on, tog('undo', 'Three seconds to undo', 'A message waits before it leaves your phone') + '<button class="row" role="switch" aria-checked="' + !!S.set.on);

  FLOWS.push(['Only in Tautline', [['loose', 'Loose ends'], ['saw', 'I saw it, not now'], ['scam', 'Scam warning'], ['famword', 'Family word'], ['famask', 'Checking a stranger']]]);
  Object.assign(SPECIAL, { knots: ['knots', null, () => ACT.ktab('knots')], loose: ['knots', null, () => ACT.ktab('loose')], saw: ['chat', 'maya', () => { S.sel = CHATS.maya.findLast(m => m.from === 'maya' && m.t).id; ACT.saw(); }], scam: ['requests', null], famask: ['famask', null] });
}
