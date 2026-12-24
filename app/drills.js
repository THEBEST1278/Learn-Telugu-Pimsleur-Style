// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Telugu, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['నమస్కారం! బాగున్నారా?', 'Hello! Are you well?'], ['నా పేరు సురేష్.', 'My name is Suresh.'], ['థాంక్స్, బాగున్నాను.', 'Thank you, I\'m fine.'], ['గుడ్ నైట్, అమ్మ.', 'Good night, mum.']),
  S('getting-by', ['నాకు ఇంగ్లీష్ వచ్చు.', 'I know English.'], ['నాకు తెలుగు రాదు.', 'I don\'t know Telugu.'], ['నెమ్మదిగా మళ్ళీ చెప్పండి.', 'Please say it again slowly.'], ['అర్థమైందా?', 'Do you understand?']),
  S('numbers', ['నా వయసు ఇరవై.', 'I\'m twenty.'], ['ఎన్ని? ఐదా?', 'How many? Five?'], ['మూడు, నాలుగు కలిపితే ఏడు.', 'Three and four is seven.'], ['నూట ఒకటి.', 'A hundred and one.']),
  S('money', ['ఇది చాలా చవక.', 'This is very cheap.'], ['నా దగ్గర కార్డు లేదు.', 'I don\'t have a card.'], ['యాభై రూపాయలు ఇవ్వండి.', 'Give me fifty rupees, please.'], ['అది ఎంత?', 'How much is that?']),
  S('want-have-can', ['నాకు కాఫీ వద్దు.', 'I don\'t want coffee.'], ['మీకు టైమ్ ఉందా?', 'Do you have time?'], ['నేను ఇప్పుడు వెళ్ళాలి.', 'I have to go now.'], ['నాకు టీ ఇష్టం.', 'I like tea.']),
  S('question-words', ['ఆయన ఎక్కడ?', 'Where is he?'], ['అది ఏంటి?', 'What is that?'], ['ఎందుకు వెళ్తున్నారు?', 'Why are you going?'], ['ఎప్పుడు వస్తున్నారు?', 'When are you coming?']),
  S('cafe', ['రెండు కాఫీలు ఇవ్వండి.', 'Two coffees, please.'], ['కాఫీ చల్లగా ఉంది.', 'The coffee is cold.'], ['చక్కెర వద్దు.', 'No sugar, please.'], ['టీ చాలా బాగుంది.', 'The tea is very good.']),
  S('food', ['నేను అన్నం తినను.', 'I don\'t eat rice.'], ['చేప చాలా బాగుంది.', 'The fish is very good.'], ['ఇంకొంచెం పప్పు ఇవ్వండి.', 'A little more dal, please.'], ['నాకు స్వీట్లు ఇష్టం.', 'I like sweets.']),
  S('market', ['టమాటాలు ఎంత?', 'How much are the tomatoes?'], ['ఎరుపు రంగు ఉందా?', 'Do you have it in red?'], ['అది తీసుకుంటాను.', 'I\'ll take that one.'], ['షాపు రేపు తెరిచి ఉంటుందా?', 'Is the shop open tomorrow?']),
  S('directions', ['గుడి దగ్గరే ఉంది.', 'The temple is nearby.'], ['కుడి వైపు తిరిగి నేరుగా వెళ్ళండి.', 'Turn right, then go straight.'], ['స్టేషన్ చాలా దూరం.', 'The station is very far.'], ['అక్కడ కాదు, ఇక్కడ.', 'Not there: here.']),
  S('transport', ['ఈ బస్సు హైదరాబాద్ వెళ్తుందా?', 'Does this bus go to Hyderabad?'], ['ట్రైన్ ఎప్పుడు వస్తుంది?', 'When will the train come?'], ['ఆటోలో పది నిమిషాలు.', 'Ten minutes by auto.'], ['అక్కడ ఆపండి, అన్న.', 'Stop there, please, brother.']),
  S('airport', ['నా ఫ్లైట్ రేపు.', 'My flight is tomorrow.'], ['ఒక వారం ఇక్కడ ఉంటాను.', 'I\'ll be here a week.'], ['నా బ్యాగ్ ఎక్కడ ఉంది?', 'Where is my bag?'], ['నేను పని మీద రాలేదు.', 'I haven\'t come for work.']),
  S('hotel', ['రూమ్ చాలా చిన్నది.', 'The room is very small.'], ['తాళం ఎక్కడ ఉంది?', 'Where is the key?'], ['వేడి నీళ్ళు ఉన్నాయా?', 'Is there hot water?'], ['రెండు రాత్రులకి రూమ్ కావాలి.', 'I want a room for two nights.']),
  S('about-you', ['నేను హైదరాబాదులో ఉంటాను.', 'I live in Hyderabad.'], ['మీరు స్టూడెంటా?', 'Are you a student?'], ['నాకు తెలుగు చాలా ఇష్టం.', 'I like Telugu very much.'], ['మీకు పెళ్ళయిందా?', 'Are you married?']),
  S('family', ['మా నాన్న డాక్టర్.', 'My dad is a doctor.'], ['నాకు అక్క లేదు.', 'I don\'t have an elder sister.'], ['వీడు నా తమ్ముడు.', 'This is my younger brother.'], ['అమ్మమ్మ ఎక్కడ ఉంది?', 'Where is grandma?']),
  S('free-time', ['నేను రోజూ వాకింగుకి వెళ్తాను.', 'I go for a walk every day.'], ['మీకు ఈత వచ్చా?', 'Do you know how to swim?'], ['నాకు క్రికెట్ ఇష్టం లేదు.', 'I don\'t like cricket.'], ['పాటలు విందామా?', 'Shall we listen to some songs?']),
  S('days', ['ఈరోజు శుక్రవారం.', 'Today is Friday.'], ['రేపు సెలవు కాదు.', 'Tomorrow isn\'t a holiday.'], ['పొద్దున నేను పని చేస్తాను.', 'I work in the morning.'], ['ఎల్లుండి కలుద్దాం.', 'See you the day after tomorrow.']),
  S('telling-time', ['ఇప్పుడు రెండు గంటలు.', 'It\'s two o\'clock now.'], ['ట్రైన్ నాలుగున్నరకి.', 'The train is at half past four.'], ['పది నిమిషాల్లో వస్తాను.', 'I\'m coming in ten minutes.'], ['లేటయింది, వెళ్దాం.', 'It\'s late, let\'s go.']),
  S('weather', ['నిన్న చాలా చలిగా ఉంది.', 'It was very cold yesterday.'], ['రేపు వాన పడుతుంది.', 'It will rain tomorrow.'], ['ఇప్పుడు ఎండ లేదు.', 'There\'s no sun now.'], ['నాకు వాన ఇష్టం.', 'I like the rain.']),
  S('feelings', ['అలసిపోయారా?', 'Are you tired?'], ['ఈరోజు నేను బిజీగా లేను.', 'I\'m not busy today.'], ['నాకు చాలా భయంగా ఉంది.', 'I\'m very scared.'], ['అమ్మకి నిద్రొస్తోంది.', 'Mum is sleepy.']),
  S('health', ['నాకు కడుపు నొప్పి లేదు.', 'My stomach doesn\'t hurt.'], ['డాక్టర్ ఎక్కడ ఉన్నారు?', 'Where is the doctor?'], ['నేను హాస్పిటల్కి వెళ్ళాలి.', 'I have to go to the hospital.'], ['మీకు జ్వరం ఉందా?', 'Do you have a fever?']),
  S('phone', ['నా ఫోన్ నంబర్ రాసుకోండి.', 'Write down my phone number.'], ['తర్వాత మెసేజ్ పంపిస్తాను.', 'I\'ll send a message later.'], ['మీరు చెప్పేది వినిపించడం లేదు.', 'I can\'t hear what you\'re saying.'], ['ఎవరు? సురేషా?', 'Who is it? Suresh?']),
  S('city', ['గుడి ఎక్కడ ఉంది?', 'Where is the temple?'], ['హైదరాబాద్ చాలా అందమైన ఊరు.', 'Hyderabad is a very beautiful city.'], ['మార్కెట్ దగ్గరే.', 'The market is nearby.'], ['ఇక్కడ ఫోటోలు తీయకండి.', 'Please don\'t take photos here.']),
  S('faith', ['అమ్మ దేవుణ్ణి నమ్ముతుంది.', 'Mum believes in God.'], ['రేపు క్రిస్మస్.', 'Tomorrow is Christmas.'], ['ఈ గుడి చాలా అందంగా ఉంది.', 'This temple is very beautiful.'], ['మేము చర్చికి వెళ్తున్నాం.', 'We\'re going to church.']),
  S('reactions', ['నిజంగా? సూపర్!', 'Really? Super!'], ['అలా కాదు.', 'It\'s not like that.'], ['అయ్యో, ఏమైంది?', 'Oh no, what happened?'], ['రేపు ఉండొచ్చు.', 'Maybe it\'s tomorrow.']),
  S('home', ['వంటగది ఎక్కడ ఉంది?', 'Where is the kitchen?'], ['భోజనం చాలా బాగుంది.', 'The food is very good.'], ['మా ఇల్లు చిన్నది.', 'My house is small.'], ['కాఫీ రెడీ!', 'The coffee is ready!']),
  S('problems', ['నా బ్యాగ్ పోయింది.', 'My bag is missing.'], ['పోలీసుల్ని పిలవండి!', 'Call the police!'], ['ఫోన్ పని చేయడం లేదు.', 'The phone isn\'t working.'], ['ఇక్కడ కరెంటు లేదు.', 'There\'s no power here.']),
  S('opinions', ['నాకు అది నచ్చలేదు.', 'I didn\'t like that.'], ['తెలుగు కష్టం కాదు.', 'Telugu isn\'t difficult.'], ['మీరు చెప్పింది తప్పు.', 'What you say is wrong.'], ['ఇది చాలా ముఖ్యం.', 'This is very important.']),
  S('work', ['పని ఎనిమిది గంటలకి మొదలవుతుంది.', 'Work starts at eight.'], ['ఈరోజు పని లేదు.', 'There\'s no work today.'], ['రెండు గంటలకి మీటింగ్ ఉంది.', 'There\'s a meeting at two.'], ['మా బాస్ చాలా మంచివారు.', 'My boss is very nice.']),
  S('describing', ['ఈ రూమ్ చాలా పెద్దది.', 'This room is very big.'], ['నా కారు పాతది.', 'My car is old.'], ['నీళ్ళు చల్లగా ఉన్నాయి.', 'The water is cold.'], ['ఇల్లు శుభ్రంగా ఉంది.', 'The house is clean.']),
  S('past', ['నిన్న నేను మార్కెట్కి వెళ్ళాను.', 'Yesterday I went to the market.'], ['మేము చేప తిన్నాం.', 'We ate fish.'], ['మీరు ఎక్కడ ఉన్నారు?', 'Where are you?'], ['నేను ఒక పుస్తకం చదివాను.', 'I read a book.']),
  S('future', ['రేపు ఫోన్ చేస్తాను.', 'I\'ll call tomorrow.'], ['శనివారం వెళ్దాం.', 'Let\'s go on Saturday.'], ['మీరు రారా?', 'Won\'t you come?'], ['వచ్చే సంవత్సరం హైదరాబాదులో ఉంటాను.', 'Next year I\'ll be in Hyderabad.']),
  S('doing-now', ['అమ్మ ఏం చేస్తోంది?', 'What is mum doing?'], ['నేను పాటలు వింటున్నాను.', 'I\'m listening to songs.'], ['పిల్లలు ఆడుకుంటున్నారు.', 'The children are playing.'], ['అతను నిద్రపోతున్నాడు.', 'He\'s sleeping.']),
  S('comparing', ['ఇది దాని కంటే చవక.', 'This is cheaper than that.'], ['హైదరాబాద్ పెద్దది.', 'Hyderabad is the big one.'], ['మా అన్నయ్య నా కంటే పొడుగు.', 'My elder brother is taller than me.'], ['రెండూ ఒకటే.', 'The two are the same.']),
  S('connectors', ['అలసిపోయాను, కానీ సంతోషంగా ఉంది.', 'I\'m tired, but I\'m happy.'], ['వాన పడుతోంది, అందుకే ఇంట్లో ఉన్నాను.', 'It\'s raining, so I\'m at home.'], ['టైమ్ ఉంటే సినిమా చూద్దాం.', 'If there\'s time, let\'s see a film.'], ['వాళ్ళు కూడా వస్తున్నారు.', 'They\'re coming too.']),
  S('story', ['ఒక రోజు ఒక అబ్బాయి షాపుకి వెళ్ళాడు.', 'One day a boy went to the shop.'], ['హఠాత్తుగా కరెంటు పోయింది.', 'Suddenly the power went.'], ['చివరికి అంతా బాగుంది.', 'In the end everything was fine.'], ['తర్వాత అతను ఇంటికి వచ్చాడు.', 'Then he came home.']),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
