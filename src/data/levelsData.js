// src/data/levelsData.js

export const ZONES_DATA = [
  {
    id: "zone-1",
    name: "Cyber Village",
    domain: "IT & DPDP Act",
    description: "Learn to navigate online privacy, cyberbullying, and digital safety.",
    levels: [
      {
        id: "1-1",
        title: "The Mysterious Stranger",
        type: "STORY",
        statute: "IT Act Sec 66D",
        unlocked: true,
        xpReward: 100,
        scenario: {
          "en-US": "A player in an online game offers you 500 free gems if you tell them your parent's phone number and the OTP sent to it.",
          "hi-IN": "एक ऑनलाइन गेम में एक खिलाड़ी आपको 500 मुफ्त जेम्स देने की पेशकश करता है यदि आप उन्हें अपने माता-पिता का फोन नंबर और ओटीपी बताते हैं।"
        },
        choices: [
          {
            id: "c1",
            text: {
              "en-US": "Refuse firmly, block the user, and inform a parent.",
              "hi-IN": "मजबूती से मना करें, यूजर को ब्लॉक करें और माता-पिता को बताएं।"
            },
            hpDelta: 10,
            isCorrect: true,
            feedback: "Correct! Never share OTPs or personal contact information online.",
            dossierId: "dossier-it-01"
          },
          {
            id: "c2",
            text: {
              "en-US": "Share the phone number but keep the OTP secret.",
              "hi-IN": "फोन नंबर साझा करें लेकिन ओटीपी गुप्त रखें।"
            },
            hpDelta: -15,
            isCorrect: false,
            feedback: "Unsafe! Sharing personal numbers with strangers opens you up to cyber threats."
          },
          {
            id: "c3",
            text: {
              "en-US": "Share both to get the free gems quickly.",
              "hi-IN": "मुफ्त जेम्स जल्दी पाने के लिए दोनों साझा करें।"
            },
            hpDelta: -25,
            isCorrect: false,
            feedback: "Hazardous! Sharing OTPs leads to financial theft and account hijacking."
          }
        ]
      },
      {
        id: "1-2",
        title: "Photo Privacy Panic",
        type: "STORY",
        statute: "DPDP Act 2023",
        unlocked: false,
        xpReward: 150,
        scenario: {
          "en-US": "An online friend you met last week asks you to send a photo of your school ID card so they can prove you go to the same school.",
          "hi-IN": "पिछले हफ्ते मिला आपका एक ऑनलाइन दोस्त आपसे आपके स्कूल आईडी कार्ड की फोटो भेजने को कहता है।"
        },
        choices: [
          {
            id: "c1",
            text: {
              "en-US": "Refuse to send the ID and adjust your privacy settings.",
              "hi-IN": "आईडी भेजने से मना करें और अपनी गोपनीयता सेटिंग्स समायोजित करें।"
            },
            hpDelta: 10,
            isCorrect: true,
            feedback: "Great job! School IDs contain sensitive data like your address and age.",
            dossierId: "dossier-dpdp-01"
          },
          {
            id: "c2",
            text: {
              "en-US": "Send the photo but blur out your address.",
              "hi-IN": "फोटो भेजें लेकिन अपना पता धुंधला कर दें।"
            },
            hpDelta: -15,
            isCorrect: false,
            feedback: "Risky! School name, photo, and student ID can still be misused."
          }
        ]
      },
      {
        id: "1-3",
        title: "Cyber Shield Reflex Arena",
        type: "ARCADE",
        statute: "IT & DPDP Defense Protocols",
        unlocked: false,
        xpReward: 200,
        targetScore: 50,
        timeLimit: 30
      }
    ]
  }
];
