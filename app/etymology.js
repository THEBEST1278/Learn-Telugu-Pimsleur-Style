// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Telugu is a Dravidian language, a cousin of Telugu and Kannada and no relation of Hindi, but it has taken
// thousands of words from Sanskrit, and more from Persian, Arabic and English. It builds words by adding
// pieces at the end.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Telugu or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Telugu teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'నమస్కారం': { en: 'hello', parts: [['నమః', 'namah', 'a bow, reverence'], ['కారం', 'kāram', 'making (in Sanskrit words)']], note: 'Making a bow. The same word, in other forms, is said all over India: नमस्कार in Hindi and Marathi.' },
  'వెళ్ళొస్తాను': { en: 'goodbye', parts: [['వెళ్ళి', null, 'having gone'], ['వస్తాను', null, 'I\'ll come']], note: 'I\'ll go and come back. Two words that ran together, as many do in Telugu.' },
  'తప్పకుండా': { en: 'of course, definitely', parts: [['తప్పు', null, 'to miss, to fail; a mistake'], ['-కుండా', 'kuNDā', 'without doing']], note: 'Without failing. చక్కెర లేకుండా, without there being sugar, ends the same way.' },
  'తెలుగులో': { en: 'in Telugu', parts: [['తెలుగు', null, 'Telugu'], ['-లో', 'lō', 'in']], note: 'Europeans called it the Italian of the East, because nearly every word ends in a vowel.' },
  'సోమవారం': { en: 'Monday', parts: [['సోమ', null, 'the moon (Sanskrit)'], ['వారం', null, 'a day of the week; a week']], note: 'Moon-day, like English Monday.' },
  'మంగళవారం': { en: 'Tuesday', parts: [['మంగళ', null, 'Mars (Sanskrit)'], ['వారం', null, 'a day of the week']], note: 'Mars-day, as French mardi is.' },
  'బుధవారం': { en: 'Wednesday', parts: [['బుధ', null, 'Mercury (Sanskrit)'], ['వారం', null, 'a day of the week']], note: 'Mercury-day, as French mercredi is.' },
  'గురువారం': { en: 'Thursday', parts: [['గురు', null, 'Jupiter; also: a teacher (Sanskrit)'], ['వారం', null, 'a day of the week']], note: 'Jupiter-day, as French jeudi is. Jupiter is the teacher of the gods.' },
  'శుక్రవారం': { en: 'Friday', parts: [['శుక్ర', null, 'Venus (Sanskrit)'], ['వారం', null, 'a day of the week']], note: 'Venus-day, as French vendredi is.' },
  'శనివారం': { en: 'Saturday', parts: [['శని', null, 'Saturn (Sanskrit)'], ['వారం', null, 'a day of the week']], note: 'Saturn-day, like English Saturday.' },
  'ఆదివారం': { en: 'Sunday', parts: [['ఆది', null, 'the sun, short for āditya; also: the first'], ['వారం', null, 'a day of the week']], note: 'Sun-day, and the first day of the week.' },
  'ఈరోజు': { en: 'today', parts: [['ఈ', null, 'this'], ['రోజు', null, 'a day, from Persian roz']], note: 'This day. ఆ రోజు is that day.' },
  'పదకొండు': { en: 'eleven', parts: [['పది', null, 'ten'], ['ఒకటి', null, 'one']], note: 'Ten and one, worn down over time.' },
  'పన్నెండు': { en: 'twelve', parts: [['పది', null, 'ten'], ['రెండు', null, 'two']], note: 'Ten and two.' },
  'ఇరవై': { en: 'twenty', parts: [['ఇరు', null, 'two (old form)'], ['పది', null, 'ten']], note: 'Two tens.' },
  'ముప్పై': { en: 'thirty', parts: [['మూడు', null, 'three'], ['పది', null, 'ten']], note: 'Three tens.' },
  'వంటగది': { en: 'a kitchen', parts: [['వంట', null, 'cooking'], ['గది', null, 'a room']], note: 'The cooking room.' },
  'కూరగాయలు': { en: 'vegetables', parts: [['కూర', null, 'a curry'], ['కాయలు', null, 'unripe fruits, pods']], note: 'Things for a curry. కాయ is a fruit while it is green; ripe, it is a పండు.' },
  'తలనొప్పిగా': { en: 'with a headache', parts: [['తల', null, 'a head'], ['నొప్పి', null, 'pain'], ['-గా', 'gā', '(how it is)']], note: 'Head-pain. The little -గా turns a thing into how you feel: సంతోషం, happiness; సంతోషంగా, happily.' },
  'ఆకుపచ్చ': { en: 'green', parts: [['ఆకు', null, 'a leaf'], ['పచ్చ', null, 'green, yellow, raw']], note: 'Leaf-green.' },
  'వానాకాలం': { en: 'the rainy season', parts: [['వాన', null, 'rain'], ['కాలం', null, 'time, a season (Sanskrit)']], note: 'Rain-time.' },
  'ఎండాకాలం': { en: 'summer', parts: [['ఎండ', null, 'the heat of the sun'], ['కాలం', null, 'time, a season (Sanskrit)']], note: 'Sun-time.' },
  'రూపాయలు': { en: 'rupees', parts: [['రూప్య', 'rūpya', 'silver, stamped (Sanskrit)']], note: 'A stamped piece of silver.' },
  'టిఫిన్': { en: 'breakfast, a light meal', parts: [['tiffin', 'tiffin', 'a light lunch, in the English of old India']], note: 'From tiffing, an old slang word for a little drink. England forgot it; South India eats it every morning.' },
  'నిమిషం': { en: 'a minute', parts: [['నిమిష', null, 'a blink of the eye (Sanskrit)']], note: 'Once the time it takes to blink.' },
  'జాగ్రత్త': { en: 'careful!', parts: [['జాగ్రత్', 'jāgrat', 'awake (Sanskrit)']], note: 'Stay awake!' },
  'దేవుడు': { en: 'God', parts: [['దేవ', null, 'a god (Sanskrit)'], ['-ఉడు', 'uDu', '(he)']], note: 'The same old root as Latin deus.' },
  'దీపావళి': { en: 'Deepavali', parts: [['దీప', null, 'a lamp (Sanskrit)'], ['ఆవళి', null, 'a row (Sanskrit)']], note: 'A row of lamps, shortened to Diwali in the north.' },
  'ఉగాది': { en: 'Telugu New Year', parts: [['యుగ', null, 'an age (Sanskrit)'], ['ఆది', null, 'the beginning']], note: 'The beginning of an age.' },
  'సంక్రాంతి': { en: 'the harvest feast in January', parts: [['సంక్రాంతి', null, 'a crossing over (Sanskrit)']], note: 'The day the sun crosses into Capricorn and the days grow longer.' },
  'శుభాకాంక్షలు': { en: 'good wishes', parts: [['శుభ', null, 'good, lucky (Sanskrit)'], ['ఆకాంక్ష', null, 'a wish']], note: 'Good wishes, for any feast day.' },
  'అన్నయ్య': { en: 'an older brother', parts: [['అన్న', null, 'elder brother'], ['-అయ్య', 'ayya', '(respect: sir)']], note: 'The same respectful అయ్య is in తాతయ్య, మామయ్య and అత్తయ్య.' },
  'అమ్మమ్మ': { en: 'mother\'s mother', parts: [['అమ్మ', null, 'mum'], ['అమ్మ', null, 'mum']], note: 'Mum\'s mum. Dad\'s mum is నానమ్మ.' },
  'హైదరాబాద్': { en: 'Hyderabad', parts: [['హైదర్', null, 'Haidar: the lion (Arabic, a name of Ali)'], ['ఆబాద్', null, 'a town (Persian)']], note: 'Founded in 1591 by the Qutb Shah kings, who also wrote poems in Telugu.' },
  'చార్మినారుకి': { en: 'to the Charminar', parts: [['చార్', null, 'four (Persian)'], ['మినార్', null, 'a tower (Arabic)'], ['-కి', 'ki', 'to']], note: 'Four towers.' },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: 'వారం', en: 'a day of the week', words: [['సోమవారం', null, 'Monday'], ['మంగళవారం', null, 'Tuesday'], ['శుక్రవారం', null, 'Friday'], ['ఆదివారం', null, 'Sunday']] },
  { root: 'కాయ', en: 'a fruit that isn\'t ripe, a pod', words: [['కూరగాయలు', null, 'vegetables'], ['వంకాయ', null, 'an aubergine'], ['మామిడికాయ', null, 'a green mango'], ['కొబ్బరికాయ', null, 'a coconut']] },
  { root: 'అయ్య', en: 'sir: respect', words: [['అన్నయ్య', null, 'an older brother'], ['తాతయ్య', null, 'grandpa'], ['మామయ్య', null, 'an uncle'], ['అయ్యో', null, 'oh no! (oh, sir!)']] },
  { root: 'గది', en: 'a room', words: [['వంటగది', null, 'a kitchen'], ['పడకగది', null, 'a bedroom: bed-room'], ['స్నానాలగది', null, 'a bathroom: bathing-room']] },
  { root: 'కాలం', en: 'time, a season', words: [['వానాకాలం', null, 'the rainy season'], ['ఎండాకాలం', null, 'summer'], ['చలికాలం', null, 'winter: cold-time']] },
  { root: 'నీళ్ళు', en: 'water', words: [['మంచినీళ్ళు', null, 'drinking water: good water'], ['కన్నీళ్ళు', null, 'tears: eye-water'], ['వేడి నీళ్ళు', null, 'hot water']] },
  { root: 'పది', en: 'ten', words: [['పదకొండు', null, 'eleven'], ['ఇరవై', null, 'twenty'], ['ముప్పై', null, 'thirty'], ['యాభై', null, 'fifty']] },
  { root: 'తనం', en: 'being so (-ness, -hood)', words: [['మంచితనం', null, 'goodness'], ['చిన్నతనం', null, 'childhood: being small'], ['గొప్పతనం', null, 'greatness']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
