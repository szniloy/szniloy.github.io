// Encryption, as people meet it: the note in every chat, a plain explanation, locked chats, locked backups.
export function secure(c) {
  const { S, $, $$, esc, I, ib, bar, btn, row, tog, card, av, who, short, isG, GROUPS, CHATS, ME, VIEW, SHEET, ACT, FLOWS, SPECIAL, go, back, redraw, home, shut, toast, pluck, buzz, tagOf, pad } = c;
  S.clock = {}; S.bkey = ''; S.set.keys = true; S.changed = { sam: 1 };
  const solid = (t, h, on) => ({ cls: 'solid', html: () => `${bar(t)}<div class="body">${h()}</div>`, on });

  const people = id => id === 'me' ? 'only you' : isG(id) ? 'only the people in this group' : `only you and ${short(id)}`;
  VIEW.sealed = {
    cls: 'solid', html: () => { const id = S.arg; return `${bar('Encryption')}<div class="body"><div class="sealp">${av('me', 64)}<span class="wire">${I.lock}</span>${id === 'me' ? `<span class="noav big" style="width:64px;height:64px">${I.device}</span>` : av(id, 64)}</div><h2 class="title" style="text-align:center;padding:14px 0 8px">Locked end to end</h2><p class="mut" style="text-align:center;padding-bottom:20px">Messages, photos, files, calls and places are locked on your phone and opened on theirs. In this chat, ${esc(people(id))} can read them. Not even we can. It is always on, so there is nothing to set up.</p>
      ${id === 'me' || isG(id) ? '' : row('go:safety:' + id, 'check', 'Safety check', S['v' + id] ? 'Checked today' : `Compare four words with ${esc(short(id))}`)}${row('go:security', 'lock', 'All security settings', 'Key alerts, locked chats, locked backup')}</div>`; },
  };
  VIEW.security = solid('Security', () => { const lk = Object.keys(S.clock); return `<div class="seab">${I.lock}<div><div class="b" style="font-size:19px;line-height:1.2">Every chat is locked</div><p class="lab" style="opacity:.8;padding-top:4px">Always on. There is no switch, because nobody should have to remember one.</p></div></div>
    <div style="height:8px"></div>${tog('keys', 'Tell me when a key changes', 'It happens when someone gets a new phone')}${row('go:bklock', 'cloud', 'Lock my backup', S.bkey ? `On, with ${S.bkey === 'pass' ? 'a password' : 'a 64-digit key'}` : 'Off')}${row('go:setpin:two', 'device', 'Sign-in PIN', S.two ? 'On' : 'Stops others using your number')}
    <h2 class="grp">Locked chats</h2>${lk.length ? lk.map(id => `<div class="row">${av(id, 46)}<span class="g b el">${esc(who(id).name)}</span><button class="btn t s" style="width:auto;padding:0 18px" data-a="unclock:${id}">Unlock</button></div>`).join('') : '<p class="mut">Hold any chat and choose Lock this chat. It then asks for your four digits, and its messages stay out of search and alerts.</p>'}
    <h2 class="grp">What we can still see</h2><p class="mut">Your number, when you were last online, and who a message is going to, because we have to deliver it. Never what is inside.</p>`; });
  const digits = () => Array.from(crypto.getRandomValues(new Uint8Array(64)), n => n % 10).join('').match(/.{4}/g);
  VIEW.bklock = solid('Lock my backup', () => S.bkey ? `<h2 class="title" style="padding:6px 0 8px">Your backup is locked</h2><p class="mut" style="padding-bottom:18px">It opens only with your ${S.bkey === 'pass' ? 'password' : '64-digit key'}. If you lose it, nobody can open the backup, not even us.</p>${btn('bkoff', 'Turn the lock off', 's')}`
    : S.bkm === 'key' ? `<h2 class="title" style="padding:6px 0 8px">Write these down</h2><p class="mut" style="padding-bottom:14px">Keep them somewhere safe and not on this phone.</p><div class="k64">${(S.k64 ||= digits()).map(d => `<span>${d}</span>`).join('')}</div><div style="height:14px"></div>${btn('bkkey', 'I wrote them down')}<div style="height:10px"></div>${btn('bkcopy', 'Copy the key', 's')}`
    : `<h2 class="title" style="padding:6px 0 8px">Choose a password</h2><p class="mut" style="padding-bottom:14px">You type it when you move to a new phone. We cannot reset it for you.</p><label class="lab b" for="b1">Password</label><input class="inp" id="b1" type="password" autocomplete="new-password" maxlength="40" style="margin:6px 0 12px"><label class="lab b" for="b2">Once more</label><input class="inp" id="b2" type="password" autocomplete="new-password" maxlength="40" style="margin:6px 0 16px">${btn('bkpass', 'Lock it')}<div style="height:10px"></div>${btn('bkm:key', 'Use a 64-digit key instead', 's')}`);
  VIEW.keychg = { cls: 'solid', html: () => { const id = S.arg; return `${bar('Key changed')}<div class="body"><div style="display:grid;justify-items:center;padding:8px 0 16px">${av(id, 110)}</div><h2 class="title" style="padding-bottom:8px">${esc(short(id))} has a new key</h2><p class="mut" style="padding-bottom:18px">This is normal when someone gets a new phone or installs the app again. Before you send anything private, compare the four words with ${esc(short(id))} on a call or in person.</p>${btn('go:safety:' + id, 'Compare the words')}<div style="height:10px"></div>${btn('keyok:' + id, 'I will do it later', 's')}</div>`; } };

  /* notes inside a chat */
  S.sealNote = id => `<button class="sealn" data-a="go:sealed:${id}">${I.lock}<span>${id === 'me' ? 'Locked. Only your own devices can open this.' : `Locked end to end. ${people(id)[0].toUpperCase() + people(id).slice(1)} can read this chat.`}</span></button>${S.changed[id] && S.set.keys ? `<button class="sealn" data-a="go:keychg:${id}">${I.device}<span>${esc(short(id))} has a new key. Tap to check it.</span></button>` : ''}`;

  /* chats behind your four digits */
  S.lockRow = id => row('clock:' + id, 'lock', S.clock[id] ? 'Unlock this chat' : 'Lock this chat', S.clock[id] ? '' : 'Asks for your four digits', '');
  const guard = f => id => { if (S.clock[id] && S.open1 !== id) { S.forChat = id; S.lockAt = ['chat', id]; if (S.sheet) shut(); return go('locked', id); } S.open1 = null; f(id); };
  Object.assign(ACT, {
    clock: id => { if (S.clock[id]) { return ACT.unclock(id); } if (!S.pin) { shut(); return go('setpin', 'chat-' + id); } S.clock[id] = 1; if (S.sheet) shut(); redraw(); toast(`${tagOf(id)} is locked`); buzz(12); },
    unclock: id => { S.forChat = id; S.lockAt = ['un', id]; if (S.sheet) shut(); go('locked', id); },
    keyok: id => { S.changed[id] = 0; back(); }, bkm: k => { S.bkm = k; redraw(); }, bkkey: () => { S.bkey = 'key'; S.k64 = null; S.bkm = ''; redraw(); toast('Backup locked'); }, bkoff: () => { S.bkey = ''; redraw(); toast('Lock removed'); },
    bkcopy: () => navigator.clipboard?.writeText(S.k64.join(' ')).then(() => toast('Copied. Paste it somewhere safe.'), () => toast('Your browser blocked copying')),
    bkpass: () => { const a = $('#b1').value, b = $('#b2').value; if (a.length < 8) { $('#b1').focus(); return toast('Use eight characters or more'); } if (a !== b) { $('#b2').focus(); return toast('The two do not match'); } S.bkey = 'pass'; redraw(); toast('Backup locked'); pluck(330, .1); },
  });
  const ver = ACT.verified; ACT.verified = () => { S.changed[S.arg] = 0; ver(); };

  FLOWS.push(['Encryption', [['sealed', 'Locked end to end'], ['security', 'Security'], ['bklock', 'Lock my backup'], ['keychg', 'Key changed'], ['lockchat', 'Lock a chat']]]);
  Object.assign(SPECIAL, { sealed: ['sealed', 'maya'], keychg: ['keychg', 'sam'], lockchat: ['home', null, () => { S.pid = 'priya'; c.sheet('hold'); }] });
  return guard;
}
