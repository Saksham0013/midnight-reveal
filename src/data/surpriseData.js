// Customizable Data File for Surprise Web App

export const SURPRISE_CONFIG = {
  // Target unlock date: 6 December 2026, 12:00 AM NPT (Nepal Time)
  unlockDate: "2026-12-06T00:00:00+05:45",
  unlockDateDisplay: "06 December 2026 · Midnight (Nepal Time)",

  // Passcode settings
  passcode: "0612",
  passcodeHint: "Hint: Try with your birthday date and month 🎂",
  recipientName: "Priyanshu",
  senderName: "Your Lover",

  // Background Music tracks (using high quality public royalty-free acoustic & ambient tracks)
  bgMusicTracks: [
    {
      title: "Luminous Memories (Acoustic Piano)",
      artist: "Ambient Luxury Soundscape",
      url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=luminous-notes-112658.mp3"
    },
    {
      title: "A Sweet Magical Moment",
      artist: "Soft Strings & Harp",
      url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8b422a573.mp3?filename=sweet-moment-11048.mp3"
    }
  ],

  // Cinematic Intro Text
  introGreeting: "Welcome to your secret place...",
  introTitle: "Happy Birthday & Secret Surprise ✨",
  introSubtext: "Turn up your sound, take a deep breath, and get ready for a magical ride made just for you.",

  // Letter
  letter: {
    title: "A Heartfelt Note for You ❤️",
    subtitle: "Note for you",
    content: `Dear Priyanshu,

Happy Birthday to my little baby! ❤️ I hope this birthday brings lots of happiness, love, and beautiful moments into your life. You deserve all the happiness in the world.

I know things between us have changed, and I also know I made a lot of mistakes. But I’ve realized my mistakes now, and I genuinely want to correct them. I still care about you so much.

I love you so much, even after the breakup. If possible, please give me one chance on your birthday to make things right. ❤️

Happy Birthday once again. Take care always. ❤️`
  },

  // Memory Timeline
  // timeline: [
  //   {
  //     id: 1,
  //     year: "The Beginning",
  //     title: "Where It All Started 🌟",
  //     description: "Remember the first day we talked? We went from awkward polite hellos to nonstop chatting in 5 minutes flat!",
  //     image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop"
  //   },
  //   {
  //     id: 2,
  //     year: "Unforgettable Memories",
  //     title: "Late Night Heart-to-Hearts 🌙",
  //     description: "Talking about everything under the stars until 3 AM. Solving life's biggest mysteries over coffee.",
  //     image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=800&auto=format&fit=crop"
  //   },
  //   {
  //     id: 3,
  //     year: "Laughter & Adventures",
  //     title: "Crazy Laughing Fits 🤣",
  //     description: "When we laughed so hard our stomachs hurt and nobody else understood the inside joke!",
  //     image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop"
  //   },
  //   {
  //     id: 4,
  //     year: "Always Together",
  //     title: "Unstoppable Duo 👑",
  //     description: "Through every high and low, standing strong together. Here's to a million more memories!",
  //     image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=800&auto=format&fit=crop"
  //   }
  // ],

  galleryLine: "Our Memorial Moments — Every Smile, Every Memory Forever ✨💕",

  gallery: [
    {
      id: 1,
      url: "/photos/photo1.jpg",
    },
    {
      id: 2,
      url: "/photos/photo2.jpg",
    },
    {
      id: 3,
      url: "/photos/photo3.jpg",
    },
    {
      id: 4,
      url: "/photos/photo4.jpg",
    },
    {
      id: 5,
      url: "/photos/photo5.jpg",
    },
    {
      id: 6,
      url: "/photos/photo6.jpg",
    },
  ],

  // Voice / Media Surprise
  // mediaSurprise: {
  //   title: "A Special Voice & Video Message 🎤",
  //   subtitle: "Press play to listen to a heartfelt note recorded just for you!",
  //   audioSample: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8b422a573.mp3?filename=sweet-moment-11048.mp3",
  //   videoThumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
  //   quote: "“Good friends are like stars. You don’t always see them, but you know they’re always there.”"
  // },

  // Interactive Gift 4 Items
  reasons: [
    "You have the kindest, most empathetic heart ❤️",
    "Your laugh is completely contagious and brightens up any room 🌟",
    "You always listen without judgment and give the best advice 👂",
    "You remember the little things that matter most 🌸",
    "You are incredibly strong and inspire everyone around you 💪",
    "You make every simple conversation feel like an adventure 🚀",
    "Your loyalty is unmatched — a true lover 👑",
    "You have an amazing sense of humor and style ✨",
    "You celebrate my victories like they are your own 🥂",
    "Simply because life is 1000x better with you in it! 💖"
  ],

  luckyWheelOptions: [
    "Unlimited Hugs 🫂",
    "Late Night Gossip Pass 🌙",
    "Coffee Date on Me ☕",
    "Lifetime Secret Keeper 🔒",
    "Forever Lover 💖",
    "Treat Yourself Coupon 🎁",
    "No-Arguments Day Pass 👑",
    "Always Here For You 🤗"
  ],

  memoryGameCards: [
    { id: 1, icon: "👑", name: "Crown" },
    { id: 2, icon: "💎", name: "Diamond" },
    { id: 3, icon: "🌸", name: "Flower" },
    { id: 4, icon: "🎁", name: "Gift" },
    { id: 5, icon: "✨", name: "Sparkle" },
    { id: 6, icon: "❤️", name: "Heart" }
  ],

  // Certificate Details
  certificate: {
    title: "Official Love Certificate",
    subtitle: "This certifies that",
    awardee: "Priyanshu",
    reason: "is officially declared the Best Lover Forever, possessing unmatched kindness, maximum patience, and endless love.",
    issuedBy: "Your Lover",
    sealText: "OFFICIAL SEAL OF LOVE"
  },

  // Finale Page Message
  finaleMessage: "This surprise was made specially for you ❤️",
  finaleSubtext: "Thank you for being the most incredible person in my life. Never stop smiling, shining, and being your awesome self!"
};
