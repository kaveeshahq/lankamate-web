export interface EmergencyContact {
  name: string;
  number: string;
  description: string;
  priority?: boolean;
}

export interface EmergencyGroup {
  title: string;
  contacts: EmergencyContact[];
}

export const EMERGENCY_GROUPS: EmergencyGroup[] = [
  {
    title: "Emergency services",
    contacts: [
      {
        name: "Police Emergency",
        number: "119",
        description: "Nationwide police emergency line",
        priority: true,
      },
      {
        name: "Suwa Seriya Ambulance",
        number: "1990",
        description: "Free island-wide ambulance service",
        priority: true,
      },
      {
        name: "Fire & Rescue / Ambulance",
        number: "110",
        description: "Regional emergency and rescue services",
        priority: true,
      },
      {
        name: "National Help Desk",
        number: "118",
        description: "Ministry of Public Security help desk",
      },
      {
        name: "Disaster Management Centre",
        number: "117",
        description: "Floods, landslides, and natural disasters",
      },
    ],
  },
  {
    title: "Tourist support",
    contacts: [
      {
        name: "Sri Lanka Tourism Hotline",
        number: "1912",
        description: "Tourism support and information",
        priority: true,
      },
      {
        name: "Tourist Police (Colombo)",
        number: "011 2421052",
        description: "Help with theft, scams, harassment, lost property",
      },
      {
        name: "Government Information Centre",
        number: "1919",
        description: "General government information",
      },
    ],
  },
  {
    title: "Health & specialised",
    contacts: [
      {
        name: "Accident Service — National Hospital Colombo",
        number: "011 2691111",
        description: "Major trauma and accident care",
      },
      {
        name: "Poison Information Centre",
        number: "011 2672727",
        description: "Poisoning and toxic exposure advice",
      },
      {
        name: "Mental Health Helpline",
        number: "1926",
        description: "Free, confidential mental health support",
      },
      {
        name: "Women & Child Protection",
        number: "1938",
        description: "Support for women and children in distress",
      },
    ],
  },
];

export const EMERGENCY_TIPS: string[] = [
  "Dial numbers directly — do not add +94 when calling from within Sri Lanka.",
  "Emergency calls work on all networks, even with low credit or weak signal.",
  "Tourist police wear a blue uniform with a tourist police badge.",
  "Save 119, 1990 and 1912 in your phone as soon as you arrive.",
  "Keep digital and physical copies of your passport and travel insurance.",
  "Contact your country's embassy for passport loss or consular help.",
];