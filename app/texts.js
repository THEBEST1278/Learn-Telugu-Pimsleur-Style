// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Telugu, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["తెరిచి ఉంది", null, "Open"],
    ["ఈ రోజు మూసేశారు", null, "Closed today"],
    ["బయటికి దారి", null, "Exit"],
    ["బాత్రూమ్", null, "Toilet"],
    ["మెడికల్ షాపు", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Latha introduces herself", kind: "An introduction", lines: [
    ["నమస్కారం! నా పేరు లత.", null, "Hello! My name is Latha."],
    ["నేను హైదరాబాదులో ఉంటాను.", null, "I live in Hyderabad."],
    ["నా వయసు ముప్పై, నేను టీచర్ని.", null, "I'm thirty, and I'm a teacher."],
    ["నాకు పెళ్ళయింది, ఇద్దరు పిల్లలు ఉన్నారు.", null, "I'm married and I have two children."],
    ["నాకు మ్యూజిక్ ఇష్టం.", null, "I like music."],
  ], questions: [
    ["How old is Latha?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["నమస్కారం! సారీ, లేటయింది.", null, "Hi! Sorry, I'm late."],
    ["వాన బాగా పడుతోంది.", null, "It's raining a lot."],
    ["నేను బస్సులో ఉన్నాను.", null, "I'm on the bus."],
    ["పది నిమిషాల్లో కేఫ్కి వస్తాను.", null, "I'll be at the café in ten minutes."],
    ["నాకు చాలా ఆకలేస్తోంది! తర్వాత కలుద్దాం!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["మార్కెట్కి వెళ్ళు, ప్లీజ్.", null, "Please go to the market."],
    ["మనకి బ్రెడ్, పాలు, గుడ్లు కావాలి.", null, "We need bread, milk and eggs."],
    ["ఒక కిలో టమాటాలు కూడా కావాలి.", null, "And a kilo of tomatoes."],
    ["చేప కొనకు, చాలా ఖరీదు.", null, "Don't buy fish: it's too expensive."],
    ["థాంక్స్! సాయంత్రం కలుద్దాం.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Vijayawada", kind: "A message", lines: [
    ["నమస్కారం! నేను ఇప్పుడు విజయవాడలో ఉన్నాను.", null, "Hi! I'm in Vijayawada now."],
    ["ఇక్కడికి రావడం ఇదే మొదటిసారి, చాలా అందంగా ఉంది.", null, "This is my first time here, and it's very beautiful."],
    ["నిన్న నేను మ్యూజియంకి వెళ్ళాను.", null, "Yesterday I went to the museum."],
    ["భోజనం చాలా బాగుంది, చవక కూడా.", null, "The food is very good, and it's cheap."],
    ["రేపు వాన పడుతుంది, అందుకే నేను హోటల్లో ఉంటాను.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["నిన్ను మిస్ అవుతున్నాను!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["నమస్కారం బంగారం! ఈ రోజు ఎలా ఉన్నావు?", null, "Hello, my dear! How are you today?"],
    ["నీకు జ్వరం వచ్చిందని అమ్మ చెప్పింది.", null, "Your mum says you have a fever."],
    ["టీ తాగు, బాగా నిద్రపో.", null, "Drink tea and sleep a lot."],
    ["రేపు పనికి వెళ్ళకు.", null, "Don't go to work tomorrow."],
    ["నీ కోసం ప్రార్థన చేస్తాను.", null, "I'm praying for you."],
    ["త్వరగా కోలుకో! దేవుడు నిన్ను దీవించాలి!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ఒక రోజు రాధ మార్కెట్కి వెళ్ళింది.", null, "One day Radha went to the market."],
    ["హఠాత్తుగా ఆమె అంది: \"నా పర్సు ఎక్కడ ఉంది?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["ఆమెకి చాలా కంగారుగా ఉంది.", null, "She was very worried."],
    ["ఒకతను అన్నాడు: \"ఇది మీ పర్సా?\"", null, "A man said: “Is this your wallet?”"],
    ["\"అవును! థాంక్స్!\" అంది రాధ.", null, "“Yes! Thank you!” said Radha."],
    ["చివరికి ఆమెకి సంతోషంగా ఉంది. \"దేవుడికి కృతజ్ఞతలు!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Radha go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
