export const STORY_QUESTS = {
  1: {
    title: "Safe Touch & Personal Boundaries",
    category: "POCSO & Personal Safety",
    character: { name: "Counselor Ananya", role: "Child Safety Specialist", avatar: "👩‍🏫", voice: "counselor" },
    dialogues: [
      {
        id: 1,
        speaker: "Rohan (10 yrs old)",
        avatar: "👦",
        text: "After school bus drop-off, a shopkeeper uncle near my bus stop tells me to come inside his shop alone for free chocolates and touches me uncomfortably.",
        clue: { id: "clue1", name: "POCSO Act Sec 3", desc: "Body autonomy and protection against inappropriate physical conduct." },
        choices: [
          { text: "Take the chocolates and stay quiet so nobody gets angry.", isCorrect: false, damage: 40, feedback: "Uncomfortable touches are never your fault! Silence allows bad situations to continue." },
          { text: "Loudly say 'NO!', step away into a public area, and inform your parents.", isCorrect: true, damage: 0, feedback: "Great boundary! Your body belongs to you. Always say NO and leave immediately." }
        ]
      },
      {
        id: 2,
        speaker: "Counselor Ananya",
        avatar: "👩‍🏫",
        text: "The shopkeeper tells Rohan: 'Don't tell your parents, it's our special secret!' What should Rohan do next?",
        clue: { id: "clue2", name: "Child Helpline 1098", desc: "24/7 free toll-free emergency service for children in distress." },
        choices: [
          { text: "Keep the secret because adults know best.", isCorrect: false, damage: 50, feedback: "No adult has the right to force unsafe secrets on children." },
          { text: "Break the secret! Report immediately to parents, teacher, or call Childline 1098.", isCorrect: true, damage: 0, feedback: "Perfect decision! Unsafe secrets must always be exposed to trusted adults." }
        ]
      }
    ]
  },
  2: {
    title: "Right to Free Education (RTE)",
    category: "Education Rights (RTE 2009)",
    character: { name: "Officer Priya", role: "Legal Rights Advocate", avatar: "👩‍⚖️", voice: "guide" },
    dialogues: [
      {
        id: 1,
        speaker: "Parent & Child",
        avatar: "👨‍👧",
        text: "We went to enroll 8-year-old Meera in the local government school, but the administrator turned us away saying we don't have a birth certificate or income proof.",
        clue: { id: "clue3", name: "RTE Act 2009 Sec 14", desc: "No child shall be denied admission due to lack of age/income documents." },
        choices: [
          { text: "Accept it and give up on school admission.", isCorrect: false, damage: 50, feedback: "Under RTE 2009, lack of documents can NEVER be grounds to deny admission to a child aged 6-14." },
          { text: "Assert your RTE Rights: Request entry based on self-declaration of age.", isCorrect: true, damage: 0, feedback: "Correct! Schools must grant provisional admission and help gather documents later." }
        ]
      }
    ]
  }
};