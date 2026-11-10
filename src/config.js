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
  lockMessage: "Every second brings me closer to celebrating you, my cupcake with cream, sprinkles, and a cherry on top 🧁💖 My gur-wali rasmalai, my babe, my baby, my boo-boo—you make my world sweeter than milk-with-carrot or amlaa-kari-pataa juice ever could. Your little birthday world is almost ready, my love. ♡",
  surpriseMessage: [
    "Happy birthday to my cutie pie, my cupcake with cream, sprinkles, and a cherry on top. You’re my gur-wali rasmalai, my babe, my baby, my boo-boo, my love—and my one and only milk-with-carrot, amlaa-and-kari-pataa juice. You make even my silly little words feel like they belong to us. 🥹❤️",
    "Talking to you gives me a kind of sukoon I can’t find anywhere else. With you, I don’t have to pretend or filter myself. I can be thoda pagal, childish, quiet, or unsure, and still feel accepted. I love that I can simply be me with you—and that you make our small chats and ordinary moments feel so special.",
    "I want to be someone who makes you feel loved, safe, respected, and cherished. I know we’ll have difficult days and misunderstandings too, but I want us to keep choosing each other, talking things through, and holding on to the gentle little world we’re building together.",
    "I dream about all the everyday moments ahead: waking up beside you, holding you close before work, picking you up in the evening, coming back to your flat, sharing a hug, and falling asleep knowing we’re together. Big adventures would be lovely, but a whole life of those simple moments with you sounds like my favorite dream.",
    "So here’s my promise, my cupcake: I choose you today, tomorrow, and every day. I want to spend my whole life with you and enjoy every moment of it—laughing, growing, making memories, and loving you for exactly who you are. Happy birthday, my love. You’re my forever rasmalai. ♡"
  ],
  memories: [
    { date: "AUGUST 2–5", title: "The day our story began", text: "It began when I sent you an interest on August 2. You accepted on the 3rd, I said “hey” on the 4th, and on the 5th we started talking properly. A few little messages became the beginning of my favorite story. ♡", image: "" },
    { date: "SEPTEMBER 4", title: "A moment I keep close", text: "The day I came over to your home. We sat together on your terrace, took a walk through the park, and shared that unforgettable moment when I lifted you up and kissed you. I still hold that memory close to my heart. ♡", image: "" },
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
    }
  ]
  ,gallery: [
    { src: "assets/gallery/photo-1.svg", caption: "Sunset walks", alt: "Placeholder photo: sunset walks" },
    { src: "assets/gallery/photo-2.svg", caption: "Late night chai", alt: "Placeholder photo: late night chai" },
    { src: "assets/gallery/photo-3.svg", caption: "Road trips", alt: "Placeholder photo: road trips" },
    { src: "assets/gallery/photo-4.svg", caption: "Lazy Sundays", alt: "Placeholder photo: lazy Sundays" }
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
    "Because home is wherever you are."
  ]
};
