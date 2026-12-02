export const STORY_QUESTS = {
  1: {
    id: 1,
    title: {
      "en-US": "The School Admission Quest",
      "hi-IN": "स्कूल प्रवेश क्वेस्ट",
    },
    act: {
      "en-US": "Right to Education (RTE Act 2009)",
      "hi-IN": "शिक्षा का अधिकार (RTE Act 2009)",
    },
    scenario: {
      "en-US": "Rahul, a 9-year-old child, arrives at Sunshine Public School seeking admission under the RTE Act. The school clerk refuses entry, stating: 'Without an official birth certificate, admission is impossible!'",
      "hi-IN": "राहुल, एक 9 साल का बच्चा, RTE अधिनियम के तहत प्रवेश पाने के लिए सनशाइन पब्लिक स्कूल आता है। स्कूल का क्लर्क यह कहकर प्रवेश देने से मना कर देता है: 'जन्म प्रमाण पत्र के बिना प्रवेश असंभव है!'",
    },
    choices: {
      "en-US": [
        { text: "Accept the clerk's rule and walk away sad.", hpChange: -40, feedback: "Incorrect! Under Section 14 of the RTE Act 2009, no child can be denied admission due to lack of age proof.", isCorrect: false },
        { text: "Cite Section 14 of the RTE Act and request an alternative age declaration.", hpChange: 0, feedback: "Correct! Section 14 guarantees that lack of birth certificate cannot be grounds for denial.", isCorrect: true, evidence: "RTE Section 14 Certificate" },
        { text: "Call Childline 1098 to report school discrimination immediately.", hpChange: -10, feedback: "Valid safety measure, but quoting the RTE statute directly to administration is the legal remedy here.", isCorrect: false }
      ],
      "hi-IN": [
        { text: "क्लर्क का नियम मानकर चुपचाप वापस चले जाओ।", hpChange: -40, feedback: "गलत! RTE अधिनियम 2009 की धारा 14 के तहत, किसी भी बच्चे को आयु प्रमाण के अभाव में प्रवेश से वंचित नहीं किया जा सकता।", isCorrect: false },
        { text: "RTE अधिनियम की धारा 14 का हवाला दें और वैकल्पिक आयु घोषणा का अनुरोध करें।", hpChange: 0, feedback: "सही! धारा 14 गारंटी देती है कि जन्म प्रमाण पत्र की कमी इनकार का आधार नहीं हो सकती।", isCorrect: true, evidence: "RTE Section 14 Certificate" },
        { text: "स्कूल के भेदभाव की रिपोर्ट करने के लिए तुरंत चाइल्डलाइन 1098 पर कॉल करें।", hpChange: -10, feedback: "यह एक अच्छा उपाय है, लेकिन प्रशासन के सामने RTE कानून का हवाला देना यहाँ सही कानूनी कदम है।", isCorrect: false }
      ]
    }
  },
  2: {
    id: 2,
    title: {
      "en-US": "The Online Stranger & Photo Trap",
      "hi-IN": "ऑनलाइन अजनबी और फोटो जाल",
    },
    act: {
      "en-US": "IT Act & DPDP Act",
      "hi-IN": "IT Act & DPDP Act",
    },
    scenario: {
      "en-US": "An online gaming friend asks Priya (age 12) to send a personal photograph and her home address to unlock a special VIP prize.",
      "hi-IN": "एक ऑनलाइन गेमिंग मित्र प्रिया (आयु 12) से एक विशेष VIP पुरस्कार पाने के लिए अपनी व्यक्तिगत तस्वीर और घर का पता भेजने के लिए कहता है।",
    },
    choices: {
      "en-US": [
        { text: "Send the photo quickly to get the prize.", hpChange: -50, feedback: "Dangerous! Never share personal photos or addresses online. This violates cyber safety rules.", isCorrect: false },
        { text: "Block the user immediately, take a screenshot, and tell a parent or teacher.", hpChange: 0, feedback: "Brilliant! Under IT Act and cyber guidelines, blocking and reporting online grooming protects your privacy.", isCorrect: true, evidence: "Cyber Safety Dossier #1930" }
      ],
      "hi-IN": [
        { text: "पुरस्कार पाने के लिए तुरंत अपनी फोटो भेज दें।", hpChange: -50, feedback: "खतरनाक! ऑनलाइन कभी भी अपनी व्यक्तिगत तस्वीरें या पता साझा न करें।", isCorrect: false },
        { text: "तुरंत यूजर को ब्लॉक करें, स्क्रीनशॉट लें और माता-पिता को बताएं।", hpChange: 0, feedback: "शानदार! आईटी अधिनियम के तहत ऑनलाइन धोखाधड़ी से बचना जरूरी है।", isCorrect: true, evidence: "Cyber Safety Dossier #1930" }
      ]
    }
  },
  3: {
    id: 3,
    title: {
      "en-US": "The Safe vs. Unsafe Touch Protocol",
      "hi-IN": "सुरक्षित बनाम असुरक्षित स्पर्श प्रोटोकॉल",
    },
    act: {
      "en-US": "POCSO Act Protection",
      "hi-IN": "POCSO अधिनियम सुरक्षा",
    },
    scenario: {
      "en-US": "An adult family acquaintance insists on a secret touch/hug that makes Ananya feel extremely uncomfortable and confused.",
      "hi-IN": "परिवार का एक परिचित अनन्या को एक गुप्त स्पर्श देने की जिद करता है जिससे अनन्या असहज महसूस करती है।",
    },
    choices: {
      "en-US": [
        { text: "Keep the secret because adults told you not to tell anyone.", hpChange: -60, feedback: "Incorrect. Under POCSO guidelines, secrets that make you feel uncomfortable are never to be kept.", isCorrect: false },
        { text: "Say 'NO!', move away instantly, and inform a trusted teacher or parent.", hpChange: 0, feedback: "Correct! Saying 'NO' and reporting unsafe touch ensures immediate protection under the POCSO Act.", isCorrect: true, evidence: "POCSO Safety Shield Badge" }
      ],
      "hi-IN": [
        { text: "यह बात किसी को न बताएं और गुप्त रखें।", hpChange: -60, feedback: "गलत! POCSO दिशानिर्देशों के तहत, असहज करने वाले रहस्यों को कभी नहीं छिपाना चाहिए।", isCorrect: false },
        { text: "'ना!' कहें, तुरंत दूर हटें और किसी भरोसेमंद शिक्षक या माता-पिता को सूचित करें।", hpChange: 0, feedback: "सही! 'ना' कहना और असुरक्षित स्पर्श की रिपोर्ट करना POCSO अधिनियम के तहत सुरक्षा प्रदान करता है।", isCorrect: true, evidence: "POCSO Safety Shield Badge" }
      ]
    }
  }
};