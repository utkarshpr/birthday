/*
 * PERSONALIZE THIS FILE
 * Set the date and time zone for her birthday. The site unlocks at 00:00
 * on that date in the selected IANA time zone (for example Asia/Kolkata).
 * Songs: add `youtubeId` (the part after v= in a YouTube URL) or `audioSrc` (e.g. "assets/songs/tu-hi-meri-shab-hai.mp3")
 * for full-length playback; otherwise the Spotify embed is used (30s preview unless signed in to Spotify).
 * Photos live in public/assets/ and are referenced as "assets/...".
 */
export const CONFIG = {
  herName: "My Love",
  yourName: "Tomato",
  birthday: "2027-01-21", // YYYY-MM-DD
  timeZone: "Asia/Kolkata",
  previewMode: false, // set true only when you want to preview the birthday pages before unlock
  lockMessage: "Every second brings me closer to celebrating you, my cupcake with cream, sprinkles, and a cherry on top 🧁💖 From one nervous little “hey” to that surprise hug in Bhagalpur, you’ve turned my ordinary days into my favorite story. My gur-wali rasmalai, my babe, my boo-boo, you’re the sweetest thing that ever happened to me. Your little birthday world is almost ready, my love. ♡",
  surpriseMessage: [
    "Happy birthday to my cutie pie, my cupcake with cream, sprinkles, and a cherry on top. You’re my gur-wali rasmalai, my babe, my baby, my boo-boo, my love—and my one and only milk-with-carrot, amlaa-and-kari-pataa juice. You make even my silly little words feel like they belong to us. 🥹❤️",
    "Talking to you gives me a kind of sukoon I can’t find anywhere else. With you, I don’t have to pretend or filter myself. I can be thoda pagal, childish, quiet, or unsure, and still feel accepted. I love that I can simply be me with you—and that you make our small chats and ordinary moments feel so special.",
    "I want to be someone who makes you feel loved, safe, respected, and cherished. I know we’ll have difficult days and misunderstandings too, but I want us to keep choosing each other, talking things through, and holding on to the gentle little world we’re building together.",
    "I dream about all the everyday moments ahead: waking up beside you, holding you close before work, picking you up in the evening, coming back to your flat, sharing a hug, and falling asleep knowing we’re together. Big adventures would be lovely, but a whole life of those simple moments with you sounds like my favorite dream.",
    "So here’s my promise, my cupcake: I choose you today, tomorrow, and every day. I want to spend my whole life with you and enjoy every moment of it—laughing, growing, making memories, and loving you for exactly who you are. Happy birthday, my love. You’re my forever rasmalai. ♡"
  ],
  memories: [
    { date: "AUGUST 2–5", title: "The day our story began", text: "It began when I sent you an interest on August 2. You accepted on the 3rd, I said “hey” on the 4th, and on the 5th we started talking properly. A few little messages became the beginning of my favorite story. ♡", image: "" },
    { date: "SEPTEMBER 4", title: "The first time at your home", text: "The first time I came to your home, met your parents, and saw you in that pink dress. We wandered around, sat in the park, and talked. And when it was time to leave, I lifted you up near your gate and kissed you, not wanting to let go. I still hold that memory close to my heart. ♡", image: "" },
    { date: "OCTOBER 10", title: "Our first trip, Sakleshpur", text: "Our first trip together. We spent the whole day laughing, wandering, and enjoying every little moment. Then at night I took you out, and we switched off the car and the lights and kissed like the world had gone quiet. Your warmth, your breath, that song playing softly, and my heart racing. I fell for you all over again. ♡", image: "" },
    { date: "NOVEMBER 17", title: "The day we became official", text: "You came to Bhagalpur for the first time, with your family, to meet me and mine. That was the day we became official. I hugged you and lifted you up, and you weren’t expecting it at all. I still smile every time I remember your face in that moment. ♡", image: "" },
    { date: "NOVEMBER 20", title: "Praying for us", text: "We met again, and this time we went to the temple together and prayed for us and for the people we love. Then I sneaked you into my room, and we kissed, hugged, and held each other like we were making up for every day we’d missed. ♡", image: "" },
    { date: "OUR EVERYDAY", title: "You feel like home", text: "I love imagining our everyday life together: waking up beside you and holding you close before work, picking you up from the office at night, then heading back to your flat. After a long day, a hug and falling asleep together would make everything feel like home. ♡", image: "" },
    { date: "WHAT'S AHEAD", title: "Our next chapters", text: "I want to spend my whole life with you and enjoy every moment of it—from our little adventures and cozy days to all the beautiful, ordinary moments we’ll share side by side. ♡", image: "" }
  ],
  songs: [
    { title: "Apna Bana Le", artist: "Arijit Singh", note: "Because all I want is to be yours, and for you to be mine.", audioSrc: "assets/songs/apna-bana-le.mp3" },
    { title: "Love Me Like You Do", artist: "Ellie Goulding", note: "Love me like you do, and I’ll do the same, forever.", audioSrc: "assets/songs/love-me-like-you-do.mp3" },
    { title: "Kho Sa Gaya Hoon", artist: "", note: "Lost in you, and I don’t want to be found.", audioSrc: "assets/songs/kho-sa-gaya-hoon.mp3" },
    { title: "Rang Lageya", artist: "", note: "You colored my world in shades I never knew existed.", audioSrc: "assets/songs/rang-lageya.mp3" },
    { title: "Tera Hua Sahiba", artist: "", note: "Every road ends at you, my love.", audioSrc: "assets/songs/tera-hua-sahiba.mp3" }
  ],
  answers: [
    {
      question: "Why do I love talking to you so much?",
      paragraphs: [
        "I talk to you because you’re my cutie pieee 🥹 I genuinely feel so happy with you, yaar. Tumse baat karke ek alag hi sukoon milta hai. ❤️",
        "With you, I don’t feel like I have to pretend or be anything else. I can just be myself—thoda pagal, thoda cute—and you still make me feel loved. 🥹💕 No pressure, no expectations, bas hum dono, chhoti chhoti baatein, lots of smiles, and enjoying life together. 🧿❤️",
        "I just want us to keep being this way, making each other happy and creating our little world, one cute moment at a time. Hehe, my cutuuuu cupcake 🐣💗"
      ]
    },
    {
      question: "What does loving you for real mean to me?",
      paragraphs: [
        "I genuinely want to love you for real and make you feel what it’s like when two people love each other fully, honestly, and without holding back. ❤️",
        "I want to be the person who makes you feel loved, safe, and truly special every single day. 🥺❤️"
      ]
    },
    {
      question: "Am I serious about us, even when things get hard?",
      paragraphs: [
        "I promise you one thing: I’m serious about us. I’m not joking or here for something temporary. I genuinely want to build a beautiful life with you. ❤️",
        "I know our journey won’t always be smooth; there’ll be fights, misunderstandings, and difficult days. But I want us to keep choosing each other, hold on a little tighter, and get through everything together.",
        "I want to keep loving you, protecting our bond, and making you feel safe, respected, and loved—today, tomorrow, and for all the days we get together. 🫂❤️"
      ]
    },
    {
      question: "Why do I want to be with you?",
      paragraphs: [
        "Motu, honestly, I want to be with you because with you I feel a kind of peace I don’t really find anywhere else. ❤️",
        "Tumhare saath mujhe kuch prove nahi karna padta, na hi apne aap ko kisi way mein change ya filter karke present karna padta hai. I can just be me. Jo mujhe aata hai, main bol deta hoon. Jo nahi aata, woh bhi honestly bol deta hoon. Agar kuch samajh nahi aata, I can simply say “mujhe nahi pata” without feeling ki tum mujhe judge karogi.",
        "I think that’s one of the biggest reasons why I’m with you. Tumhare saath comfortable hona mere liye sirf “achha lagta hai” wali baat nahi hai. It’s that feeling ki haan, iss insaan ke saamne main apna real self leke aa sakta hoon.",
        "Main stupid ho sakta hoon, childish ho sakta hoon, परेशान kar sakta hoon, apni random baatein bata sakta hoon, kabhi overthink kar sakta hoon… and still feel ki I’m accepted.",
        "I don’t love you just because you make me happy. I love you because with you, I feel like myself. ❤️",
        "Aur shayad mere liye love ka matlab bhi yahi hai—kisi ke saath itna comfortable hona ki silence bhi comfortable lage, baatein bhi effortless lagen, aur apne aap ko hide karne ki zarurat hi na pade.",
        "I don’t want a perfect person or a perfect relationship, Motu. I just want you—the person with whom I can be completely, honestly, unapologetically me. ❤️"
      ]
    },
    {
      question: "Do I want you by my side forever?",
      paragraphs: [
        "I want to be around you forever too. ❤️♾️",
        "And you are my cupcake ❤️ I won’t let you gooooooo 🥺🥺🥺🥺"
      ]
    },
    {
      question: "Why do I want the ordinary moments with you too?",
      paragraphs: [
        "Heyyy Bachaaa 🙈❤️",
        "I know I’ve only known you for 3–4 months, which honestly isn’t a very long time. But it’s surprising how someone can become so special in such a short time.",
        "I genuinely love your company. I love the way we spend time together, our little conversations, silly moments, laughter, and even those moments when we’re doing absolutely nothing. I love how I lose track of time when I’m with you and how even the simplest things become special just because you’re a part of them.",
        "You know what? I don’t think I need every moment with you to be extraordinary. I want the ordinary ones too. I want to sit beside you, hold your hand, talk about the most random things, go on little walks, cook together, travel, tease you, annoy you, and just enjoy having you around.",
        "There’s something about being with you that makes me feel so content. I don’t always need a plan or an occasion to spend time with you. Sometimes, having you around is the entire plan. ❤️",
        "Maybe I haven’t known you for years, but I know how much I cherish the time we spend together. I don’t just want to know the person you are today; I want to keep discovering you, understanding you, growing with you and falling in love with all the little versions of you that I’ll get to know over the years.",
        "I want us to have a lifetime of these little moments. I want to look back years from now and smile at how it all started, how we slowly became each other’s favourite person, and how even after all those years, I’d still be looking forward to spending time with you."
      ]
    }
  ]
  ,gallery: [
    { src: "assets/gallery/us-2.jpg", caption: "Under the golden leaves", alt: "Her standing under golden ginkgo trees by a shrine" },
    { src: "assets/gallery/us-4.jpg", caption: "Sunshine and that smile", alt: "Her shading her eyes under yellow ginkgo leaves" },
    { src: "assets/gallery/us-1.jpg", caption: "Mirror, mirror", alt: "Her mirror selfie in a black coat" },
    { src: "assets/gallery/us-7.jpg", caption: "Pink, golden hour", alt: "Her in a pink saree in golden light" },
    { src: "assets/gallery/us-3.jpg", caption: "Sleepy, soft, and mine", alt: "Her smiling in a sleepy close-up selfie" },
    { src: "assets/gallery/us-5.jpg", caption: "Your smile, even on a video call", alt: "Her smiling on a video call while a birthday cake glows" },
    { src: "assets/gallery/us-8.jpg", caption: "A rose, just for you", alt: "A rose drawn on a napkin" },
    { src: "assets/gallery/us-6.jpg", caption: "Just us", alt: "A selfie of the two of us" },
    { src: "assets/gallery/us-9.jpg", caption: "Sunshine in pink", alt: "Her sitting on a wooden platform in a pink dress under a blue sky" }
  ],
  // Short lines shown one by one after she taps "Open", before the main page.
  introLines: [
    "Before you scroll…",
    "On August 2, I sent a little interest.",
    "On the 4th, I nervously said “hey”.",
    "On September 4, I came to your home for the first time, met your parents, and saw you in that pink dress.",
    "We wandered, sat in the park, and at your gate, I lifted you up and kissed you .",
    "On November 17, we became official.",
    "Every day since has been my favorite.",
    "Everything here is just for you.",
    "Happy birthday, my love ♡"
  ],
  // Heart game: each level needs `goal` points. `message` shows when she clears it.
  gameLevels: [
    { name: "Level 1 · The first “hey”", goal: 8, spawn: 750, speed: 4.2, message: "Aww, look at you! 🥹 You catch hearts as easily as you caught mine with that first “hey”." },
    { name: "Level 2 · Dodge the heartbreaks", goal: 14, spawn: 600, speed: 3.6, message: "You skipped the broken ones, my cutie. That’s us: whatever comes, we hold on to the good and protect it together. 🫂" },
    { name: "Level 3 · Golden days", goal: 22, spawn: 480, speed: 3.1, message: "You did it, my cupcake! ✨ Golden hearts for my golden girl." }
  ],
  gameFinal: [
    "You won, but honestly, I won the day you said yes to me. 🥺",
    "Every heart you caught is one little reason I love you: your smile, your laugh, the way you make ordinary days feel like home.",
    "If you ever drop one, don’t worry. I’ll be right there to catch it, and to catch you too. I’ll lift you up, hold you close, and choose you again and again.",
    "Happy birthday, my forever rasmalai. My heart was always yours. ❤️"
  ],
  scratchHint: "Scratch to reveal a promise",
  scratchMessage: "I’ll lift you up, hold you close, and choose you every single day, my cupcake. 🥹",
  // Quiz: `answer` is the index of the right option. Edit freely.
  quiz: [
    { q: "On which date did I send you an interest?", options: ["July 28", "August 2", "August 15", "September 4"], answer: 1, right: "Yes! The day my favorite story began. ✨", wrong: "Not quite, it was August 2, the day everything began. ♡" },
    { q: "What was the first thing I said to you?", options: ["Hi cutie", "Good morning", "hey", "Hello ji"], answer: 2, right: "Just a nervous little “hey”. 🙈", wrong: "It was just a nervous little “hey”. 🙈" },
    { q: "What were you wearing when I first came to your home?", options: ["A yellow saree", "A pink dress", "A black coat", "A blue kurti"], answer: 1, right: "That pink dress. I still remember it. 💗", wrong: "That pink dress. I still remember it. 💗" },
    { q: "Where did we go on our first trip?", options: ["Goa", "Manali", "Sakleshpur", "Ooty"], answer: 2, right: "Our first trip, and the first of many. 🚗", wrong: "Sakleshpur, our first trip, and the first of many. 🚗" },
    { q: "Where did we become official?", options: ["Bhagalpur", "Patna", "Bengaluru", "Delhi"], answer: 0, right: "Bhagalpur, and you didn’t expect that hug! 🤗", wrong: "Bhagalpur, and you didn’t expect that hug! 🤗" }
  ],
  quizEnd: ["Every answer is a memory I’ll keep forever. I love you, my cupcake. ♡"],
  // Distance map: fill in both places and the distance in km to show it. Leave km as 0 to hide the section.
  distance: { from: "Her city", to: "Bhagalpur", km: 0 },
  dateIdeas: ["A hill drive together", "Sakleshpur, again", "Candlelight dinner", "A long walk and chai", "Movie night at home", "Cooking together"],
  // Daily envelopes: the first opens on this date, then one more each day. Keep spoiler-free.
  envelopeStart: "2026-12-18",
  
dailyEnvelopes: [
  "Warning: six days till I get my hands on you. I've got kisses to give and some very naughty fantasies to fulfil. 😘🔥",

  "I want to pull you close, kiss your lips deeply and make you forget everything except how much I've missed you. 💋",

  "Tonight, I'm thinking about kissing your neck, shoulders and breasts until you can't stop smiling. 😏",

  "Pack something sexy. I want to admire you, pull you close and make you feel irresistible. 🙈",

  "Two days. I'm saving up kisses, dirty whispers and all the attention you've been craving. 🔥",

  "Tomorrow you're finally mine for the evening. Get some rest, sweetheart. I've got plenty of affection to give. 😈",

  "You're finally here. Lock the door, get into my arms and let the kissing begin. I've missed every inch of you. 🫂🔥",

  "Christmas rule: every time you pass me, you owe me a kiss. Every kiss comes with a little extra attention. 🎄💋",

  "I want a slow morning with you, tangled legs, cuddles and kisses all over. No alarms, no interruptions. ❤️",

  "Find a quiet corner. I want to kiss your neck, shoulders and breasts and make you blush. 🤫",

  "Sit on my lap, face me and tell me which of your fantasies you want us to explore first. 😏",

  "Today's dare: blindfold me and take control. I want to see just how naughty your imagination can get. 🙈🔥",

  "One love bite wherever you want. Then it's my turn to leave you a little reminder of me. 😈",

  "Last night of the year. I want dirty whispers, playful spanking and passionate kisses to end it. 🎆",

  "New year, first kiss. Pull me close, wrap your arms around me and don't let me go. 🔥",

  "Wear something that makes you feel sexy. I want to admire you before covering you with kisses. 👗",

  "Tell me your blowjob fantasy, your favourite kind of teasing and everything you've been too shy to ask. I'm listening. 😈",

  "Massage night: warm oil, slow hands, kisses on your back and all the attention you deserve. 🕯️",

  "I want to pull you into a back hug, kiss your neck and whisper something very inappropriate in your ear. 😏",

  "Lights low, music playing, and a private evening of exploring each other's favourite ways to feel loved. 🎵",

  "Tonight you're in charge. Choose your favourite position, set the pace and tell me what you want. 👑",

  "Kiss tax: three before breakfast, three after lunch and unlimited kisses when we're alone. 💋",

  "I want playful spanking, dirty talk, teasing and plenty of reasons to blush. 😈",

  "Stay in bed. I want to cuddle you, kiss your breasts and spoil you with attention instead of letting you get up. 🛏️",

  "One blanket, your body against mine and a whole evening of kisses, teasing and mutual pleasure. 🔥",

  "Look into my eyes while I kiss you slowly. I want you to know exactly how much I desire you. 👀",

  "Slow dancing, my hands around your waist and a passionate kiss when I pull you closer. 💃",

  "Let's share ice cream, feed each other and make a little mess with all those stolen kisses. 🍦",

  "Shower date! Warm water, kisses, playful teasing and absolutely no rushing. 🚿",

  "Phones off tonight. I want to focus on you, your favourite things and making you feel amazing. 📵❤️",

  "Tell me exactly what kind of oral attention you enjoy and what makes you feel most wanted. 😘",

  "A few more nights before your birthday. I'm saving your favourite fantasies and some surprises for the big night. 🌙",

  "Tonight I want to spoil you. Your favourite kisses, breast play, playful spanking and all the affection you can handle. 🫂🔥",

  "One wild night: your favourite positions, dirty whispers, oral pleasure and taking turns making each other feel incredible. No rushing. 😈🔥",

  "HAPPY BIRTHDAY, MY LOVE! ❤️ Your birthday gift is a private night dedicated to your fantasies: your favourite oral adventures, breast play, playful spanking, trying the positions you've been wanting and giving each other all the attention we deserve. Tonight, I want to make you feel absolutely adored. 🎁🔥"
],

  // Secret code that opens the coupons. Change it, and tell her privately.
  couponCode: "1010",
  couponCodeHint: "Our first trip (day and month) 🤫",
  // One unlocks every Saturday and Sunday, plus the extra dates below, in date order.
  couponExtraDates: ["2026-12-25", "2027-01-20"],
  coupons: [
    "Cowgirl night: you take the lead, set the pace, and make me forget everything else. 🤠🔥",
    "The Classic Missionary: slow kisses, intense eye contact, and absolutely nowhere else to be. 💋",
    "Spooning after midnight: close bodies, wandering kisses, and a very difficult time falling asleep. 🌙",
    "Against the wall: one passionate kiss that turns into a night neither of us wants to end. 😈",
    "The Lazy Sunday Special: tangled sheets, warm cuddles, and spontaneous bedroom adventures. ☀️",
    "Reverse the roles: tonight, you make all the rules and I follow your lead. 👑",
    "The Shower Challenge: warm water, slippery kisses, and absolutely no rushing. 🚿",
    "Legs tangled, lips locked: a long night of exploring every kind of kiss. 💋",
    "The Birthday Ride: you choose the playlist, the mood, and how adventurous tonight gets. 🎂🔥",
    "The 2 AM Special: wake me up with kisses and let the night surprise us. 🌙",
    "The Wild Card: choose any fantasy we've both been curious about. No judgment, just fun. 😏",
    "The Grand Finale: an entire night dedicated to each other's pleasure. No distractions, no rushing. 🎁🔥"
  ],
  // Optional: put a recording in public/assets/ and set e.g. "assets/goodnight.mp3"
  goodNightVoice: "",
  waitingTodos: ["Love me a little more today 💗", "Hug me tight 🫂", "Give me a tiny love bite 😋", "Kiss me 😘", "Tell me what you want when you’re hungry 🍜", "Cling to me like a baby koala 🐨"],
  noHints: ["Nope. Nothing. Not telling. 🤐", "Nice try, detective. 🕵️‍♀️", "My lips are sealed with a kiss. 😘", "Ask again and I’ll blush, not tell. ☺️", "Okay, one hint: it’s made with love. That’s all!"],
  // WhatsApp number with country code and no "+" (e.g. "919876543210"). Leave "" to let her pick the chat herself.
  whatsappNumber: "917979012363",
  replyMessage: "Hey Tomato, I saw my birthday world. I love it, and I love you ❤️",
  promises: [
    "I’ll always pick up your call, even when I’m busy.",
    "I’ll choose you, again and again, every single day.",
    "I’ll talk things out with you, even when it’s hard.",
    "I’ll make you feel safe, respected, and loved.",
    "I’ll hold your hand a little tighter on the heavy days.",
    "I’ll be your biggest cheerleader and your softest place to land.",
    "I’ll always lift you up, just like my small baby. 🥹"
  ],
  openWhen: [
    { title: "Open when you miss me", text: "Close your eyes and think of the terrace, the park, and that hug in Bhagalpur. I’m missing you right now too, my cupcake, and every day brings us closer to the next hug. ♡" },
    { title: "Open when you’re sad", text: "You’re not alone, my love. Whatever it is, we’ll get through it together. Take a deep breath, I’m right here, and you’re so loved. 🫂" },
    { title: "Open when you can’t sleep", text: "Think of me holding you close and telling you everything is okay. Sleep well, my babe. I’ll be there in your dreams, and I’ll be there in the morning too. 🌙" },
    { title: "Open when you doubt us", text: "I’m serious about us, always. I’m not going anywhere, and I choose you today, tomorrow, and every day. ❤️" },
    { title: "Open when you need a smile", text: "Remember how you weren’t expecting that hug? Your surprised little face is my favorite memory. Smile for me, my cutuuu cupcake. 🐣" }
  ],
  hiddenNotes: [
    "You found a secret star. You’re my favorite wish. ✦",
    "Another one! I love how you look at everything so carefully. ♡",
    "Psst… I think about you more than you know. 🫶",
    "Last star! You’re the best thing that happened to me this year. ✨"
  ],
  // Shown one at a time by the "Reasons I love you" button. Make them yours!
  reasons: [
    "The way you laugh at your own jokes before you finish them.",
    "How you make ordinary evenings feel like a little celebration.",
    "You’re kind even when nobody is watching.",
    "Your smile fixes bad days faster than anything else.",
    "You listen like what I’m saying really matters.",
    "Silence with you is my favorite kind of comfortable.",
    "You make me want to be a softer, better person.",
    "Because home is wherever you are.",
    "Because with you I never have to pretend or filter myself.",
    "Because you make me feel like I’m enough, even on my thoda pagal, childish days.",
    "The way you accepted my interest on the 3rd and changed my whole story.",
    "You were nervous too when you came to Bhagalpur, and you still walked in with a smile.",
    "Because you didn’t expect that hug, and your surprised face is my favorite memory.",
    "You prayed for us at the temple, and I felt so safe beside you.",
    "Because you make our silly little chats feel so special.",
    "I lose track of time when I’m with you, and I never want to find it again.",
    "Because every goodbye with you feels too early.",
    "You make ordinary evenings feel like a small celebration.",
    "Because you trust me with your heart, and I’ll hold it gently, always.",
    "Your smile in golden light is the prettiest thing I’ve ever seen.",
    "Because you’re my cupcake with cream, sprinkles, and a cherry on top.",
    "You make me want to choose you, again and again, every day.",
    "Because even doing absolutely nothing with you is my favorite plan.",
    "Because I can’t wait to wake up beside you and go home together."
  ]
};
