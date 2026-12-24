// Songs for the Song tab. Only words that are free to use: a chant written for this app, two traditional
// nursery rhymes, a verse of Vemana (17th century), the start of a poem by Gurajada Apparao (1910; he died in
// 1915), and two verses of Psalm 23 in the old Telugu Bible. (A modern song needs its writer's permission; one
// without it can still be "words only", with sections: [].)
//   sections: lines of th (Telugu), en (meaning), gloss: [English, Telugu] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'long',
    title: 'పొట్టి, పొడుగు',
    titleEn: 'The short and long chant',
    artist: 'A chant · written for this app',
    source: '',
    video: '',
    about: 'Every Telugu vowel comes short or long, and the length makes the word. Hold the long one twice as long, and clap once for a short one, twice for a long one.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'పడు, పాడు', en: 'fall, sing', gloss: [['fall', 'పడు'], ['sing', 'పాడు']] },
        { th: 'నెల, నేల', en: 'a month, the ground', gloss: [['a month', 'నెల'], ['the ground', 'నేల']] },
        { th: 'మెడ, మేడ', en: 'a neck, a big house', gloss: [['a neck', 'మెడ'], ['a big house', 'మేడ']] },
        { th: 'విడు, వీడు', en: 'let go, this boy', gloss: [['let go', 'విడు'], ['this boy', 'వీడు']] },
        { th: 'పొట్టి, పొడుగు!', en: 'short, long!', gloss: [['short', 'పొట్టి'], ['long', 'పొడుగు']] },
      ] },
    ],
    words: [
      { id: 'song-month', en: 'a month', th: 'నెల' },
      { id: 'song-ground', en: 'the ground, the floor', th: 'నేల' },
      { id: 'song-neck', en: 'a neck', th: 'మెడ' },
    ],
    more: [
      { id: 'song-sing', en: 'sing! (to a friend)', th: 'పాడు' },
    ],
  },
  {
    id: 'moon',
    title: 'చందమామ రావే',
    titleEn: 'Moon, come',
    artist: 'A lullaby · traditional',
    source: '',
    video: '',
    about: 'The first song of most Telugu children, sung while pointing at the moon to get one more bite of rice in. The moon is called uncle: Chanda-māma.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'చందమామ రావే, జాబిల్లి రావే', en: 'Uncle Moon, come; moonlight, come', gloss: [['Uncle Moon', 'చందమామ'], ['come', 'రావే'], ['moonlight', 'జాబిల్లి'], ['come', 'రావే']] },
        { th: 'కొండెక్కి రావే, గోగుపూలు తేవే', en: 'come climbing the hill, bring hibiscus flowers', gloss: [['come', 'రావే'], ['climbing the hill', 'కొండెక్కి'], ['bring', 'తేవే'], ['hibiscus flowers', 'గోగుపూలు']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'the moon (Uncle Moon)', th: 'చందమామ' },
      { id: 'song-hill', en: 'a hill', th: 'కొండ' },
      { id: 'song-flowers', en: 'flowers', th: 'పూలు' },
    ],
    more: [

    ],
  },
  {
    id: 'parrot',
    title: 'చిట్టి చిలకమ్మ',
    titleEn: 'Little parrot',
    artist: 'A nursery rhyme · traditional',
    source: '',
    video: '',
    about: 'Questions to a cheeky little parrot who went to the garden, brought back a fruit, and swallowed it all in one gulp.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'చిట్టి చిలకమ్మ, అమ్మ కొట్టిందా?', en: 'little parrot, did mum smack you?', gloss: [['little', 'చిట్టి'], ['parrot', 'చిలకమ్మ'], ['did smack', 'కొట్టిందా'], ['mum', 'అమ్మ']] },
        { th: 'తోటకెళ్ళావా? పండు తెచ్చావా?', en: 'did you go to the garden? did you bring a fruit?', gloss: [['did you go', 'కెళ్ళావా'], ['to the garden', 'తోట'], ['did you bring', 'తెచ్చావా'], ['a fruit', 'పండు']] },
        { th: 'గూట్లో పెట్టావా? గుటుక్కున మింగావా?', en: 'did you put it in the nest? did you swallow it in one gulp?', gloss: [['did you put it', 'పెట్టావా'], ['in the nest', 'గూట్లో'], ['did you swallow it', 'మింగావా'], ['in one gulp', 'గుటుక్కున']] },
      ] },
    ],
    words: [
      { id: 'song-parrot', en: 'a parrot', th: 'చిలక' },
      { id: 'song-garden', en: 'a garden', th: 'తోట' },
      { id: 'song-little', en: 'tiny, little (sweet)', th: 'చిట్టి' },
    ],
    more: [
      { id: 'song-nest', en: 'a nest', th: 'గూడు' },
    ],
  },
  {
    id: 'vemana',
    title: 'ఉప్పు కప్పురంబు',
    titleEn: 'Salt and camphor',
    artist: 'Vemana · 17th century',
    source: '',
    video: '',
    about: 'Vemana was a wandering poet whose four-line verses every Telugu child learns by heart. Salt and camphor look alike, but taste them and you know; people are the same. The last line, his signature, ends nearly all his poems. The Telugu is old.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'ఉప్పు కప్పురంబు నొక్క పోలిక నుండు', en: 'salt and camphor look the same', gloss: [['salt', 'ఉప్పు'], ['camphor', 'కప్పురంబు'], ['look', 'పోలిక'], ['the same', 'నొక్క']] },
        { th: 'చూడ చూడ రుచుల జాడ వేరు', en: 'look and look: the taste is different', gloss: [['look', 'చూడ'], ['look', 'చూడ'], ['the taste', 'రుచుల'], ['is different', 'వేరు']] },
        { th: 'పురుషులందు పుణ్య పురుషులు వేరయా', en: 'among people, the good people are different', gloss: [['among people', 'పురుషులందు'], ['the good', 'పుణ్య'], ['people', 'పురుషులు'], ['are different', 'వేరయా']] },
        { th: 'విశ్వదాభిరామ వినుర వేమ', en: 'beloved of the Giver of all, listen, Vema', gloss: [['beloved of the Giver of all', 'విశ్వదాభిరామ'], ['listen', 'వినుర'], ['Vema', 'వేమ']] },
      ] },
    ],
    words: [
      { id: 'song-salt', en: 'salt', th: 'ఉప్పు' },
      { id: 'song-taste', en: 'taste, flavour', th: 'రుచి' },
      { id: 'song-listen', en: 'listen! (to a friend)', th: 'విను' },
    ],
    more: [

    ],
  },
  {
    id: 'desam',
    title: 'దేశమును ప్రేమించుమన్నా',
    titleEn: 'Love your country',
    artist: 'Gurajada Apparao · 1910',
    source: '',
    video: '',
    about: 'Gurajada, the first great modern Telugu poet, wrote it in the plain words people speak. Later in the same poem comes a line every Telugu speaker can quote: a country is not its soil, a country is its people.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'దేశమును ప్రేమించుమన్నా', en: 'love your country, brother', gloss: [['love', 'ప్రేమించుమన్నా'], ['country', 'దేశమును']] },
        { th: 'మంచి అన్నది పెంచుమన్నా', en: 'make what is good grow, brother', gloss: [['make grow', 'పెంచుమన్నా'], ['what is', 'అన్నది'], ['good', 'మంచి']] },
        { th: 'వట్టి మాటలు కట్టిపెట్టోయ్', en: 'put away empty words', gloss: [['put away', 'కట్టిపెట్టోయ్'], ['empty', 'వట్టి'], ['words', 'మాటలు']] },
        { th: 'గట్టి మేల్ తలపెట్టవోయ్', en: 'set out to do real good', gloss: [['set out to do', 'తలపెట్టవోయ్'], ['real', 'గట్టి'], ['good', 'మేల్']] },
      ] },
    ],
    words: [
      { id: 'song-country', en: 'a country', th: 'దేశం' },
      { id: 'song-words', en: 'words, talk', th: 'మాటలు' },
      { id: 'song-empty', en: 'empty, plain', th: 'వట్టి' },
    ],
    more: [
      { id: 'song-firm', en: 'firm, hard; loud', th: 'గట్టి' },
    ],
  },
  {
    id: 'psalm',
    title: 'ఇరవై మూడవ కీర్తన',
    titleEn: 'Psalm 23',
    artist: 'The Telugu Bible · old version',
    source: '',
    video: '',
    about: 'The Lord is my shepherd, in the old Telugu Bible read in most Telugu churches. Its Telugu is formal and old. Read slowly, and let each phrase rest.',
    sections: [
      { name: 'Verses 1 and 2', lines: [
        { th: 'యెహోవా నా కాపరి', en: 'the Lord is my shepherd', gloss: [['the Lord', 'యెహోవా'], ['my', 'నా'], ['shepherd', 'కాపరి']] },
        { th: 'నాకు లేమి కలుగదు', en: 'I shall not want', gloss: [['I', 'నాకు'], ['shall not', 'కలుగదు'], ['want', 'లేమి']] },
        { th: 'పచ్చికగల చోట్లను ఆయన నన్ను పరుండజేయుచున్నాడు', en: 'he makes me lie down in places of green grass', gloss: [['he', 'ఆయన'], ['makes lie down', 'పరుండజేయుచున్నాడు'], ['me', 'నన్ను'], ['in places', 'చోట్లను'], ['of green grass', 'పచ్చికగల']] },
        { th: 'శాంతికరమైన జలముల యొద్ద నన్ను నడిపించుచున్నాడు', en: 'he leads me beside the still waters', gloss: [['he leads', 'నడిపించుచున్నాడు'], ['me', 'నన్ను'], ['beside', 'యొద్ద'], ['the still', 'శాంతికరమైన'], ['waters', 'జలముల']] },
      ] },
    ],
    words: [
      { id: 'song-shepherd', en: 'a shepherd, a guardian', th: 'కాపరి' },
      { id: 'song-grass', en: 'green grass', th: 'పచ్చిక' },
      { id: 'song-place', en: 'a place', th: 'చోటు' },
    ],
    more: [

    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
