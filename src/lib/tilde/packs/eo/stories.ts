import type { Story } from "../../types";

export const STORIES: Story[] = [
  // ---- easy: present tense ----
  {
    id: "eo-mia-kato",
    title: "Mia kato Mikso",
    level: "facil",
    text: "Mi havas katon. Ŝi nomiĝas Mikso. Ŝi estas malgranda kaj nigra, kun blankaj piedoj. Matene Mikso manĝas fiŝon kaj trinkas iom da lakto. Poste ŝi dormas sur mia lito la tutan tagon. Vespere ŝi ludas en la ĝardeno kaj ĉasas birdojn, sed ŝi neniam kaptas ilin. Mikso ne ŝatas la hundon de la najbaro. Kiam ŝi vidas lin, ŝi tuj kuras en la domon.",
    en: "I have a cat. She's called Mikso. She's small and black, with white feet. In the morning Mikso eats fish and drinks a little milk. Then she sleeps on my bed all day. In the evening she plays in the garden and hunts birds, but she never catches them. Mikso doesn't like the neighbour's dog. When she sees him, she runs straight into the house.",
    questions: [
      { q: "What colour are Mikso's feet?", options: ["Black", "White", "Brown", "Grey"], answer: 1 },
      { q: "Where does Mikso sleep during the day?", options: ["In the garden", "On the narrator's bed", "In the kitchen", "At the neighbour's"], answer: 1 },
      { q: "What does she do in the evening?", options: ["She plays and hunts birds", "She watches TV", "She sleeps", "She visits the dog"], answer: 0 },
      { q: "What happens when she sees the neighbour's dog?", options: ["She plays with him", "She runs into the house", "She chases him", "She sits and waits"], answer: 1 },
    ],
  },
  {
    id: "eo-tago-de-pablo",
    title: "La tago de Pablo",
    level: "facil",
    text: "Pablo loĝas en Madrido, sed li parolas Esperanton. Li vekiĝas je la sepa kaj trinkas kafon kun pano kaj fromaĝo. Poste li iras al la laborejo per biciklo. Li laboras en biblioteko. Tagmeze li manĝas en kafejo kun sia amikino Ana. Vespere Pablo legas aŭ skribas leterojn al amikoj en aliaj landoj. Li havas amikojn en Japanio, Brazilo kaj Pollando!",
    en: "Pablo lives in Madrid, but he speaks Esperanto. He wakes up at seven and drinks coffee with bread and cheese. Then he cycles to work. He works in a library. At midday he eats in a café with his friend Ana. In the evening Pablo reads or writes letters to friends in other countries. He has friends in Japan, Brazil and Poland!",
    questions: [
      { q: "Where does Pablo live?", options: ["Lisbon", "Warsaw", "Madrid", "Tokyo"], answer: 2 },
      { q: "How does he get to work?", options: ["By bus", "By bike", "On foot", "By car"], answer: 1 },
      { q: "Where does he work?", options: ["In a café", "In a school", "In a hospital", "In a library"], answer: 3 },
      { q: "Who does he write letters to?", options: ["Friends in other countries", "His boss", "His parents", "Ana"], answer: 0 },
    ],
  },
  {
    id: "eo-la-bazaro",
    title: "Sabato ĉe la bazaro",
    level: "facil",
    text: "Ĉiun sabaton mi iras al la bazaro kun mia avino. La bazaro estas granda kaj plena de homoj. Mia avino aĉetas legomojn, ovojn kaj florojn. Mi ŝatas la fruktojn: la pomoj estas ruĝaj kaj dolĉaj. Unu vendisto ĉiam donas al mi pomon senpage, ĉar mi estas lia plej juna kliento. Poste ni trinkas teon en malgranda kafejo kaj mia avino rakontas pri sia infanaĝo.",
    en: "Every Saturday I go to the market with my grandmother. The market is big and full of people. My grandmother buys vegetables, eggs and flowers. I like the fruit: the apples are red and sweet. One seller always gives me an apple for free, because I'm his youngest customer. Afterwards we drink tea in a small café and my grandmother tells stories about her childhood.",
    questions: [
      { q: "Who does the narrator go to the market with?", options: ["Their mother", "Their grandmother", "A friend", "Nobody"], answer: 1 },
      { q: "What does the grandmother buy?", options: ["Bread and cheese", "Meat and fish", "Vegetables, eggs and flowers", "Clothes"], answer: 2 },
      { q: "Why does the seller give the narrator a free apple?", options: ["It's their birthday", "The apples are old", "They're his youngest customer", "The grandmother asks him to"], answer: 2 },
      { q: "What do they do after the market?", options: ["Go home", "Drink tea in a café", "Go to the park", "Cook lunch"], answer: 1 },
    ],
  },
  // ---- medium: past and future ----
  {
    id: "eo-la-kongreso",
    title: "Mia unua kongreso",
    level: "medio",
    text: "Pasintan someron mi vojaĝis al mia unua Universala Kongreso de Esperanto. Mi timis, ĉar mi lernis la lingvon nur dum ses monatoj. Sed jam la unuan tagon mi renkontis knabinon el Koreio kaj viron el Kenjo, kaj ni parolis dum horoj. Ni vizitis la urbon kune, manĝis en etaj restoracioj kaj kantis ĝis noktomezo. Venontjare la kongreso okazos en alia lando. Mi certe iros denove, kaj ĉi-foje mi ne timos!",
    en: "Last summer I travelled to my first World Esperanto Congress. I was afraid, because I had only been learning the language for six months. But on the very first day I met a girl from Korea and a man from Kenya, and we talked for hours. We visited the town together, ate in little restaurants and sang until midnight. Next year the congress will take place in another country. I'll definitely go again, and this time I won't be afraid!",
    questions: [
      { q: "How long had the narrator been learning Esperanto?", options: ["Six weeks", "Six months", "Six years", "One year"], answer: 1 },
      { q: "Who did they meet on the first day?", options: ["Their teacher", "A girl from Korea and a man from Kenya", "Old friends from school", "Nobody"], answer: 1 },
      { q: "What did they do until midnight?", options: ["Studied", "Sang", "Worked", "Travelled"], answer: 1 },
      { q: "What does the narrator plan for next year?", options: ["To stay at home", "To teach Esperanto", "To go to the congress again", "To learn another language"], answer: 2 },
    ],
  },
  {
    id: "eo-perdita-slosilo",
    title: "La perdita ŝlosilo",
    level: "medio",
    text: "Hieraŭ vespere mi revenis hejmen tre malfrue kaj ne trovis mian ŝlosilon. Mi serĉis en ĉiuj poŝoj kaj en mia sako, sed ĝi ne estis tie. Pluvis, kaj mi estis malseka kaj laca. Fine mi telefonis al mia najbarino, kiu havas duan ŝlosilon. Ŝi venis en piĵamo kaj ridis, kiam ŝi vidis min. Hodiaŭ matene mi trovis la ŝlosilon — en mia ŝuo! Morgaŭ mi aĉetos al ŝi florojn por danki ŝin.",
    en: "Last night I got home very late and couldn't find my key. I searched all my pockets and my bag, but it wasn't there. It was raining, and I was wet and tired. In the end I phoned my neighbour, who has a spare key. She came in her pyjamas and laughed when she saw me. This morning I found the key — in my shoe! Tomorrow I'll buy her flowers to thank her.",
    questions: [
      { q: "What was the weather like?", options: ["Sunny", "Snowy", "Rainy", "Windy"], answer: 2 },
      { q: "Who helped the narrator?", options: ["A police officer", "Their neighbour", "Their brother", "A locksmith"], answer: 1 },
      { q: "Where was the key?", options: ["In a pocket", "In the bag", "In a shoe", "Under the door"], answer: 2 },
      { q: "What will the narrator do tomorrow?", options: ["Buy flowers for the neighbour", "Change the lock", "Make a new key", "Move house"], answer: 0 },
    ],
  },
  {
    id: "eo-vojago-al-la-maro",
    title: "Vojaĝo al la maro",
    level: "medio",
    text: "Venontan semajnon nia familio veturos al la maro. Ni restos dum dek tagoj en malgranda domo apud la plaĝo. Mia patro jam aĉetis novan fiŝkaptilon, kaj mia fratino volas lerni surfi. Mi legos librojn kaj naĝos ĉiutage. Pasintjare ni iris al la montoj, sed pluvis preskaŭ ĉiun tagon, kaj ni ludis kartojn en la hotelo. Ĉi-jare, laŭ la radio, la vetero estos varma kaj suna.",
    en: "Next week our family will drive to the sea. We'll stay for ten days in a small house next to the beach. My father has already bought a new fishing rod, and my sister wants to learn to surf. I'll read books and swim every day. Last year we went to the mountains, but it rained almost every day, and we played cards in the hotel. This year, according to the radio, the weather will be warm and sunny.",
    questions: [
      { q: "How long will the family stay?", options: ["A weekend", "Ten days", "A month", "Two weeks"], answer: 1 },
      { q: "What does the sister want to do?", options: ["Fish", "Read", "Learn to surf", "Play cards"], answer: 2 },
      { q: "Where did they go last year?", options: ["To the sea", "To the mountains", "To a big city", "Nowhere"], answer: 1 },
      { q: "Why did they play cards last year?", options: ["It rained a lot", "They were bored of the beach", "It was too hot", "The father lost his rod"], answer: 0 },
    ],
  },
  // ---- hard: conditional and -u ----
  {
    id: "eo-se-mi-gajnus",
    title: "Se mi gajnus milionon",
    level: "dificil",
    text: "Se mi gajnus milionon, mi ne ĉesus labori — mi ŝatas mian laboron. Sed mi aĉetus domon kun granda ĝardeno, kaj mi plantus tie arbojn kaj florojn. Mi vojaĝus ĉirkaŭ la mondo kun mia edzino, kaj ni vizitus ĉiujn niajn Esperanto-amikojn. Parton de la mono mi donus al la lernejo de mia vilaĝo, por ke la infanoj havu novajn komputilojn. Mia edzino diras: “Ne revu tro multe — unue aĉetu bileton!”",
    en: "If I won a million, I wouldn't stop working — I like my job. But I'd buy a house with a big garden, and I'd plant trees and flowers there. I'd travel around the world with my wife, and we'd visit all our Esperanto friends. Part of the money I'd give to my village school, so that the children could have new computers. My wife says: “Don't dream too much — buy a ticket first!”",
    questions: [
      { q: "Would the narrator stop working?", options: ["Yes, at once", "No, they like their job", "Only for a year", "They don't have a job"], answer: 1 },
      { q: "What would they plant in the garden?", options: ["Vegetables", "Trees and flowers", "Nothing", "Fruit"], answer: 1 },
      { q: "What would the school get?", options: ["New computers", "A new building", "Books", "A garden"], answer: 0 },
      { q: "What does the wife point out?", options: ["They should save the money", "They haven't bought a ticket", "They should move to the city", "They already won"], answer: 1 },
    ],
  },
  {
    id: "eo-letero-al-nova-instruisto",
    title: "Letero al nova instruisto",
    level: "dificil",
    text: "Kara Tomaso, bonvenon al nia lernejo! Jen kelkaj konsiloj por via unua semajno. Venu frue lundon — la direktoro volas montri al vi la klasĉambrojn. Ne timu la infanojn: ili estas laŭtaj, sed tre afablaj. Se vi havus problemon, demandu min aŭ Martan; ni ĉiam volonte helpus. Kaj ne forgesu: vendrede ni ĉiuj manĝas kune en la kantino. Estus bonege, se vi venus! Ĝuu vian unuan semajnon. Amike, Lena",
    en: "Dear Tomaso, welcome to our school! Here are some tips for your first week. Come early on Monday — the head teacher wants to show you the classrooms. Don't be afraid of the children: they're loud, but very kind. If you had a problem, ask me or Marta; we'd always be happy to help. And don't forget: on Fridays we all eat together in the canteen. It would be great if you came! Enjoy your first week. Best wishes, Lena",
    questions: [
      { q: "Why should Tomaso come early on Monday?", options: ["To meet the parents", "The head teacher will show him the classrooms", "There's a test", "To set up the canteen"], answer: 1 },
      { q: "How does Lena describe the children?", options: ["Quiet and shy", "Loud but kind", "Lazy", "Rude"], answer: 1 },
      { q: "Who can Tomaso ask for help?", options: ["Only the head teacher", "Lena or Marta", "The children", "Nobody"], answer: 1 },
      { q: "What happens on Fridays?", options: ["A staff meeting", "Everyone eats together in the canteen", "The school closes early", "A football match"], answer: 1 },
    ],
  },
  {
    id: "eo-la-revo-de-zamenhof",
    title: "La revo de Zamenhof",
    level: "dificil",
    text: "Ludoviko Zamenhof kreskis en Bjalistoko, urbo kie oni parolis multajn lingvojn: la polan, la rusan, la germanan kaj la jidan. Li vidis, ke homoj ofte ne komprenis unu la alian kaj tial malamis unu la alian. Li revis: “Se ĉiuj homoj havus komunan duan lingvon, ili povus paroli kiel fratoj.” En 1887 li publikigis sian lingvon. Li ne volis, ke ĝi anstataŭu la naciajn lingvojn — nur ke ĝi estu ponto inter ili. Hodiaŭ homoj en pli ol cent landoj parolas Esperanton.",
    en: "Ludwik Zamenhof grew up in Białystok, a town where people spoke many languages: Polish, Russian, German and Yiddish. He saw that people often didn't understand one another and so hated one another. He dreamed: “If all people had a shared second language, they could talk like brothers.” In 1887 he published his language. He didn't want it to replace national languages — only to be a bridge between them. Today people in more than a hundred countries speak Esperanto.",
    questions: [
      { q: "Where did Zamenhof grow up?", options: ["Warsaw", "Białystok", "Moscow", "Berlin"], answer: 1 },
      { q: "What problem did he see?", options: ["People were poor", "People didn't understand one another", "There were no schools", "Books were too expensive"], answer: 1 },
      { q: "What did he want Esperanto to be?", options: ["A replacement for all languages", "A secret code", "A bridge between languages", "A language for scientists only"], answer: 2 },
      { q: "When did he publish the language?", options: ["1787", "1887", "1917", "1987"], answer: 1 },
    ],
  },
];
