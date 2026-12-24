// The language this app teaches. Everything the engine (app.js) needs to know about Telugu is here.
//
// The pronunciation guide is made here from the Telugu script, so there is nothing to keep in step by hand:
//   a i u e o are short, ā ī ū ē ō long, held about twice as long; ai as in aisle, au as in cow;
//   a capital is said with the tongue curled back: T, D, N, L; t and d touch the back of the top teeth;
//   a doubled letter is held: tt, kk, mm; an h after a letter is a puff of air: kh, bh, th.
// Telugu is written as it is said, so the rules cover almost everything; the rest is in SAID.
(function () {
  const VIRAMA = '\u0C4D', SUNNA = '\u0C02';
  const CONS = {
    'క': 'k', 'ఖ': 'kh', 'గ': 'g', 'ఘ': 'gh', 'ఙ': 'ng', 'చ': 'ch', 'ఛ': 'chh', 'జ': 'j', 'ఝ': 'jh', 'ఞ': 'ny',
    'ట': 'T', 'ఠ': 'Th', 'డ': 'D', 'ఢ': 'Dh', 'ణ': 'N', 'త': 't', 'థ': 'th', 'ద': 'd', 'ధ': 'dh', 'న': 'n',
    'ప': 'p', 'ఫ': 'f', 'బ': 'b', 'భ': 'bh', 'మ': 'm', 'య': 'y', 'ర': 'r', 'ఱ': 'r', 'ల': 'l', 'ళ': 'L', 'వ': 'v',
    'శ': 'sh', 'ష': 'sh', 'స': 's', 'హ': 'h',
  };
  const VOWEL = { 'అ': 'a', 'ఆ': 'ā', 'ఇ': 'i', 'ఈ': 'ī', 'ఉ': 'u', 'ఊ': 'ū', 'ఋ': 'ru', 'ఎ': 'e', 'ఏ': 'ē', 'ఐ': 'ai', 'ఒ': 'o', 'ఓ': 'ō', 'ఔ': 'au' };
  const MATRA = { 'ా': 'ā', 'ి': 'i', 'ీ': 'ī', 'ు': 'u', 'ూ': 'ū', 'ృ': 'ru', 'ె': 'e', 'ే': 'ē', 'ై': 'ai', 'ొ': 'o', 'ో': 'ō', 'ౌ': 'au' };
  const LONG = new Set(['ā', 'ī', 'ū', 'ē', 'ō']);
  // Words not said the way the rules say: the first letters of a word (key), and how they are said. The
  // longest key that starts the word counts; the rest of the word follows the rules.
  const SAID = {
    'జ్ఞా': 'gnyā',
  };
  const SAID_KEYS = Object.keys(SAID).sort((a, b) => b.length - a.length);
  const NFC = s => s.normalize('NFC');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Telugu it comes from.
  //   { t: 'C', r: 'k', src, base } · { t: 'V', r: 'a', inherent, src }
  function segments(w) {
    const ch = [...NFC(w)], out = [];
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        const bare = ch[i + 1] === VIRAMA;                        // no vowel after it
        out.push({ t: 'C', r: CONS[c], src: bare ? c + VIRAMA : c, base: c });
        if (bare) i++;
        else if (ch[i + 1] in MATRA) { out.push({ t: 'V', r: MATRA[ch[i + 1]], src: ch[i + 1] }); i++; }
        else out.push({ t: 'V', r: 'a', inherent: true, src: '' });
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true });
      else if (c === SUNNA) {                                     // the nasal takes the place of what follows
        const n = ch[i + 1];
        const r = 'టఠడఢణ'.includes(n || ' ') ? 'N' : 'కఖగఘచఛజఝతథదధనసశష'.includes(n || ' ') ? 'n' : 'm';
        out.push({ t: 'C', r, src: c, base: c });
      } else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    out.forEach((s, i) => { if (s.base === 'చ' && (out[i + 1]?.base === 'చ' || out[i + 1]?.base === 'ఛ')) s.r = 'c'; });  // cch
    return out;
  }

  // One word in the guide's letters.
  function word(w) {
    const key = NFC(w);
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    const k = SAID_KEYS.find(k => key.startsWith(k) && !/^[\u0C3E-\u0C4D]/.test(key.slice(k.length)));
    const all = segments(key);
    if (!k) return all.map(s => s.r).join('');
    // the rest, said by the rules, with its place in the whole word
    let n = 0, at = 0;
    while (at < all.length && (n < k.length || !all[at].src)) n += all[at++].src.length;
    return SAID[k] + all.slice(at).map(s => s.r).join('');
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Telugu, text in the guide).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const vi = seg.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    // consonants between two vowels: one goes to the next syllable, the rest close the one before
    let k = 0;
    seg.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null || i === nextV - 1) groups[k].push(s); else groups[k - 1].push(s);
    });
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => s.src).join(''), text: g.map(s => s.r).join(''), long: LONG.has(v.r) };
    });
  }

  const LETTER = '\u0C01-\u0C63';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'te',
    bcp47: 'te-IN',
    name: 'Telugu',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Mohan and Shruti, until native
    // recordings replace them).
    speakers: { male: 'Ravi', female: 'Latha' },
    testPhrase: 'నమస్కారం! ఎలా ఉన్నారు?',
    // Anything that is not part of a word: Telugu letters and signs are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without punctuation or spaces.
    speechNorm: s => NFC(s).replace(/[\s.,!?…'"“”:;()—–-]/g, ''),
    syncUrl: 'https://learn-telugu-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (ఆ ా: the letter and its vowel sign).
    part(it, text) {
      const t = [...NFC(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFC(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFC(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) for (let j = 0; j < f.length; j++) marks[i + j] = true;
      }
      return marks;
    },

    // The Letters tab: the Telugu script.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', cons: 'letter', curl: 'letter', extra: 'letter', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Telugu letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFC(text).replace(WORD, word).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Telugu has no capitals).
    wordKey(text, from, to) {
      return NFC(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // What you say about yourself in Telugu is the same for a man and a woman; the forms are kept for names
    // ({m|f} the speaker's, {>m|f} the listener's).
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
