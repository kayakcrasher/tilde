// Beginner course for the Lessons tab: real words and phrases, taught first,
// then practised. Plain English throughout — no grammar jargon.
import type { CourseUnit } from "../../types";

export const COURSE: CourseUnit[] = [
  {
    id: "u1",
    title: "First words",
    about: "Say hello, goodbye, please and thank you.",
    lessons: [
      {
        id: "u1-l1",
        title: "Hello!",
        tip: "Esperanto is spelled exactly the way it sounds — one letter, one sound. The stress always falls on the second-to-last syllable: sa-LU-ton.",
        phrases: [
          { t: "Saluton", en: "Hello", pic: "👋" },
          { t: "Bonan tagon", en: "Good day", pic: "☀️", note: "The -n is there because it's a wish: “(I wish you) a good day”." },
          { t: "Bonan matenon", en: "Good morning", pic: "🌅" },
          { t: "Bonan nokton", en: "Good night", pic: "🌙" },
          { t: "Ĝis revido", en: "Goodbye", lit: "Until seeing again", note: "Friends often just say Ĝis! — “Bye!”" },
        ],
      },
      {
        id: "u1-l2",
        title: "Please and thanks",
        tip: "The little hats are part of the letter: ĉ is “ch”, ŝ is “sh”, ĝ is “j” as in jam. No hats on your keyboard? Type an x after the letter: cx = ĉ, sx = ŝ.",
        phrases: [
          { t: "Dankon", en: "Thank you", pic: "🙏" },
          { t: "Bonvolu", en: "Please", lit: "Be so good" },
          { t: "Jes", en: "Yes", pic: "✅" },
          { t: "Ne", en: "No", pic: "❌" },
          { t: "Ne dankinde", en: "You're welcome", lit: "Not worth thanking" },
        ],
      },
      {
        id: "u1-l3",
        title: "How are you?",
        tip: "Put ĉu in front of any sentence to turn it into a yes-or-no question: Vi estas laca (you're tired) → Ĉu vi estas laca? (are you tired?).",
        phrases: [
          { t: "Kiel vi fartas?", en: "How are you?", lit: "How do you fare?" },
          { t: "Bone", en: "Good", pic: "🙂" },
          { t: "Tre bone", en: "Very good", pic: "😄" },
          { t: "Malbone", en: "Bad", pic: "🙁", note: "mal- turns a word into its opposite: bone (well) → malbone (badly)." },
          { t: "Kaj vi?", en: "And you?" },
        ],
      },
    ],
  },
  {
    id: "u2",
    title: "About me",
    about: "Say your name, where you're from, and who's in your family.",
    lessons: [
      {
        id: "u2-l1",
        title: "My name is…",
        tip: "Esperanto verbs never change for the person: mi estas (I am), vi estas (you are), li estas (he is). The -as ending just means “now”.",
        phrases: [
          { t: "Mia nomo estas Ana", en: "My name is Ana" },
          { t: "Kio estas via nomo?", en: "What is your name?" },
          { t: "Mi estas Petro", en: "I am Petro" },
          { t: "mi", en: "I", pic: "🙋" },
          { t: "vi", en: "you", pic: "👉" },
        ],
      },
      {
        id: "u2-l2",
        title: "Where are you from?",
        tip: "“From” is el: Mi estas el Kanado. Languages are said with la and end in -a: la angla (English), la franca (French).",
        phrases: [
          { t: "Mi estas el Irlando", en: "I am from Ireland", pic: "🇮🇪" },
          { t: "De kie vi estas?", en: "Where are you from?", lit: "From where are you?" },
          { t: "Mi loĝas en Londono", en: "I live in London", pic: "🇬🇧" },
          { t: "Mi parolas la anglan", en: "I speak English", lit: "I speak the English" },
          { t: "Mi lernas Esperanton", en: "I am learning Esperanto", note: "The -n marks the thing being learned." },
        ],
      },
      {
        id: "u2-l3",
        title: "My family",
        tip: "Every naming word ends in -o, and -in- makes it female: patro (father) → patrino (mother), frato (brother) → fratino (sister).",
        phrases: [
          { t: "patro", en: "father", pic: "👨" },
          { t: "patrino", en: "mother", pic: "👩" },
          { t: "frato", en: "brother", pic: "👦" },
          { t: "fratino", en: "sister", pic: "👧" },
          { t: "mia familio", en: "my family", pic: "👨‍👩‍👧" },
        ],
      },
    ],
  },
  {
    id: "u3",
    title: "Food & drink",
    about: "Order at a café and say what you like.",
    lessons: [
      {
        id: "u3-l1",
        title: "On the table",
        tip: "Esperanto has one word for “the” — la — and no word for “a”. Kafo means “coffee” or “a coffee”.",
        phrases: [
          { t: "akvo", en: "water", pic: "💧" },
          { t: "kafo", en: "coffee", pic: "☕" },
          { t: "teo", en: "tea", pic: "🍵" },
          { t: "pano", en: "bread", pic: "🍞" },
          { t: "fromaĝo", en: "cheese", pic: "🧀" },
        ],
      },
      {
        id: "u3-l2",
        title: "At the café",
        tip: "When you ask for something, it gets an -n on the end: Unu kafon, bonvolu. The -n marks the thing you want.",
        phrases: [
          { t: "Unu kafon, bonvolu", en: "One coffee, please" },
          { t: "Mi volas teon", en: "I want tea" },
          { t: "Kiom ĝi kostas?", en: "How much is it?", lit: "How much does it cost?" },
          { t: "La menuon, bonvolu", en: "The menu, please", pic: "📋" },
          { t: "Bonan apetiton!", en: "Enjoy your meal!", pic: "🍽️", lit: "Good appetite!" },
        ],
      },
      {
        id: "u3-l3",
        title: "I like it!",
        tip: "-a makes a describing word: bongusto (good taste) → bongusta (tasty). Add -j for more than one: bongustaj pomoj (tasty apples).",
        phrases: [
          { t: "Mi ŝatas kafon", en: "I like coffee" },
          { t: "Mi ne ŝatas fiŝon", en: "I don't like fish" },
          { t: "Mi malsatas", en: "I'm hungry", note: "sata means full; mal-sata means hungry." },
          { t: "Mi soifas", en: "I'm thirsty", pic: "🥤" },
          { t: "Bongusta!", en: "Tasty!", pic: "😋" },
        ],
      },
    ],
  },
  {
    id: "u4",
    title: "Numbers & time",
    about: "Count to ten and talk about today and tomorrow.",
    lessons: [
      {
        id: "u4-l1",
        title: "One to five",
        tip: "Numbers never change, whatever they count: unu kato, du katoj.",
        phrases: [
          { t: "unu", en: "one", pic: "1️⃣" },
          { t: "du", en: "two", pic: "2️⃣" },
          { t: "tri", en: "three", pic: "3️⃣" },
          { t: "kvar", en: "four", pic: "4️⃣" },
          { t: "kvin", en: "five", pic: "5️⃣" },
        ],
      },
      {
        id: "u4-l2",
        title: "Six to ten",
        tip: "Bigger numbers are built like blocks: dek du is twelve (ten two), dudek is twenty (two-ten).",
        phrases: [
          { t: "ses", en: "six", pic: "6️⃣" },
          { t: "sep", en: "seven", pic: "7️⃣" },
          { t: "ok", en: "eight", pic: "8️⃣" },
          { t: "naŭ", en: "nine", pic: "9️⃣" },
          { t: "dek", en: "ten", pic: "🔟" },
        ],
      },
      {
        id: "u4-l3",
        title: "Today and tomorrow",
        tip: "Kioma horo estas? asks the time. Answer with la, the number, and -a: Estas la tria — it's three o'clock.",
        phrases: [
          { t: "hodiaŭ", en: "today", pic: "📅" },
          { t: "morgaŭ", en: "tomorrow", pic: "⏭️" },
          { t: "hieraŭ", en: "yesterday", pic: "⏮️" },
          { t: "Kioma horo estas?", en: "What time is it?", pic: "🕒", lit: "Which hour is it?" },
          { t: "Estas la tria", en: "It's three o'clock", lit: "It is the third" },
        ],
      },
    ],
  },
  {
    id: "u5",
    title: "Out and about",
    about: "Find your way around town and ask for help.",
    lessons: [
      {
        id: "u5-l1",
        title: "Places",
        tip: "-ejo means “a place for”: kafo (coffee) → kafejo (café), lerni (to learn) → lernejo (school).",
        phrases: [
          { t: "la kafejo", en: "the café", lit: "the coffee-place" },
          { t: "la stacidomo", en: "the station", pic: "🚉", lit: "the stop-house" },
          { t: "la lernejo", en: "the school", pic: "🏫", lit: "the learning-place" },
          { t: "la hotelo", en: "the hotel", pic: "🏨" },
          { t: "la necesejo", en: "the toilet", pic: "🚻", lit: "the necessary-place" },
        ],
      },
      {
        id: "u5-l2",
        title: "Where is it?",
        tip: "Kie estas…? means “Where is…?” — put any place on the end.",
        phrases: [
          { t: "Kie estas la stacidomo?", en: "Where is the station?" },
          { t: "maldekstre", en: "on the left", pic: "⬅️" },
          { t: "dekstre", en: "on the right", pic: "➡️" },
          { t: "rekte antaŭen", en: "straight ahead", pic: "⬆️", lit: "straight forwards" },
          { t: "Ĉu estas proksime?", en: "Is it near?" },
        ],
      },
      {
        id: "u5-l3",
        title: "Help!",
        tip: "Pardonu is your magic word: it means both “sorry” and “excuse me”.",
        phrases: [
          { t: "Pardonu", en: "Excuse me" },
          { t: "Mi ne komprenas", en: "I don't understand" },
          { t: "Bonvolu helpi min", en: "Please help me", pic: "🆘" },
          { t: "Ĉu vi parolas la anglan?", en: "Do you speak English?" },
          { t: "Malrapide, bonvolu", en: "Slowly, please", pic: "🐢" },
        ],
      },
    ],
  },
  {
    id: "u6",
    title: "Everyday verbs",
    about: "Say what you, she and we do — now, before and later.",
    lessons: [
      {
        id: "u6-l1",
        title: "I…",
        tip: "Every action word ends in -as for “now”, whoever is doing it: mi manĝas, vi manĝas, ŝi manĝas.",
        phrases: [
          { t: "Mi manĝas", en: "I eat", pic: "🍽️" },
          { t: "Mi trinkas", en: "I drink", pic: "🥛" },
          { t: "Mi dormas", en: "I sleep", pic: "😴" },
          { t: "Mi laboras", en: "I work", pic: "💼" },
          { t: "Mi legas", en: "I read", pic: "📖" },
        ],
      },
      {
        id: "u6-l2",
        title: "You, she, we",
        tip: "Only the little word for who changes: mi (I), vi (you), li (he), ŝi (she), ni (we), ili (they).",
        phrases: [
          { t: "Vi parolas", en: "You speak", pic: "🗣️" },
          { t: "Ŝi kantas", en: "She sings", pic: "🎤" },
          { t: "Li kuiras", en: "He cooks", pic: "🍳" },
          { t: "Ni ludas", en: "We play", pic: "⚽" },
          { t: "Ili dancas", en: "They dance", pic: "💃" },
        ],
      },
      {
        id: "u6-l3",
        title: "Before and later",
        tip: "Change the ending to change the time: -is for the past, -os for the future. Mi iris (I went), mi iros (I will go).",
        phrases: [
          { t: "Mi havas hundon", en: "I have a dog", pic: "🐕" },
          { t: "Mi iras hejmen", en: "I'm going home", pic: "🏠", note: "An -n on a place shows where you're heading: hejmen = homewards." },
          { t: "Mi estas feliĉa", en: "I am happy", pic: "😊" },
          { t: "Mi iris", en: "I went", pic: "⏪" },
          { t: "Mi iros", en: "I will go", pic: "⏩" },
        ],
      },
    ],
  },
];
