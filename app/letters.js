// The Telugu script, for the Letters tab. It is written left to right, in round letters. Each consonant letter
// carries the vowel a (క is ka); any other vowel after a consonant is a sign joined to it: కా kā, కి ki, కు ku.
// A vowel at the start of a word has its own letter (అ, ఆ, ఇ…). When two consonants meet, the second is written
// small under the first: అమ్మ amma. The circle ం is a nasal.
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Telugu voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'curl', 'extra' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels1', title: 'Letters 1 · a, i, u, short and long',
        items: [
          S('vowel', 'అ', 'అ', 'a', 'అ is a, the quick a of about. Every consonant letter already carries it, so after a consonant it has no sign: క ka', ex('అమ్మ', 'mum')),
          S('vowel', 'ఆ ా', 'ఆ', 'ā', 'ఆ is ā, as in father, held twice as long as అ. After a consonant it is the sign ా: కా kā', ex('ఆటో', 'an auto-rickshaw')),
          S('vowel', 'ఇ ి', 'ఇ', 'i', 'ఇ is i, as in bit. Its sign ి sits on top: కి ki', ex('ఇక్కడ', 'here')),
          S('vowel', 'ఈ ీ', 'ఈ', 'ī', 'ఈ is ī, as in machine, held long. Its sign ీ adds a curl: కీ kī', ex('ఈరోజు', 'today')),
          S('vowel', 'ఉ ు', 'ఉ', 'u', 'ఉ is u, as in put. Its sign ు goes on the right: కు ku. Most Telugu words that end in a consonant elsewhere end in this light u', ex('ఉప్పు', 'salt')),
          S('vowel', 'ఊ ూ', 'ఊ', 'ū', 'ఊ is ū, as in moon, held long: కూ kū', ex('ఊరు', 'a town, a home town')),
        ],
      },
      {
        key: 'vowels2', title: 'Letters 2 · e, ai, o, au',
        items: [
          S('vowel', 'ఎ ె', 'ఎ', 'e', 'ఎ is e, as in pet: కె ke', ex('ఎక్కడ', 'where')),
          S('vowel', 'ఏ ే', 'ఏ', 'ē', 'ఏ is ē, the e of they without the glide, held long: కే kē', ex('ఏది', 'which one')),
          S('vowel', 'ఐ ై', 'ఐ', 'ai', 'ఐ is ai, as in aisle. Its sign has two parts, above and below: కై kai', ex('ఐదు', 'five')),
          S('vowel', 'ఒ ొ', 'ఒ', 'o', 'ఒ is o, as in more but short: కొ ko', ex('ఒకటి', 'one')),
          S('vowel', 'ఓ ో', 'ఓ', 'ō', 'ఓ is ō, as in go, held long: కో kō', ex('బోర్', 'a bore')),
          S('vowel', 'ఔ ౌ', 'ఔ', 'au', 'ఔ is au, as in cow: కౌ kau. It is rare', ex('పౌడర్', 'powder')),
        ],
      },
      {
        key: 'cons1', title: 'Letters 3 · First consonants',
        items: [
          S('cons', 'క', 'క', 'k', 'క is k, without a puff of air', ex('కాఫీ', 'coffee')),
          S('cons', 'గ', 'గ', 'g', 'గ is g, as in go', ex('గుడి', 'a temple')),
          S('cons', 'చ', 'చ', 'ch', 'చ is ch, as in church', ex('చాలా', 'very, much')),
          S('cons', 'జ', 'జ', 'j', 'జ is j, as in jam. In old Telugu words before a and u many people say it close to dz', ex('జ్వరం', 'a fever')),
          S('cons', 'త', 'త', 't', 'త is t with the tongue on the back of the top teeth', ex('తలుపు', 'a door')),
          S('cons', 'ద', 'ద', 'd', 'ద is d with the tongue on the back of the top teeth', ex('దగ్గర', 'near')),
          S('cons', 'న', 'న', 'n', 'న is n', ex('నేను', 'I')),
          S('cons', 'ప', 'ప', 'p', 'ప is p, without a puff of air', ex('పాలు', 'milk')),
          S('cons', 'బ', 'బ', 'b', 'బ is b', ex('బస్సు', 'a bus')),
          S('cons', 'మ', 'మ', 'm', 'మ is m', ex('మీరు', 'you (polite)')),
        ],
      },
      {
        key: 'cons2', title: 'Letters 4 · More consonants',
        items: [
          S('cons', 'య', 'య', 'y', 'య is y, as in yes', ex('యాభై', 'fifty')),
          S('cons', 'ర', 'ర', 'r', 'ర is a light r, a single tap of the tongue', ex('రేపు', 'tomorrow')),
          S('cons', 'ల', 'ల', 'l', 'ల is l, as in leaf', ex('లేదు', 'there isn\'t')),
          S('cons', 'వ', 'వ', 'v', 'వ is v, said softly, between v and w', ex('వంద', 'a hundred')),
          S('cons', 'శ', 'శ', 'sh', 'శ is sh, said with a smile', ex('శనివారం', 'Saturday')),
          S('cons', 'ష', 'ష', 'sh', 'ష is sh too, with the tongue a little further back', ex('నిమిషం', 'a minute')),
          S('cons', 'స', 'స', 's', 'స is s', ex('సరే', 'OK, all right')),
          S('cons', 'హ', 'హ', 'h', 'హ is h', ex('హలో', 'hello, on the phone')),
        ],
      },
      {
        key: 'curl', title: 'Letters 5 · Tongue curled back',
        items: [
          S('curl', 'ట', 'ట', 'T', 'ట is a t with the tongue curled back to the roof of the mouth. The guide writes it with a capital', ex('టీ', 'tea')),
          S('curl', 'డ', 'డ', 'D', 'డ is d with the tongue curled back. The guide writes it D', ex('డబ్బు', 'money')),
          S('curl', 'ణ', 'ణ', 'N', 'ణ is n with the tongue curled back. The guide writes it N', ex('ప్రాణం', 'life, breath')),
          S('curl', 'ళ', 'ళ', 'L', 'ళ is l with the tongue curled back. The guide writes it L', ex('నీళ్ళు', 'water')),
        ],
      },
      {
        key: 'extra', title: 'Letters 6 · With a puff of air',
        items: [
          S('extra', 'ఖ', 'ఖ', 'kh', 'ఖ is k with a puff of air. These breathy letters come from Sanskrit and other languages, and many people say them plainly', ex('ఖరీదు', 'price, expensive')),
          S('extra', 'ఘ', 'ఘ', 'gh', 'ఘ is g with a puff of air', ex('మేఘం', 'a cloud')),
          S('extra', 'ఛ', 'ఛ', 'chh', 'ఛ is ch with a puff of air', ex('ఛాయ', 'a shadow')),
          S('extra', 'థ', 'థ', 'th', 'థ is t with a puff of air, as in at home, never the th of think', ex('కథ', 'a story')),
          S('extra', 'ధ', 'ధ', 'dh', 'ధ is d with a puff of air', ex('మధ్యాహ్నం', 'midday')),
          S('extra', 'ఫ', 'ఫ', 'f', 'ఫ is p with a puff in old words, and f in new ones', ex('ఫోన్', 'a phone')),
          S('extra', 'భ', 'భ', 'bh', 'భ is b with a puff of air', ex('భోజనం', 'a meal')),
          S('extra', 'ఠ', 'ఠ', 'Th', 'ఠ is the curled-back t with a puff of air. ఢ, Dh, is its partner, and just as rare', ex('కోఠి', 'Koti, a district of Hyderabad')),
        ],
      },
      {
        key: 'signs', title: 'Letters 7 · Signs',
        items: [
          S('mark', 'ం', 'సున్నా', 'm, n', 'A circle, సున్నా, is a nasal: m at the end of a word, and before another letter whichever m or n fits it: వంద vanda, a hundred', ex('అన్నం', 'cooked rice')),
          S('mark', '్', 'పొల్లు', 'no a', 'This little tail takes the a away: క is ka, క్ is k. When another letter follows, that letter is written small underneath: క్క kka', ex('బస్', 'a bus')),
          S('mark', 'ృ', 'ఋ', 'ru', 'This sign is ru, from Sanskrit words. On its own the letter is ఋ', ex('కృష్ణ', 'Krishna, a god and a river')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
