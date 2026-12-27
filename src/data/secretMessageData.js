// Editable secret message data for "Something I Have Not Told You Yet..."

export const SECRET_MESSAGE_DATA = {
  heading: 'Something I Have Not Told You Yet...',
  envelopeLabel: 'Sealed Whisper for Azghai',
  unlockPrompt: 'Click to unseal this message',
  mainMessage: `Hey Azghai, ❤️🥹

I don't really know how to start this letter, but I just wanted to tell you a few things that I don't always say properly.

Sometimes I act normal and don't express much, but that doesn't mean I don't think about you or the little things we share. 🫶🏻

It's funny how everything started with a Java lab exam. 😂 Who would have thought that those small conversations would become such a big part of our lives? ❤️

We've had some really happy moments, and we've also had days when things weren't easy between us. Sometimes we understood each other, sometimes we didn't, and sometimes we made things harder than they needed to be. But all those moments have taught me that understanding someone takes time and patience. 🥺

And Azghai, one thing I want to say... 💌

You are the best in my life (nanum best tha ennaku theriyum unoda life la 😌😂❤️)

Ni solve panna neriya problem irukalam seriya, but the first one is me okie? 😂🙈 Neriya time na unniya kasta paduthiiruken. Sorry di Azghai, seriya? 🥺❤️ Niyum nanum inum neriya travel panalam seriya. ✈️🌍 Na una miss pana kudathunu iruken my love. 🫂💗

Ennaku theriyum na neriya situation proper handle pani irukanum tha, but na yen atha panalanu therila. Maybe na una vida small boy pola. 🥲 Sorry di, over possessive aguthu chinna chinna stuff kum na irukanum nu nanaikuren yen therila. I will change. ❤️‍🩹

But sometimes it will continue with memories and kutty fights... supa mukkiiii! 😂💕 Actually normal la irukuratha vida kovathula irukura apo semma cute ah irupa! 😭❤️ Azgha irupa, I love it more di Azghaiii! 😘🫶🏻

I don't know exactly what every day ahead will look like, but I hope we keep choosing kindness, patience and understanding with each other, my love. 🥹❤️

Happy New Year 2027, Azghai! 🎆❤️🥂

Thank you for being a part of my life. 🧸

With lots of love,

Aries ❤️🫂`,
  extraNotes: [
    {
      id: 'sec-note-1',
      label: "Things I Don't Say Often 💗",
      teaser: 'A little note from my heart...',
      message: `Sometimes I don't express things properly, but that doesn't mean you aren't important to me. ❤️ I have so many little things I want to tell you, but somehow I keep them to myself. Maybe I'm not always good at expressing things. 🥺

Ama na unkita na epovomae olunga pesunathae illa, ennakae kastama tha irukum yen eppdi pandrom nu. 😭 But na mathavanga kita ellam mostly crt explain paniren, unkita tha miss panidren. 😂 Still ni enna nu sometimes understand pani solliruva. 🫶🏻

Apram na 12 la oru ponna love pana di, unakku theriyathu! 😂 Etthu actually seriya, ava peru Vinisha di seriya. 🥺❤️`,
    },
    {
      id: 'sec-note-2',
      label: "Okay, I Know I'm Difficult 😂",
      teaser: 'Okay... hear me out 😅',
      message:
        "I know I can be over-possessive and sometimes make a big deal out of small things. I'm not perfect, di. I know there are situations where I should have handled things better. I'm genuinely trying to understand you better and improve myself. Konjam patience kuduthuko, okay? 😂❤️",
    },
    {
      id: 'sec-note-3',
      label: 'One Little Request 🥺',
      teaser: 'Just one small thing...',
      message: `Whenever something bothers us, let's try to talk about it instead of keeping it inside. 💗 I don't want small misunderstandings to take away our happy moments. 🫂

Ni sollamata nu theriyum di, na thana ketkuren, solu seriya. 🥺 Na una judge pana matta seriya. ❤️ Ethachi venum na kelu di, okva? Summa silenta irukatha. 🥹 Mudincha seiya poren, illa na mudiyathu solliruven okva. 🤝💕

Apram Hyderabad pora dailyum video call panu. 📱❤️ Nama fit check panalam seriya! 😂 Nanum husband material tha di okva! 😎💍

Apram yen sakalathi kittiyum sakalathan kittiya duo vituru okva! 😂 Oru high level possessive aguthu di, na enna pandrathu! 🙈❤️

"ENNAKKU NI UNNAKU NA" 🥹❤️

Apram unga appa kita solliru, marriage ku apram kuda eppdi pesitu iruntha avolotha okva! 😂 Etho ponna azhaga kuduthu irukaru, athukaga manichi viduren seriya! 😌❤️

Yaarachi una hurt pana sollu seriya, avangala chinapinama aikiralam okva! 😂😂 Mukkiyama unga vituku mela irukura antha kelavi (grandma)! 😭🤣

Seri ya, my love? 🫂💗😘`,
    },
  ],
};

export const SECRET_STORAGE_KEY = 'azghai_secret_section_v6';

const PRIOR_STORAGE_KEYS = [
  'azghai_secret_section_v5',
  'azghai_secret_section_v4',
  'azghai_secret_section_v3',
  'azghai_secret_section_v2',
];

const OLD_MAIN_MESSAGE = `Sometimes I act calm on the outside, especially when life gets busy, so I don't always pause to tell you this properly:\n\nFrom the afternoon of our Java lab exam to watching you get placed at Insight Global, admiring your strength has quietly become one of my favourite parts of life. Even on days we disagreed or faced hard conversations, I always respected how genuine your heart is.\n\nThank you for letting me be part of these memories with you, Azghai.`;

const NOTE_2_DEFAULT_V3 = "I know I can be over-possessive and sometimes make a big deal out of small things. I'm not perfect, di. I know there are situations where I should have handled things better. I'm genuinely trying to understand you better and improve myself. Konjam patience kuduthuko, okay? 😂❤️";

const PRIOR_DEFAULT_NOTE_2 = {
  'azghai_secret_section_v5': NOTE_2_DEFAULT_V3,
  'azghai_secret_section_v4': NOTE_2_DEFAULT_V3,
  'azghai_secret_section_v3': NOTE_2_DEFAULT_V3,
  'azghai_secret_section_v2':
    'I bragged about your Insight Global placement in my head way more times than I admitted out loud. You earned every bit of it.',
};

export function migrateLegacySecretMessages() {
  try {
    if (window.localStorage.getItem(SECRET_STORAGE_KEY)) return;

    const customMessages = {};
    let customMainMessage = null;
    for (const key of PRIOR_STORAGE_KEYS) {
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      let saved = null;
      try {
        saved = JSON.parse(raw);
      } catch {
        continue;
      }
      if (
        !customMainMessage &&
        typeof saved?.mainMessage === 'string' &&
        saved.mainMessage !== OLD_MAIN_MESSAGE
      ) {
        customMainMessage = saved.mainMessage;
      }
      const notes = Array.isArray(saved?.extraNotes) ? saved.extraNotes : [];
      const note2 = notes.find((n) => n.id === 'sec-note-2');
      if (
        !customMessages['sec-note-2'] &&
        typeof note2?.message === 'string' &&
        note2.message !== PRIOR_DEFAULT_NOTE_2[key]
      ) {
        customMessages['sec-note-2'] = note2.message;
      }
    }

    const migrated = {
      ...SECRET_MESSAGE_DATA,
      mainMessage: customMainMessage ?? SECRET_MESSAGE_DATA.mainMessage,
      extraNotes: SECRET_MESSAGE_DATA.extraNotes.map((note) =>
        note.id === 'sec-note-2' && customMessages['sec-note-2']
          ? { ...note, message: customMessages['sec-note-2'] }
          : note
      ),
    };

    window.localStorage.setItem(SECRET_STORAGE_KEY, JSON.stringify(migrated));
  } catch {
    // Ignore storage restrictions
  }
}
