export interface CultureTip {
  title: string;
  body: string;
}

export interface CultureSection {
  key: string;
  title: string;
  emoji: string;
  intro: string;
  tips: CultureTip[];
}

/**
 * Practical cultural guidance for visitors to Sri Lanka. Written to be
 * respectful, useful, and non-judgemental.
 */
export const CULTURE_SECTIONS: CultureSection[] = [
  {
    key: "temples",
    title: "Temples & sacred sites",
    emoji: "🛕",
    intro:
      "Sri Lanka is a deeply spiritual country. A little care goes a long way.",
    tips: [
      {
        title: "Cover shoulders and knees",
        body: "Wear clothing that covers your shoulders and knees before entering any temple. Carry a light shawl or sarong — many sites sell or lend them.",
      },
      {
        title: "Remove shoes and hats",
        body: "Take off footwear and headwear before entering temple grounds. Socks are usually fine, and the stone can get hot at midday.",
      },
      {
        title: "Never turn your back on a Buddha statue",
        body: "Avoid posing for photos with your back to a Buddha image — it's considered disrespectful. Photos of yourself beside statues are also discouraged.",
      },
      {
        title: "Buddha tattoos and imagery",
        body: "Visible Buddha tattoos or clothing with Buddha images can cause genuine offence and have led to travellers being refused entry. Keep them covered.",
      },
      {
        title: "Full moon (Poya) days",
        body: "Each full moon is a public holiday. Temples are busy, alcohol sales stop, and many venues close. It's a beautiful time to observe local devotion respectfully.",
      },
    ],
  },
  {
    key: "greetings",
    title: "Greetings & everyday manners",
    emoji: "🙏",
    intro: "Warmth and politeness are central to Sri Lankan life.",
    tips: [
      {
        title: "Ayubowan",
        body: "The traditional greeting, said with palms pressed together — it means 'may you live long'. Locals appreciate visitors who use it.",
      },
      {
        title: "Use your right hand",
        body: "Give and receive things — money, food, gifts — with your right hand, or both hands. The left hand alone is considered impolite.",
      },
      {
        title: "The Sri Lankan head wobble",
        body: "A side-to-side head tilt usually means 'yes', 'okay', or 'I understand'. It's friendly, not dismissive.",
      },
      {
        title: "Public affection",
        body: "Holding hands is fine; kissing and hugging in public are uncommon and can attract stares, especially outside tourist areas.",
      },
    ],
  },
  {
    key: "dress",
    title: "Dress & appearance",
    emoji: "👕",
    intro: "Beach-casual is fine at the coast, more modest elsewhere.",
    tips: [
      {
        title: "Beachwear stays at the beach",
        body: "Swimwear is fine on the sand, but cover up when walking into towns, restaurants, or shops.",
      },
      {
        title: "Nudity is illegal",
        body: "Topless sunbathing and nudity are not permitted anywhere in Sri Lanka, including on beaches.",
      },
      {
        title: "Dress modestly in villages",
        body: "In rural areas and small towns, longer shorts or trousers and covered shoulders help you blend in and show respect.",
      },
    ],
  },
  {
    key: "food",
    title: "Food & dining",
    emoji: "🍛",
    intro: "Eating is social, generous, and often gloriously spicy.",
    tips: [
      {
        title: "Eating with your hand",
        body: "Rice and curry is traditionally eaten with the right hand. Cutlery is always available if you prefer — nobody minds.",
      },
      {
        title: "Spice levels are real",
        body: "Ask for 'less spicy' if you're unsure. Local mild is often still hot for visitors. Curd with treacle cools the palate beautifully.",
      },
      {
        title: "Accepting hospitality",
        body: "Being offered tea or food is common and sincere. Accepting even a little is a kind gesture.",
      },
      {
        title: "Water",
        body: "Stick to bottled or properly filtered water. Ice in established restaurants is generally fine.",
      },
    ],
  },
  {
    key: "practical",
    title: "Practical etiquette",
    emoji: "🧭",
    intro: "Small things that make travel smoother.",
    tips: [
      {
        title: "Photograph people with permission",
        body: "Always ask before photographing someone, especially monks, and be respectful if they decline.",
      },
      {
        title: "Monks and seating",
        body: "Offer your seat to monks on public transport. Women should avoid physical contact with monks, including handshakes.",
      },
      {
        title: "Tipping",
        body: "A 10% service charge is often included. Rounding up or leaving ~10% for good service is welcomed but not mandatory.",
      },
      {
        title: "Bargaining",
        body: "Expected in markets and with tuk-tuks, but keep it good-natured. Agree the fare before you set off, or use a metered app.",
      },
      {
        title: "Shoes indoors",
        body: "Remove your shoes when entering someone's home, and often small guesthouses too. Follow your host's lead.",
      },
    ],
  },
];