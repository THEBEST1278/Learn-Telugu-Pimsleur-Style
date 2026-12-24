# Checking the Telugu: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Telugu: *మీరు* with strangers, *నువ్వు* with friends, and the English words people really use. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*నీళ్ళు* → *nīLLu*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `nice-to-meet` | *మిమ్మల్ని కలవడం సంతోషం*: natural when meeting someone? |
| `goodbye` | *వెళ్ళొస్తాను* and *వెళ్ళిరండి*: still what people say on leaving? |
| `no-problem` | *పర్వాలేదు* after *థాంక్స్*: right? |
| `card`, `by-phone` | *కట్టొచ్చా*: the everyday word for may I pay? |
| `no-sugar` | *చక్కెర*, or *పంచదార*, or *షుగర్*? |
| `half-past`, `quarter-past` | *మూడున్నర*, *రెండుంపావు*, *పావు తక్కువ నాలుగు*: how people tell the time? |
| `help` | *కాపాడండి!* as a cry for help |
| `married` | *నాకు పెళ్ళయింది*: natural to a stranger? |
| `promise` | *ఒట్టు!* between friends |
| `wow` | *అయ్యో!* taught as wow, and as oh no |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *దేవుడు దయ తలిస్తే*, *దేవుడు మిమ్మల్ని దీవించాలి*, *దేవుడికి కృతజ్ఞతలు*. Is it fair to everyone, and is it what Telugu Christians say? |
| the family | The words for older and younger brothers and sisters, *మామయ్య* and *అత్తయ్య*: used as the notes say? |
| `moon`, `parrot` (songs) | The rhymes: the words as children sing them? There are several versions. |
| `vemana`, `desam` (songs) | The verse of Vemana and the lines of Gurajada, as schools print them? |
| `psalm` | Psalm 23:1–2 in the old Telugu Bible was written from memory: please check it against a printed Bible. |
| the voices | Do Mohan and Shruti say the spoken spellings (*వెళ్ళొస్తాను*, *నిద్రొస్తోంది*) naturally? |
