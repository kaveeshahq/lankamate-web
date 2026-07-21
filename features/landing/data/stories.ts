export type Block =
  | { type: "para"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "quote"; text: string };

export interface Story {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
  standfirst: string;
  body: Block[];
}

export const STORIES: Story[] = [
  {
    slug: "kandy-ella-train",
    title: "Riding the Rails Through Sri Lanka's Tea Country",
    excerpt:
      "The Kandy–Ella line is often called the most beautiful train journey on earth. Here's how to do it properly.",
    category: "Journeys",
    author: "Nimali Perera",
    readTime: "8 min read",
    image: "/stories/train.jpg",
    featured: true,
    standfirst:
      "Seven hours, one hundred and forty kilometres, and roughly four thousand photographs. A practical guide to the train everyone tells you to take.",
    body: [
      {
        type: "para",
        text: "The line was built by the British in the 1860s to move tea down from the highlands to the port at Colombo. It was engineering in service of commerce, and nobody involved was thinking about views. That it happens to pass through some of the most beautiful country in South Asia is an accident of geology.",
      },
      {
        type: "para",
        text: "The full run from Kandy to Ella takes six to seven hours, though it can stretch longer. Sri Lankan trains keep their own relationship with time. Bring water, bring snacks, and abandon any plan that depends on arriving at a particular hour.",
      },
      { type: "heading", text: "Which class to book" },
      {
        type: "para",
        text: "There are three, and the best one isn't the most expensive.",
      },
      {
        type: "list",
        items: [
          "First class observation car — air conditioned, reserved, windows sealed shut. Comfortable and completely wrong for this journey.",
          "Second class reserved — opening windows, fans, and doors you can stand in. This is the one to book.",
          "Third class unreserved — cheapest, no guaranteed seat, and often the most sociable. Fine if you're happy standing for a few hours.",
        ],
      },
      {
        type: "tip",
        text: "Book second class reserved as far ahead as you can — tickets open 30 days before departure and the good trains sell out. If everything's gone, third class unreserved is always available on the day.",
      },
      { type: "heading", text: "Which side to sit on" },
      {
        type: "para",
        text: "Travelling from Kandy towards Ella, the right-hand side of the carriage gets the valley views for most of the route. The left has its moments, particularly around Nanu Oya, but the right wins overall.",
      },
      {
        type: "para",
        text: "In practice, everyone migrates. By the second hour half the carriage is standing at the doorways, and honestly that's the best seat in the house — feet on the step, hands on the rail, tea plantations sliding past at walking pace.",
      },
      { type: "heading", text: "Where to break the journey" },
      {
        type: "para",
        text: "You don't have to do it in one go, and there's an argument you shouldn't.",
      },
      {
        type: "list",
        items: [
          "Nanu Oya — the stop for Nuwara Eliya, the cool colonial hill town. Worth a night if you like tea estates and cold mornings.",
          "Haputale — smaller, quieter, and the base for Lipton's Seat. The views from town alone justify a stop.",
          "Ohiya — the access point for Horton Plains and World's End. Requires an early start the next morning.",
        ],
      },
      { type: "heading", text: "The bit everyone comes for" },
      {
        type: "para",
        text: "The Nine Arch Bridge sits between Demodara and Ella, and the train crosses it near the end of the run. It's genuinely striking — a stone viaduct arcing through jungle, built without steel during wartime shortages.",
      },
      {
        type: "para",
        text: "If you want the classic photograph of a blue train crossing it, you need to be standing beside the bridge, not on the train. Walk down from Ella the following morning and check local train times when you arrive — schedules shift.",
      },
      {
        type: "quote",
        text: "The journey is the destination here. Nobody takes this train because they urgently need to be in Ella.",
      },
      { type: "heading", text: "Practical notes" },
      {
        type: "list",
        items: [
          "Trains run several times daily; the morning departures have the best light.",
          "Tickets cost a few dollars even in second class. This is one of the cheapest world-class experiences anywhere.",
          "There's no reliable food service. Vendors board at stations selling tea, samosas, and wadai.",
          "Toilets exist and are basic. Manage expectations accordingly.",
        ],
      },
    ],
  },
  {
    slug: "street-food-guide",
    title: "A Beginner's Guide to Sri Lankan Street Food",
    excerpt:
      "From kottu roti to isso wade — what to order, where to find it, and how to handle the spice.",
    category: "Food",
    author: "Dilan Fernando",
    readTime: "6 min read",
    image: "/stories/food.jpg",
    standfirst:
      "Sri Lankan food is not Indian food. It's hotter, more coconut-heavy, and shaped by five hundred years of trade. Here's where to start.",
    body: [
      {
        type: "para",
        text: "The first thing to understand is that Sri Lankan curry is not one dish. A proper rice and curry is rice surrounded by five or six small preparations — a dhal, a green, something pickled, a sambol, maybe fish or chicken. You mix as you go, taking a bit of this with a bit of that.",
      },
      { type: "heading", text: "Kottu roti" },
      {
        type: "para",
        text: "You'll hear it before you see it. Godamba roti chopped on a hot griddle with vegetables, egg, and meat, worked with two metal blades in a rhythm that carries down the street. It's the national late-night food, and the sound is half the point.",
      },
      {
        type: "tip",
        text: "Order it with cheese if you see the option. It shouldn't work and it absolutely does.",
      },
      { type: "heading", text: "Hoppers" },
      {
        type: "para",
        text: "Bowl-shaped pancakes of fermented rice flour and coconut milk, cooked in a small curved pan so the centre stays soft and the edges go lacy and crisp. An egg hopper has an egg cracked into the middle. Eaten at breakfast and dinner, rarely in between.",
      },
      {
        type: "para",
        text: "String hoppers are a different thing entirely — steamed nests of rice noodles, served in stacks with dhal and coconut sambol.",
      },
      { type: "heading", text: "Short eats" },
      {
        type: "para",
        text: "The catch-all term for the fried snacks sold from glass cases in every bakery and bus station.",
      },
      {
        type: "list",
        items: [
          "Isso wade — lentil patty topped with whole prawns, sold on beaches, best eaten immediately",
          "Fish cutlets — crumbed and deep-fried spiced fish balls",
          "Vegetable roti — flatbread folded around curried potato",
          "Seeni sambol bun — soft bread filled with sweet caramelised onion",
        ],
      },
      { type: "heading", text: "On the spice" },
      {
        type: "para",
        text: "It's hot. Not performatively hot, but consistently hotter than most visitors expect, and asking for mild will still get you something with a kick.",
      },
      {
        type: "para",
        text: "The remedy isn't water — it spreads the capsaicin around. Order curd and treacle: thick buffalo yoghurt with palm syrup. It's the traditional end to a meal for exactly this reason.",
      },
      {
        type: "tip",
        text: "Coconut sambol looks like a harmless garnish. It is made largely of chilli. Treat it as a condiment, not a side dish.",
      },
      { type: "heading", text: "Eating with your hand" },
      {
        type: "para",
        text: "Rice and curry is traditionally eaten with the right hand — fingers only, thumb pushing the food off. Nobody will mind if you ask for cutlery, and it's always available. But it's worth trying once; there's a reason people say food tastes different this way.",
      },
    ],
  },
  {
    slug: "surf-guide",
    title: "Where to Surf in Sri Lanka, Month by Month",
    excerpt:
      "Two monsoons mean there's always a coast working. A season-by-season breakdown for surfers.",
    category: "Adventure",
    author: "Sam Whitaker",
    readTime: "7 min read",
    image: "/stories/surf.jpg",
    standfirst:
      "The island's great advantage is geography: when one coast is blown out, the other is firing. You just need to know which is which.",
    body: [
      {
        type: "para",
        text: "Sri Lanka gets two monsoons. The southwest monsoon runs roughly May to September, bringing rain and onshore wind to the west and south coasts. The northeast monsoon runs November to March and does the same to the east.",
      },
      {
        type: "para",
        text: "For surfers this is good news rather than bad. The monsoon that ruins one coast produces clean offshore conditions on the other. There is no genuinely bad time to surf here — only bad choices about where.",
      },
      { type: "heading", text: "November to April — the south and west" },
      {
        type: "para",
        text: "The busier season, and the one most visitors plan around.",
      },
      {
        type: "list",
        items: [
          "Weligama — long sandy-bottom beach break, gentle and forgiving. The best place in the country to learn.",
          "Midigama — several reef breaks within walking distance, from mellow to serious. Lazy Left and Ram's Right are the well-known ones.",
          "Hiriketiya — a horseshoe bay with a beginner beach break inside and a punchier left off the point.",
          "Ahangama — consistent reefs, fewer crowds than Weligama, a decent base if you can already stand up.",
        ],
      },
      { type: "heading", text: "May to September — the east" },
      {
        type: "para",
        text: "Quieter, hotter, and home to the best wave on the island.",
      },
      {
        type: "list",
        items: [
          "Arugam Bay Main Point — a long right-hand point break that can run for hundreds of metres on a good day. Crowded in peak season for good reason.",
          "Whiskey Point — mellower right, twenty minutes north, good for intermediates.",
          "Peanut Farm — two peaks, less crowded, worth the tuk-tuk ride.",
          "Elephant Rock — beginner-friendly beach break with a scenic backdrop.",
        ],
      },
      {
        type: "tip",
        text: "Arugam Bay effectively shuts down out of season. Many guesthouses and restaurants close entirely from November to April. Check before you travel.",
      },
      { type: "heading", text: "Practical notes" },
      {
        type: "list",
        items: [
          "Water is warm year-round — boardshorts, no wetsuit. A rash vest helps with sun and reef.",
          "Many breaks are over shallow reef. Reef booties are worth considering if you're not confident.",
          "Board hire is widely available and cheap, so most people don't bring their own.",
          "Lessons cost around $25 for two hours, including board.",
        ],
      },
      {
        type: "quote",
        text: "The shoulder months — April to May and September to October — are the gamble. Conditions can be excellent or flat. Prices are lower and crowds thinner either way.",
      },
    ],
  },
  {
    slug: "temple-etiquette",
    title: "Visiting Temples: What Every Traveller Should Know",
    excerpt:
      "Small gestures of respect open doors. A practical guide to temple etiquette across the island.",
    category: "Culture",
    author: "Anushka Silva",
    readTime: "5 min read",
    image: "/stories/temple.jpg",
    standfirst:
      "Sri Lanka's temples are working places of worship, not monuments. A few small habits make the difference between visiting and intruding.",
    body: [
      {
        type: "para",
        text: "Around seventy percent of Sri Lankans are Buddhist, and temples are woven into daily life rather than set apart from it. People stop by on the way to work. Families spend Poya days there. Visitors are welcome — genuinely so — but the expectations are real.",
      },
      { type: "heading", text: "What to wear" },
      {
        type: "list",
        items: [
          "Shoulders and knees covered. This applies to everyone, not only women.",
          "Nothing sheer or tight. A loose shirt and long trousers or a long skirt is the safe combination.",
          "Carry a light shawl or sarong in your bag — many sites sell or lend them, but not all.",
        ],
      },
      { type: "heading", text: "At the entrance" },
      {
        type: "para",
        text: "Remove shoes and headwear before entering the grounds — not just the building. There's usually a designated area or an attendant who watches them for a small fee.",
      },
      {
        type: "tip",
        text: "Stone gets extremely hot by mid-morning. Socks are permitted and will save your feet at places like Anuradhapura where you walk a long way barefoot.",
      },
      { type: "heading", text: "Around Buddha images" },
      {
        type: "para",
        text: "Never turn your back on a Buddha statue for a photograph. Posing beside one with your back to it is read as disrespect, and it's the mistake visitors most often make without realising.",
      },
      {
        type: "para",
        text: "The related point is more serious. Visible Buddha tattoos or clothing carrying Buddha imagery cause real offence, and travellers have been refused entry to the country over them. If you have one, keep it covered.",
      },
      { type: "heading", text: "Around monks" },
      {
        type: "list",
        items: [
          "Offer your seat on public transport — this is normal courtesy here.",
          "Women should avoid physical contact, including handshakes. A slight bow is the appropriate greeting.",
          "Ask before photographing. Many will agree; some won't.",
        ],
      },
      { type: "heading", text: "Poya days" },
      {
        type: "para",
        text: "Every full moon is a public holiday. Temples are at their busiest and most atmospheric, alcohol sales stop island-wide, and many venues close.",
      },
      {
        type: "para",
        text: "If your trip includes one, it's worth planning around — both to avoid frustration and because a temple on Poya day is a genuinely different experience from a temple on a Tuesday.",
      },
      {
        type: "quote",
        text: "When you're unsure what's expected, watch what the people around you are doing and follow. It works everywhere.",
      },
    ],
  },
  {
    slug: "hidden-south",
    title: "Beyond Galle: The South Coast Locals Keep Quiet About",
    excerpt:
      "Empty beaches, family-run guesthouses, and the best rice and curry you'll ever eat.",
    category: "Hidden Gems",
    author: "Nimali Perera",
    readTime: "9 min read",
    image: "/stories/south.jpg",
    standfirst:
      "Most visitors do Galle, Mirissa, and leave. The coast keeps going for another eighty kilometres, and it gets quieter with every one of them.",
    body: [
      {
        type: "para",
        text: "There's nothing wrong with Galle Fort. It's beautiful, walkable, and deservedly popular. But it's also where the coach tours stop, and the difference between the south coast in the guidebooks and the south coast forty minutes further east is considerable.",
      },
      { type: "heading", text: "Hiriketiya" },
      {
        type: "para",
        text: "A horseshoe bay near Dickwella that was a fishing village until quite recently and now has a handful of cafes and surf schools. Still small enough to walk end to end in ten minutes.",
      },
      {
        type: "para",
        text: "The bay works for both beginners and better surfers — mellow inside, sharper off the point. Out of the water there's not much to do, which is rather the appeal.",
      },
      { type: "heading", text: "Tangalle" },
      {
        type: "para",
        text: "Long stretches of sand with barely anyone on them. The swimming can be dangerous — strong currents, steep shelving beaches — so ask locally before going in, and take the answer seriously.",
      },
      {
        type: "tip",
        text: "Rekawa Beach nearby is a turtle nesting site. Visits happen at night with local conservation guides. Go with an organised group rather than alone — the turtles are protected and disturbance matters.",
      },
      { type: "heading", text: "Dikwella and the coast road" },
      {
        type: "para",
        text: "The stretch between Matara and Tangalle rewards slow travel. Rent a scooter, take the coastal road rather than the expressway, and stop wherever looks interesting.",
      },
      {
        type: "list",
        items: [
          "Hummanaya blowhole — the second-largest in the world, spectacular in rough seas, underwhelming in calm ones.",
          "Wewurukannala Vihara — a fifty-metre seated Buddha, and a genuinely strange tunnel of painted afterlife scenes leading up to it.",
          "Roadside kade — small shops selling curd, king coconut, and short eats. This is where the food is best.",
        ],
      },
      { type: "heading", text: "Where to stay" },
      {
        type: "para",
        text: "Family-run guesthouses are the character of this coast. Rooms are simple, breakfast is usually included and usually excellent, and the family will often cook dinner if you ask in the morning.",
      },
      {
        type: "para",
        text: "That home-cooked rice and curry — five or six dishes, cooked for you rather than for a menu — is frequently the best meal people have in Sri Lanka. It's worth asking for even when there's a restaurant nearby.",
      },
      { type: "heading", text: "Getting around" },
      {
        type: "list",
        items: [
          "Buses run constantly along the coast road, cost almost nothing, and are an experience in themselves.",
          "Tuk-tuks for shorter hops — agree the fare before setting off.",
          "Scooter hire is widely available. An international driving permit with the motorcycle category is technically required.",
        ],
      },
      {
        type: "quote",
        text: "The further east you go, the fewer people speak English and the more people want to talk to you anyway. That trade is worth making.",
      },
    ],
  },
];

export function getStory(slug: string): Story | undefined {
  return STORIES.find((s) => s.slug === slug);
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  quote: string;
  rating: number;
  visited: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Emma Larsen",
    country: "Denmark",
    quote:
      "The itinerary LankaMate built genuinely felt like it came from a local friend. It grouped things geographically so we never wasted a day in transit.",
    rating: 5,
    visited: "Ella & the south coast",
    avatar: "/testimonials/emma.jpg",
  },
  {
    id: "t2",
    name: "Marco Rossi",
    country: "Italy",
    quote:
      "I asked the chat assistant a hundred questions at 2am and it answered every one. Tips about temple dress codes saved me real embarrassment.",
    rating: 5,
    visited: "Kandy & Sigiriya",
    avatar: "/testimonials/marco.jpg",
  },
  {
    id: "t3",
    name: "Priya Nair",
    country: "India",
    quote:
      "The budget breakdown was the surprise winner. I could see exactly where my money was going before I even landed.",
    rating: 5,
    visited: "Yala & Mirissa",
    avatar: "/testimonials/priya.jpg",
  },
  {
    id: "t4",
    name: "James Okafor",
    country: "United Kingdom",
    quote:
      "Two weeks planned in about ten minutes. It even suggested the Nine Arch Bridge at a time when the crowds had gone.",
    rating: 5,
    visited: "Hill country",
    avatar: "/testimonials/james.jpg",
  },
];

export const TRAVELLER_PHOTOS: { src: string; alt: string }[] = [
  { src: "/gallery/1.jpg", alt: "Nine Arch Bridge" },
  { src: "/gallery/2.jpg", alt: "Sigiriya rock" },
  { src: "/gallery/3.jpg", alt: "Beach sunset" },
  { src: "/gallery/4.jpg", alt: "Tea plantation" },
  { src: "/gallery/5.jpg", alt: "Elephant safari" },
  { src: "/gallery/6.jpg", alt: "Temple detail" },
  { src: "/gallery/7.jpg", alt: "Surfer at sunrise" },
  { src: "/gallery/8.jpg", alt: "Street food stall" },
];