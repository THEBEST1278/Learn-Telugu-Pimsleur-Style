// Long and short vowels and the tricky sounds of Telugu, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Every Telugu vowel but ai and au comes short (a i u e o) and long (ā ī ū ē ō), and the length is part of
// the word: నెల nela is a month, నేల nēla the ground. The long ones are held about twice as long. The pages
// here draw a word syllable by syllable with its long vowels raised; a word with exactly one long vowel goes
// into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0C01-\u0C63]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('రేపు', null, 'tomorrow'), W('మూడు', null, 'three')], 2: [W('సరే', null, 'OK, all right'), W('ఇదే', null, 'this very one')], 3: [] },
      '3 syllables': { 1: [W('నాలుగు', null, 'four'), W('కూతురు', null, 'a daughter')], 2: [W('సహాయం', null, 'help'), W('ప్రయాణం', null, 'a journey')], 3: [W('ఎవరో', null, 'someone'), W('నిజమే', null, 'it is true')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'nela', title: 'నెల, నేల', note: 'nela, short: a month. nēla, long: the ground. Hold the long one about twice as long.', words: [W('నెల', null, 'a month'), W('నేల', null, 'the ground, the floor')] },
    { key: 'padu', title: 'పడు, పాడు', note: 'paDu, fall; pāDu, sing.', words: [W('పడు', null, 'fall'), W('పాడు', null, 'sing')] },
    { key: 'meda', title: 'మెడ, మేడ', note: 'meDa, a neck; mēDa, a big house.', words: [W('మెడ', null, 'a neck'), W('మేడ', null, 'a big house, an upstairs')] },
    { key: 'vidu', title: 'విడు, వీడు', note: 'viDu, let go: a short i, as in bit. vīDu, this boy: a long ī, as in machine.', words: [W('విడు', null, 'let go, leave'), W('వీడు', null, 'this boy, this man (not polite)')] },
    { key: 'kala', title: 'కల, కాల', note: 'kala, a dream; kāla, of time, as in వానాకాలం, the rainy season.', words: [W('కల', null, 'a dream'), W('కాల', null, 'of time')] },
    { key: 'palu', title: 'పలు, పాలు', note: 'palu, many, a word of books; pālu, milk.', words: [W('పలు', null, 'many (in writing)'), W('పాలు', null, 'milk')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'double', title: 'Hold the doubled letters', note: 'A small letter hanging under a letter is a second consonant. When the two are the same, it is one long sound: stay on it before you go on. గుడి guDi is a temple, గుడ్డి guDDi is blind.',
      words: [W('అమ్మ', null, 'mum'), W('చెల్లి', null, 'a younger sister'), W('గుడి', null, 'a temple'), W('గుడ్డు', null, 'an egg')] },
    { key: 'curl', title: 'Two kinds of t, d, n and l', note: 'త, ద and న touch the back of the top teeth. ట, డ, ణ and ళ curl the tongue back to the roof of the mouth: the guide writes them as capitals, T, D, N, L.',
      words: [W('పత్తి', null, 'cotton'), W('టీ', null, 'tea'), W('పది', null, 'ten'), W('వేడి', null, 'heat, hot'), W('పాలు', null, 'milk'), W('నీళ్ళు', null, 'water')] },
    { key: 'vowel-end', title: 'Nearly every word ends in a vowel', note: 'Telugu likes a vowel at the end, so even English words get a light u: bus is బస్సు bassu, card కార్డు kārDu. Say it short and quick.',
      words: [W('బస్సు', null, 'a bus'), W('కార్డు', null, 'a card'), W('షాపు', null, 'a shop'), W('రోడ్డు', null, 'a road')] },
    { key: 'join', title: 'Words run together', note: 'When a word ends in a vowel and the next begins with one, or in quick talk, the two melt into one: వెళ్ళి వస్తాను, I will go and come, is said వెళ్ళొస్తాను; నిద్ర వస్తోంది, sleep is coming, నిద్రొస్తోంది.',
      words: [W('వెళ్ళొస్తాను', null, 'goodbye (I will go and come)'), W('నిద్రొస్తోంది', null, 'I am sleepy'), W('మూడున్నర', null, 'half past three'), W('వెళ్ళిరండి', null, 'go and come back')] },
    { key: 'sunna', title: 'The circle ం', note: 'ం, called సున్నా, zero, is a nasal. At the end of a word it is m. Before another letter it is whichever of m or n is easier to say there.',
      words: [W('అన్నం', null, 'cooked rice'), W('వంద', null, 'a hundred'), W('గంట', null, 'an hour'), W('కంప్యూటర్', null, 'a computer')] },
    { key: 'ch', title: 'చ is sometimes nearly ts', note: 'In old Telugu words, before a, u or o, many people say చ close to ts and జ close to dz: చాలా is chālā or tsālā. Both are fine. In words from Sanskrit and English, and before i and e, it is always ch.',
      words: [W('చాలా', null, 'very, much'), W('చాలు', null, 'enough'), W('చేప', null, 'a fish'), W('జ్వరం', null, 'a fever')] },
    { key: 'puff', title: 'Letters with a puff of air', note: 'ఖ, ఘ, ఛ, థ, ధ, భ are k, g, ch, t, d, b with a puff of air. They come from Sanskrit and other languages, and in quick talk many people drop the puff. th is never the th of think.',
      words: [W('కథ', null, 'a story'), W('భోజనం', null, 'a meal'), W('ఖరీదు', null, 'price, expensive'), W('మధ్యాహ్నం', null, 'midday')] },
    { key: 'spoken', title: 'Spoken Telugu and written Telugu', note: 'Books and signs often use longer, older forms. What is said ఏంటి is written ఏమిటి; ఉండొచ్చు, maybe, is ఉండవచ్చు. This course teaches what people say, spelled as they say it. In Telangana, the country around Hyderabad, people also have words and endings of their own.',
      words: [W('ఏంటి', null, 'what'), W('ఏమిటి', null, 'what (careful, written)'), W('ఉండొచ్చు', null, 'maybe'), W('ఉండవచ్చు', null, 'maybe (written)')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'nela', kind: 'long', title: 'నెల or నేల', words: [W('నెల', null, 'a month'), W('నేల', null, 'the ground')] },
    { key: 'padu', kind: 'long', title: 'పడు or పాడు', words: [W('పడు', null, 'fall'), W('పాడు', null, 'sing')] },
    { key: 'meda', kind: 'long', title: 'మెడ or మేడ', words: [W('మెడ', null, 'a neck'), W('మేడ', null, 'a big house')] },
    { key: 'vidu', kind: 'long', title: 'విడు or వీడు', words: [W('విడు', null, 'let go'), W('వీడు', null, 'this boy')] },
    { key: 'kala', kind: 'curl', title: 'కల or కళ', words: [W('కల', null, 'a dream'), W('కళ', null, 'art')] },
    { key: 'patti', kind: 'curl', title: 'పత్తి or పట్టి', words: [W('పత్తి', null, 'cotton'), W('పట్టి', null, 'a strip, a bandage')] },
    { key: 'katti', kind: 'curl', title: 'కత్తి or కట్టి', words: [W('కత్తి', null, 'a knife'), W('కట్టి', null, 'having tied')] },
    { key: 'mandi', kind: 'curl', title: 'మంది or మండి', words: [W('మంది', null, 'people (counted)'), W('మండి', null, 'a wholesale market')] },
    { key: 'gadi', kind: 'curl', title: 'గది or గడి', words: [W('గది', null, 'a room'), W('గడి', null, 'a square in a puzzle')] },
    { key: 'gudi', kind: 'double', title: 'గుడి or గుడ్డి', words: [W('గుడి', null, 'a temple'), W('గుడ్డి', null, 'blind')] },
    { key: 'badi', kind: 'double', title: 'బడి or బడ్డి', words: [W('బడి', null, 'a school'), W('బడ్డి', null, 'a little stall')] },
    { key: 'kalla', kind: 'double', title: 'కల or కల్ల', words: [W('కల', null, 'a dream'), W('కల్ల', null, 'a lie (old word)')] },
  ];
  const KINDS = { long: 'short or long', curl: 't d l or T D L', double: 'single or double' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
