// src/data/questsData.js

export const QUESTS_DATA = {
  // STAGE 1: POCSO - Personal Safety
  1: {
    id: 1,
    title: "Safe Touch & Personal Boundaries",
    category: "POCSO Act 2012 (Section 19)",
    type: "story",
    statute: "POCSO Act 2012",
    points: 150,
    scenario: "An adult relative asks you to keep a 'secret' involving an uncomfortable physical touch and tells you not to tell your parents.",
    choices: [
      {
        id: "c1",
        text: "Say NO firmly, leave the area immediately, and tell a trusted adult.",
        isCorrect: true,
        hpDelta: 10,
        feedback: "Correct! You have the right to bodily autonomy. Never keep uncomfortable touch a secret.",
        evidence: "POCSO Protection Dossier #01"
      },
      {
        id: "c2",
        text: "Keep the secret so you don't upset the family.",
        isCorrect: false,
        hpDelta: -20,
        feedback: "Hazardous! Under POCSO Act Sec 19, uncomfortable touch must be reported immediately."
      },
      {
        id: "c3",
        text: "Ignore it and hope it does not happen again.",
        isCorrect: false,
        hpDelta: -15,
        feedback: "Unsafe! Always seek help from a trusted parent, teacher, or Childline (1098)."
      }
    ]
  },

  // STAGE 2: Digital Privacy & IT Act
  2: {
    id: 2,
    title: "Cyber Privacy & Scam Spotter",
    category: "IT Act 2000 (Sec 66D)",
    type: "story",
    statute: "IT Act 2000",
    points: 150,
    scenario: "A gamer online promises free in-game currency if you share your parent's phone number and the OTP sent to their phone.",
    choices: [
      {
        id: "c1",
        text: "Refuse firmly, block the user, and inform a parent.",
        isCorrect: true,
        hpDelta: 10,
        feedback: "Correct! Sharing OTPs leads to financial fraud and account hijacking.",
        evidence: "Cyber Safety Dossier #02"
      },
      {
        id: "c2",
        text: "Share the phone number but keep the OTP secret.",
        isCorrect: false,
        hpDelta: -10,
        feedback: "Risky! Sharing personal contact numbers with strangers opens you up to cyber harassment."
      },
      {
        id: "c3",
        text: "Share both the phone number and OTP to get the free items quickly.",
        isCorrect: false,
        hpDelta: -25,
        feedback: "Hazardous! Section 66D of the IT Act penalizes cheating by impersonation online."
      }
    ]
  },

  // STAGE 3: Zone 1 Boss Arcade Arena (Cyber Shield)
  3: {
    id: 3,
    title: "Cyber Shield Reflex Arena",
    category: "Zone 1 Boss Challenge",
    type: "arcade",
    points: 250,
    threatPool: [
      { id: 's1', label: '🔒 Strong Password', isSafe: true, color: 'bg-emerald-500 border-emerald-300' },
      { id: 's2', label: '🛡️ 2FA Enabled', isSafe: true, color: 'bg-teal-500 border-teal-300' },
      { id: 's3', label: '📞 Helpline 1098', isSafe: true, color: 'bg-blue-500 border-blue-300' },
      { id: 't1', label: '⚠️ Free Robux Scam', isSafe: false, color: 'bg-rose-500 border-rose-300' },
      { id: 't2', label: '👾 Fake Virus Alert', isSafe: false, color: 'bg-purple-600 border-purple-300' },
      { id: 't3', label: '🎣 Phishing Link', isSafe: false, color: 'bg-amber-600 border-amber-300' }
    ]
  },

  // STAGE 4: RTE Act - School Admission Quest
  4: {
    id: 4,
    title: "The School Admission Quest",
    category: "Right to Education (RTE Act 2009)",
    type: "story",
    statute: "RTE Act 2009 (Sec 14)",
    points: 200,
    scenario: "Rahul, a 9-year-old child, arrives at Sunshine Public School seeking admission under the RTE Act. The school clerk refuses entry, stating: 'Without an official birth certificate, admission is impossible!'",
    choices: [
      {
        id: "c1",
        text: "Accept the clerk's rule and walk away sad.",
        isCorrect: false,
        hpDelta: -10,
        feedback: "Incorrect! No child can be denied school admission due to lack of proof of age."
      },
      {
        id: "c2",
        text: "Cite Section 14 of the RTE Act and request an alternative age declaration.",
        isCorrect: true,
        hpDelta: 10,
        feedback: "Correct! Section 14 mandates that lack of age proof shall NOT be grounds for denying admission.",
        evidence: "RTE Right to Education Dossier #04"
      },
      {
        id: "c3",
        text: "Call Childline 1098 to report school discrimination immediately.",
        isCorrect: true,
        hpDelta: 10,
        feedback: "Valid action! Reporting denial of education access mobilizes legal support.",
        evidence: "RTE Protection Dossier #04"
      }
    ]
  },

  // STAGE 5: RTE Act - Equal Classroom Quest
  5: {
    id: 5,
    title: "Equal Classroom & Anti-Discrimination",
    category: "RTE Act (Sec 17 & Sec 12)",
    type: "story",
    statute: "RTE Act 2009",
    points: 200,
    scenario: "A teacher threatens physical punishment against a student who broke a piece of chalk, and forces certain students to sit separately on the floor during lunch.",
    choices: [
      {
        id: "c1",
        text: "Cite Section 17 of RTE Act prohibiting physical punishment and report to the principal.",
        isCorrect: true,
        hpDelta: 10,
        feedback: "Correct! Section 17 strictly bans corporal punishment and mental harassment in schools.",
        evidence: "Child Dignity Protection Dossier #05"
      },
      {
        id: "c2",
        text: "Remain silent because teachers have absolute power.",
        isCorrect: false,
        hpDelta: -15,
        feedback: "Incorrect! All students have rights to dignity and equal treatment under the law."
      }
    ]
  },

  // STAGE 6: Zone 2 Boss Arcade Arena (Rights Defender)
  6: {
    id: 6,
    title: "Rights Defender Reflex Arena",
    category: "Zone 2 Boss Challenge",
    type: "arcade",
    points: 300,
    threatPool: [
      { id: 's1', label: '📚 Free Textbooks (Sec 3)', isSafe: true, color: 'bg-emerald-500 border-emerald-300' },
      { id: 's2', label: '🎓 25% EWS Reservation', isSafe: true, color: 'bg-teal-500 border-teal-300' },
      { id: 's3', label: '🚫 No Corporal Punishment', isSafe: true, color: 'bg-blue-500 border-blue-300' },
      { id: 't1', label: '❌ Denied Entry (No ID)', isSafe: false, color: 'bg-rose-500 border-rose-300' },
      { id: 't2', label: '💸 Illegal Capitation Fee', isSafe: false, color: 'bg-purple-600 border-purple-300' },
      { id: 't3', label: '⚠️ Detention Before Age 14', isSafe: false, color: 'bg-amber-600 border-amber-300' }
    ]
  },

  // STAGE 7: DPDP Privacy Rights
  7: {
    id: 7,
    title: "Data Shield & DPDP Privacy Rights",
    category: "DPDP Act 2023",
    type: "story",
    statute: "DPDP Act 2023",
    points: 250,
    scenario: "A mobile gaming app requires full access to your photo gallery, location, and contacts list before allowing you to play a simple offline puzzle game.",
    choices: [
      {
        id: "c1",
        text: "Grant all permissions to start playing immediately.",
        isCorrect: false,
        hpDelta: -20,
        feedback: "Hazardous! The DPDP Act 2023 prohibits excessive data collection without necessity."
      },
      {
        id: "c2",
        text: "Deny unnecessary permissions and invoke DPDP parental consent rights.",
        isCorrect: true,
        hpDelta: 10,
        feedback: "Correct! Under the DPDP Act 2023, data processing of minors requires explicit, limited parental consent.",
        evidence: "Data Privacy Shield Dossier #07"
      }
    ]
  },

  // STAGE 8: Multi-Domain Grand Boss Arena
  8: {
    id: 8,
    title: "Ultimate Justice Champion Arena",
    category: "Multi-Domain Grand Boss",
    type: "arcade",
    points: 500,
    threatPool: [
      { id: 's1', label: '🛡️ POCSO Sec 19 Report', isSafe: true, color: 'bg-emerald-500 border-emerald-300' },
      { id: 's2', label: '📜 RTE Sec 14 Admission', isSafe: true, color: 'bg-teal-500 border-teal-300' },
      { id: 's3', label: '🔐 DPDP Consent Guard', isSafe: true, color: 'bg-blue-500 border-blue-300' },
      { id: 't1', label: '⚠️ Cyber Blackmail', isSafe: false, color: 'bg-rose-500 border-rose-300' },
      { id: 't2', label: '❌ Admission Capitation Fee', isSafe: false, color: 'bg-purple-600 border-purple-300' },
      { id: 't3', label: '🎣 Private Photo Leak', isSafe: false, color: 'bg-amber-600 border-amber-300' }
    ]
  }
};