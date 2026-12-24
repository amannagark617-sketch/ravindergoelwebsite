// All words on the site live here. Edit this file to change the story.

export const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLJxo6eE9vELul9i0bNoR9ju8fT6YJ7bFn";

// Chosen from the founder's vision playlist on the Little Nap Recliners channel, titles as published.
export const videos = [
  { id: "r3nnFgGnte8", title: "The Mindset Behind Building a Business Empire | The Bigg Daddy Talks" },
  { id: "7z89vQAWgk4", title: "Credit Card Debt to a ₹100 Crore Empire: The Little Nap Story" },
  { id: "XmLw0zq4ISY", title: "The Journey of Little Nap: Building a ₹100 Crore Recliner Empire" },
  { id: "59Su9Sp2uDw", title: "From 5 Lacs to 100Cr+: The Inspiring Journey of Ravinder Goel" },
  { id: "k8768oHRd-U", title: "Ravinder Goel - Little Nap Recliners" },
  { id: "DrIpbhL7Qi0", title: "Little Nap's 5th Anniversary: Celebrating 5 Years of Comfort, Growth & Happy Customers" },
  { id: "DcIbyzaTmvE", title: "Little Nap Recliners at Franchise India Show 2018" },
  { id: "2lzO8HqXKu8", title: "Ravinder Goel at Big Cine Expo: \"It's our 4th year with the mega event!\"" },
  { id: "h8XsLDtAtxQ", title: "How He Built a ₹100 Crore Empire by Selling Recliners" },
];

// YouTube Shorts (vertical, 9:16). Newest first. date: when it went up on YouTube.
export const shorts = [
  { id: "07K8w8aM-jU", title: "Stop Complaining, Start Building: The Mindset Behind Every Successful Entrepreneur", date: "2026-12-24" },
];

export const LINKEDIN = "https://www.linkedin.com/in/ravindergoel/";

export const person = {
  name: "Ravinder Goel",
  first: "Ravinder",
  last: "Goel",
  intro:
    "Founder and CEO of Little Nap Recliners. He believes comfort is not a luxury but a fundamental human experience.",
  companySite: "https://www.littlenap.in",
};

export const nav = [
  { href: "/journey", label: "Journey" },
  { href: "/la-z-boy", label: "La-Z-Boy" },
  { href: "/vision", label: "Vision" },
  { href: "/values", label: "Values" },
  { href: "/recognition", label: "Recognition" },
  { href: "/journal", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/little-nap", label: "Little Nap" },
  { href: "/recliners", label: "Recliners" },
  { href: "/showrooms", label: "Showrooms" },
  { href: "/connect", label: "Connect" },
];

export type NavGroup = { label: string; items: { href: string; label: string; note: string }[] } | { label: string; href: string };
export const navGroups: NavGroup[] = [
  {
    label: "About",
    items: [
      { href: "/journey", label: "Journey", note: "His story, 2011 to today" },
      { href: "/vision", label: "Vision", note: "Little Nap's vision, animated" },
      { href: "/values", label: "Values", note: "The DNA and five core values" },
      { href: "/journal", label: "Blog", note: "Recliner guides, stories and interviews" },
    ],
  },
  {
    label: "Little Nap",
    items: [
      { href: "/little-nap", label: "The Little Nap story", note: "From one chair to 1,300+ screens" },
      { href: "/recliners", label: "Recliners", note: "Motorized, home theatre and cinema recliners" },
      { href: "/showrooms", label: "Showrooms", note: "19 showrooms and 2 factories" },
      { href: "/la-z-boy", label: "La-Z-Boy", note: "The exclusive partnership in India" },
    ],
  },
  {
    label: "Media",
    items: [
      { href: "/recognition", label: "Awards and press", note: "Awards, articles, conversations" },
      { href: "/press", label: "Press kit", note: "Biography, facts and photographs" },
      { href: "/gallery", label: "Gallery", note: "Photographs" },
    ],
  },
  { label: "Connect", href: "/connect" },
];

/* ---------- Photographs ---------- */

export const gallery = [
  { src: "/images/ravinder-portrait.jpg", w: 1333, h: 2000, alt: "Ravinder Goel in a navy suit against a dark studio backdrop" },
  { src: "/images/ravinder-gesture.jpg", w: 1333, h: 2000, alt: "Ravinder Goel gesturing in a home theatre" },
  { src: "/images/ravinder-red-wall.jpg", w: 1333, h: 2000, alt: "Ravinder Goel standing in front of a red feature wall" },
  { src: "/images/ravinder-studio-point.jpg", w: 1800, h: 1200, alt: "Ravinder Goel pointing upward against a dark backdrop" },
  { src: "/images/ravinder-showroom-arms.jpg", w: 1333, h: 2000, alt: "Ravinder Goel with arms folded in a Little Nap showroom" },
  { src: "/images/ravinder-lounge.jpg", w: 1333, h: 2000, alt: "Ravinder Goel standing beside a cream recliner" },
  { src: "/images/ravinder-showroom-smile.jpg", w: 1333, h: 2000, alt: "Ravinder Goel smiling in a Little Nap showroom" },
  { src: "/images/ravinder-theatre-hands.jpg", w: 1333, h: 2000, alt: "Ravinder Goel in a Little Nap home theatre" },
  { src: "/images/ravinder-showroom-standing.jpg", w: 1333, h: 2000, alt: "Ravinder Goel in a navy suit standing in a Little Nap showroom" },
];

/* ---------- Home ---------- */

export const portrait = {
  src: "/images/ravinder-showroom-standing.jpg",
  alt: "Ravinder Goel in a navy suit standing in a Little Nap showroom",
  heading: "Comfort is not a luxury. It's a fundamental human experience.",
  body:
    "Ravinder Goel started Little Nap in July 2011 with a ₹5 lakh credit card loan, a 600 sq. ft. display area and a team of three. Fifteen years later it is a self-funded group of 470+ people.",
};

export const origin = [
  "It began with ",
  { n: 5, prefix: "₹", suffix: " lakh" },
  ", ",
  { n: 3 },
  " people and ",
  { n: 600 },
  " square feet. Today it is ",
  { n: 470, suffix: "+" },
  " people, ",
  { n: 2 },
  " factories and ",
  { n: 19 },
  " showrooms.",
];

export const vision = {
  label: "His vision",
  text: "To redefine comfort as an experience.",
};

export const homeIndex = [
  { href: "/journey", title: "Journey", note: "From failed entrance exams to a ₹100 crore+ brand.", img: "/images/journal/from-5-lakh-to-100-crore.jpg" },
  { href: "/la-z-boy", title: "La-Z-Boy", note: "How La-Z-Boy came to India through Little Nap.", img: "/images/journal/la-z-boy-in-india.jpg" },
  { href: "/values", title: "Values", note: "The DNA and five core values he built Little Nap on.", img: "/images/journal/building-a-470-person-team.jpg" },
  { href: "/values", title: "Beliefs", note: "What he believes about comfort, customers and teams.", img: "/images/journal/leading-through-uncertainty.jpg" },
  { href: "/recognition", title: "Recognition", note: "Awards, press and podcasts.", img: "/images/journal/afmt-north-india-chapter.jpg" },
  { href: "/gallery", title: "Gallery", note: `${gallery.length} photographs.`, img: "/images/ravinder-portrait.jpg" },
  { href: "/little-nap", title: "Little Nap", note: "The company, the group and its partners.", img: "/images/journal/little-nap-franchise.jpg" },
  { href: "/connect", title: "Connect", note: "His LinkedIn and every Little Nap handle in one place.", img: "/images/ravinder-red-wall.jpg" },
];

/* ---------- Journey ---------- */

export type Chapter = {
  img?: string;
  art?: string;
  year: string;
  title: string;
  body: string;
  facts?: string[];
  href?: string;
  hrefLabel?: string;
  /** Vertical video embed address (Facebook reel or YouTube Short), shown in the viewer. */
  embed?: string;
};

export const chapters: Chapter[] = [
  {
    year: "Khanpur",
    title: "A middle-class boy from Khanpur.",
    art: "khanpur",
    body:
      "Ravinder Goel grew up in a middle-class family in Khanpur. Everything that follows started from there.",
  },
  {
    year: "Setback",
    title: "He failed, then started over.",
    art: "setback",
    body:
      "After long hours of study, he failed several MBA entrance exams and felt lost. He swallowed his pride, bought a fifth-grade math book to rebuild the basics, and began again.",
  },
  {
    year: "2002",
    title: "A management degree in Mumbai.",
    art: "mba",
    body:
      "From 2002 to 2004 he studied for a Master of Management Studies at Welingkar Institute of Management, and was elected a member of its Managing Council.",
    facts: [
      "BBA, Apeejay School of Management, and B.Com, Delhi University: 1997 to 2000",
      "M.Com, Annamalai University: 2000 to 2002",
    ],
  },
  {
    year: "2004",
    title: "Learning to sell.",
    art: "door-to-door",
    body:
      "He learned sales from scratch, knocking on the doors of houses under construction. Over the next seven years he worked across jewellery retail, luxury interiors and furniture distribution.",
    facts: [
      "2004 to 2006: North India retail, Carbon Accessories",
      "2006 to 2008: sales and marketing, Mon Chateau, Bengaluru",
      "2008 to 2011: all-India furniture sales, R.I.P.L.",
    ],
  },
  {
    year: "2011",
    title: "He noticed people didn't want to get up.",
    img: "/images/journal/the-observation-behind-little-nap.jpg",
    body:
      "Recliners were far from mainstream in India. He noticed that the moment customers sat on one, they didn't want to get up. He saw an experience, not just furniture.",
  },
  {
    year: "Day one",
    title: "₹5 lakh, one room, three people.",
    art: "day-one",
    body:
      "In July 2011 he started Little Nap with a credit card loan of ₹5 lakh, a 600 sq. ft. display area and a team of three. He handled sales, dispatch and invoicing himself, including midnight dispatches.",
  },
  {
    year: "2015",
    title: "Recognised in Dubai.",
    img: "/images/journey-moments/worlds-greatest-leaders-2015.jpg",
    href: "/recognition",
    hrefLabel: "See the award",
    body:
      "He was named The World's Greatest Leader 2015 for Asia and the GCC, selected among 120 business leaders from more than 1,100 nominations. The award was presented at the Jumeirah Tower Hotel in Dubai.",
  },
  {
    year: "2018",
    title: "A purple ticket on national television.",
    img: "/images/journey-moments/purple-ticket-2018.jpg",
    href: "/recognition",
    hrefLabel: "See the feature",
    body:
      "At the Franchise India Show on Times Now, he presented Little Nap Recliners to the jury on India's biggest business reality show. Little Nap won the purple ticket.",
  },
  {
    year: "2020",
    title: "La-Z-Boy chose Little Nap.",
    img: "/images/journal/la-z-boy-in-india.jpg",
    body:
      "In April 2020, during the lockdown, Little Nap signed its first contract with La-Z-Boy and became the brand's exclusive partner in India.",
    facts: [
      "La-Z-Boy's stated reasons: business ethics, core values, the team and ten years of growth",
    ],
    href: "/la-z-boy",
    hrefLabel: "Read the La-Z-Boy story",
  },
  {
    year: "Tested",
    title: "He kept going through the hard years.",
    body:
      "Press profiles credit his resilience through the pandemic and a factory fire.",
  },
  {
    year: "2022",
    title: "From one room to twelve showrooms.",
    img: "/images/journal/little-nap-franchise.jpg",
    body:
      "By 2022 Little Nap had grown from a 600 sq. ft. showroom to 12 showrooms and 75,000 sq. ft. of production units.",
  },
  {
    year: "2023",
    title: "Leading beyond his own company.",
    img: "/images/ravinder-showroom-arms.jpg",
    body:
      "In March 2023 he was elected Vice President, North India Chapter, of AFMT, the Association of Furniture Manufacturers & Traders (INDIA). Members have since re-elected him, and in 2026 he began a third consecutive term. In December 2023 Welingkar gave him its Pride of Welingkar Award for entrepreneurial success.",
  },
  {
    year: "2026",
    title: "Fifteen years on.",
    img: "/images/journal/recliners-in-1300-cinema-screens.jpg",
    body:
      "Little Nap now runs 2 factories and 19 showrooms with a team of 470+, and a monthly capacity of 5,000 recliners. Its seats are in 1,300+ cinema screens. In February 2026 the Indian Achievers Forum named him Entrepreneur of the Year.",
  },
  {
    year: "Next",
    title: "Creation, not imitation.",
    img: "/images/ravinder-studio-point.jpg",
    body:
      "His guiding belief is that India can lead in comfort innovation, not by imitation, but by creation. His vision is to redefine comfort as an experience.",
  },
];

/* ---------- La-Z-Boy ---------- */

export type Stop = {
  img?: string;
  place: string;
  label: string;
  year?: string;
  lon: number;
  lat: number;
  k: number;
  title: string;
  body: string;
};

export const laZBoy = {
  intro:
    "From Monroe, Michigan in 1927 to Thailand and across Asia, then to the exclusive partnership in India in 2020.",
  stops: [
    {
      place: "Monroe, Michigan",
      label: "La-Z-Boy",
      lon: -83.4,
      lat: 41.9,
      k: 1.25,
      year: "1927",
      title: "It starts in Monroe, Michigan.",
      body:
        "Cousins Edward Knabusch and Edwin Shoemaker start a furniture business in Monroe and design a reclining wood-slat porch chair. A naming contest gives the chair its name: La-Z-Boy.",
    },
    {
      place: "Thailand",
      label: "Thailand",
      lon: 100.5,
      lat: 13.75,
      k: 1.2,
      year: "1998",
      title: "Asia begins in Thailand.",
      body:
        "La-Z-Boy Thailand is set up as a joint venture between Thai and New Zealand partners and La-Z-Boy USA, to make recliners for La-Z-Boy. Its capacity at the start is 1,200 seats a year.",
    },
    {
      place: "Chon Buri, Thailand",
      label: "Chon Buri",
      lon: 101.0,
      lat: 13.36,
      k: 3.0,
      year: "2004",
      title: "A factory that serves the world.",
      body:
        "A new factory is built in Chon Buri province to meet rising demand. Annual capacity now reaches 156,000 seats, and about 90% is exported. La-Z-Boy Asia now covers over 18 countries.",
    },
    {
      place: "India",
      label: "India",
      lon: 78.9,
      lat: 22.5,
      k: 2.1,
      year: "2020",
      title: "The exclusive partnership for India.",
      body:
        "In April 2020, during the lockdown, Little Nap signed its first contract with La-Z-Boy and became its exclusive partner in India.",
    },
    {
      place: "Delhi",
      label: "Delhi",
      lon: 77.2,
      lat: 28.6,
      k: 2.8,
      year: "2022",
      title: "La-Z-Boy meets the team.",
      body:
        "Little Nap is headquartered in New Delhi. On 12 December 2022 La-Z-Boy visited for the first time to meet the team.",
    },
    {
      place: "Little Nap",
      label: "Little Nap",
      lon: 77.15,
      lat: 28.49,
      k: 3.4,
      year: "2023",
      title: "Signed in person.",
      body:
        "On 20 April 2023 a contract ceremony was held at Little Nap's office, attended by La-Z-Boy's Asia team.",
    },
  ] as Stop[],
  partnerNote:
    "Exclusive partner means Little Nap is La-Z-Boy's authorised partner in India, bringing La-Z-Boy, Incorporated, Michigan, USA to Indian homes.",
  whyTitle: "Why they chose Little Nap",
  why:
    "According to CEO Insights, La-Z-Boy selected Little Nap as its authorised partner in India because of its business ethics and core values, its team, and its growth over ten years.",
  timeline: [
    { date: "1927", text: "Edward Knabusch and Edwin Shoemaker start La-Z-Boy in Monroe, Michigan." },
    { date: "1998", text: "La-Z-Boy Thailand begins as a joint venture with Thai and New Zealand partners." },
    { date: "2004", text: "The Chon Buri factory in Thailand is built to meet rising demand." },
    { date: "April 2020", text: "First contract signed during the lockdown. Little Nap becomes La-Z-Boy's exclusive partner in India." },
    { date: "October 2022", text: "A La-Z-Boy business meeting is held in the USA." },
    { date: "12 December 2022", text: "La-Z-Boy visits for the first time to meet the team." },
    { date: "March 2023", text: "Little Nap's team attends a La-Z-Boy conference and receives a partner recognition award." },
    { date: "20 April 2023", text: "A contract ceremony is held at Little Nap's office, attended by La-Z-Boy's Asia team." },
  ],
  sources: [
    { label: "La-Z-Boy on Wikipedia", href: "https://en.wikipedia.org/wiki/La-Z-Boy" },
    { label: "La-Z-Boy Thailand, AmCham Thailand", href: "https://connect.amchamthailand.com/list/member/la-z-boy-thailand-ltd-2271" },
    { label: "La-Z-Boy India", href: "https://la-z-boyindia.com/" },
  ],
  links: [
    { label: "Watch the founder tell the story", href: "https://x.com/LittleNap1/status/1898580754768306588" },
    { label: "Shop La-Z-Boy at Little Nap", href: "https://www.littlenap.in/lazboy" },
    { label: "About La-Z-Boy at Little Nap", href: "https://www.littlenap.in/about-lazyboy" },
    { label: "La-Z-Boy India", href: "https://www.la-z-boyindia.com/" },
  ],
};

/* ---------- Beliefs ---------- */

export const beliefs = [
  { label: "On comfort", text: "Comfort is not a luxury. It's a fundamental human experience." },
  { label: "On design", text: "Design is not just about aesthetics, it's how we shape emotion, behaviour and memory." },
  { label: "On the home, on the High Life podcast", text: "A good home without a couple of recliners is not complete." },
  { label: "On customers", text: "The customer always comes first." },
  { label: "On India", text: "India can lead in comfort innovation, not by imitation, but by creation." },
  { label: "On teams, at the Q2 review on 8 October 2026", text: "When leaders give the plan, people listen. When teams shape the plan, they own it." },
  { label: "On learning", text: "We are all students for life." },
  { label: "The values he returns to", text: "Truth. Simplicity. Humility. Peace." },
];

/* ---------- Recognition ---------- */

export type Entry = {
  year: string;
  title: string;
  source: string;
  note?: string;
  href?: string;
  img?: string;
  /** Full-size picture of the certificate, cover or page. When present the card opens it in a viewer. */
  full?: string;
  /** Awards only: given to him, or to the company. */
  who?: "him" | "company";
  /** Label for the link in the viewer. Defaults to "Read at the source". */
  hrefLabel?: string;
  /** Vertical video embed address (Facebook reel or YouTube Short), shown in the viewer. */
  embed?: string;
};

const aw = "/images/awards/";

export const recognition: { awards: Entry[]; press: Entry[]; talks: Entry[] } = {
  awards: [
    // ---- Awarded to Ravinder Goel ----
    {
      who: "him",
      year: "2026",
      title: "Entrepreneur of the Year 2026",
      source: "Indian Achievers Forum",
      note: "For outstanding entrepreneurial leadership contributing to India's manufacturing growth and socio-economic development under the Viksit Bharat @2047 vision. Conferred at the National Summit 2026 on 11 February 2026 in New Delhi.",
      href: "https://www.iafindia.com/mr-ravinder-goel/",
      img: aw + "eoy-2026.jpg",
      full: aw + "eoy-2026.jpg",
    },
    {
      who: "him",
      year: "2025",
      title: "The Most Influential Business Leaders of 2025",
      source: "The Business Fame",
      note: "An annual listing for exceptional leadership, innovation and contribution to the industry. He is also profiled in the issue: \"Ravinder Goel: Redefining Comfort with Craft, Conviction, and a Cause\".",
      href: "https://thebusinessfame.com/magazines/digital/the-most-influential-leaders-to-follow-in-2025-vol04/#page=1",
      img: aw + "business-fame-2025.jpg",
      full: aw + "business-fame-2025.jpg",
    },
    {
      who: "him",
      year: "2025",
      title: "10 Best Business Leaders in India 2025",
      source: "TradeFlock",
      note: "Honoured for remarkable efforts and unwavering commitment in revolutionising the Indian business landscape.",
      href: "https://tradeflock.com/ravinder-goel-10-best-business-leaders-in-india-2025",
      img: aw + "tradefloc-2025.jpg",
      full: aw + "tradefloc-2025.jpg",
    },
    {
      who: "him",
      year: "2023",
      title: "Pride of Welingkar Award, Entrepreneurial Success",
      source: "Welingkar Institute of Management",
      note: "A distinguished alumnus honour, awarded at the Annual Alumni Awards ceremony in Mumbai in December 2023.",
    },
    {
      who: "him",
      year: "2023",
      title: "100 Inspiring Entrepreneurs of India 2023",
      source: "The Entrepreneurs of India",
      href: "https://www.theentrepreneursofindia.in/post/ravinder-goel-100-inspiring-entrepreneurs-of-india-2023",
      img: "https://static.wixstatic.com/media/ec32c5_0d863dda8344498cb7a1ad0c4e55ec85~mv2.jpeg/v1/fill/w_1066,h_1600,al_c,q_85/ec32c5_0d863dda8344498cb7a1ad0c4e55ec85~mv2.jpeg",
    },
    {
      who: "him",
      year: "2022",
      title: "Certificate of Appreciation, Startup Summit 2022",
      source: "Franchise India Holdings Limited",
      note: "For his contribution to the Startup Summit at the 126th Franchise & Retail Opportunity Expo, held on 2 and 3 December 2022 at the Bombay Exhibition Centre, Mumbai. Signed by Ritu Marya, Editor-in-Chief, Franchise India & Entrepreneur Media.",
      img: aw + "startup-summit-2022.jpg",
      full: aw + "startup-summit-2022.jpg",
    },
    {
      who: "him",
      year: "2021",
      title: "Top 10 Luxury Brand Leaders in Sofa 2021",
      source: "CEO Insights",
      note: "An annual recognition of leaders of luxury sofa brands. He was also the magazine's October 2021 cover story.",
      href: "https://www.ceoinsightsindia.com/leader/ravinder-goel-steering-indian-furniture-industry-to-a-promising-future-cid-3371.html",
      img: aw + "ceo-luxury-2021.jpg",
      full: aw + "ceo-luxury-2021.jpg",
    },
    {
      who: "him",
      year: "2018",
      title: "Purple Ticket Winner, Franchise India Show 2018",
      source: "Times Now",
      note: "He presented Little Nap Recliners to the jury on India's biggest business reality show, and Little Nap won the purple ticket.",
      href: "http://www.youtube.com/watch?v=DcIbyzaTmvE",
      hrefLabel: "Watch the episode",
      img: aw + "purple-ticket-2018.jpg",
      full: aw + "purple-ticket-2018.jpg",
    },
    {
      who: "him",
      year: "2015",
      title: "The World's Greatest Leader 2015, Asia and GCC",
      source: "URS Group and PwC",
      note: "Selected among 120 business leaders from more than 1,100 nominations. Research by United Research Services, chosen by consumers and industry, process reviewed by PwC. Presented in Dubai in December 2015.",
      img: aw + "worlds-greatest-leaders-2015.jpg",
      full: aw + "worlds-greatest-leaders-2015.jpg",
    },
    // ---- Awarded to Little Nap ----
    {
      who: "company",
      year: "2024",
      title: "Indian Achievers' Award for Promising MSME",
      source: "Indian Achievers' Forum",
      note: "Presented to Little Nap Recliners in recognition of outstanding professional achievement and contribution towards nation building.",
      href: "https://www.littlenap.in/awards",
      img: aw + "indian-achievers-2024.jpg",
      full: aw + "indian-achievers-2024.jpg",
    },
    {
      who: "company",
      year: "2024",
      title: "ET MSME Awards 2024, shortlisted nominee",
      source: "The Economic Times",
      note: "Little Nap Designs Private Limited was shortlisted as a nominee for its contribution to the MSME sector.",
      img: aw + "et-msme-2024.jpg",
      full: aw + "et-msme-2024.jpg",
    },
    {
      who: "company",
      year: "2023",
      title: "Best Companies to Work For 2023",
      source: "Prime Insights",
      note: "For empowering its people, motivating employees to grow by learning from mistakes and building an amiable corporate environment.",
      href: "https://primeinsights.in/little-nap-recliners/",
      img: aw + "prime-best-company-2023.jpg",
      full: aw + "prime-best-company-2023.jpg",
    },
    {
      who: "company",
      year: "2022",
      title: "CRISIL SME Grading: SME 2",
      source: "CRISIL, an S&P Global company",
      note: "Awarded to Little Nap Designs Private Limited on 10 September 2022, valid until 9 September 2023. The grading indicates a high level of creditworthiness relative to other SMEs.",
      img: aw + "crisil-sme-2022.jpg",
      full: aw + "crisil-sme-2022.jpg",
    },
    {
      who: "company",
      year: "2021",
      title: "Indian Achievers' Award for Excellence in Manufacturing, 2021-22",
      source: "Indian Achievers' Forum",
      note: "Presented to Little Nap Designs Pvt. Ltd. for outstanding achievement in manufacturing of recliners and contribution in nation building.",
      img: aw + "indian-achievers-2021-22.jpg",
      full: aw + "indian-achievers-2021-22.jpg",
    },
    {
      who: "company",
      year: "2015",
      title: "The World's Greatest Brands 2015, Asia and GCC",
      source: "URS International Asia One",
      note: "Little Nap Design Pvt. Ltd, manufacturing industry, recliner category. Research by United Research Services, chosen by consumers and industry, process reviewed by PwC.",
      img: aw + "worlds-greatest-brands-2015.jpg",
      full: aw + "worlds-greatest-brands-2015.jpg",
    },
  ],
  press: [
    { year: "2026", title: "Forty Over 40: 40 leaders driving growth and innovation after 40", source: "Hindustan Times Brand Studio, compiled by StartupNxt", note: "Ravinder Goel is featured among 40 founders and leaders in the Consumer Brands category. Published 12 October 2026 as a brand story created by HT Brand Studio.", href: "https://www.hindustantimes.com/brand-stories/startupnxt-features-40-leaders-driving-growth-and-innovation-after-40-101791808753700.html", img: aw + "forty-over-40-2026.jpg" },
    { year: "2026", title: "How Ravinder Goel Made Little Nap the Go-To for Ultimate Relaxation", source: "Sugermint", note: "Published 5 February 2026.", href: "https://sugermint.com/ravinder-goel/", img: aw + "sugermint-logo.png" },
    { year: "2025", title: "Ravinder Goel: Redefining Comfort with Craft, Conviction, and a Cause", source: "The Business Fame", note: "A long profile of how he started Little Nap with a ₹5 lakh loan and a 600 sq. ft. workshop, and of his role as Vice President (North) of the Association of Furniture Manufacturers of India. Published 7 July 2025.", href: "https://thebusinessfame.com/ravinder-goel-redefining-comfort-with-craft-conviction-and-a-cause/", img: aw + "business-fame-logo.png" },
    { year: "2025", title: "10 Best Business Leaders in India 2025: Ravinder Goel", source: "TradeFlock, April 2025 (Vol 09, Issue 06)", note: "A two-page feature in the magazine's April 2025 cover issue. See the certificate in the Awards tab.", href: "https://tradeflock.com/magazine-10-best-business-leaders-in-india-2025/", hrefLabel: "Read the magazine", img: aw + "tradeflock-cover-2025.jpg", full: aw + "tradeflock-page-2025.jpg" },
    { year: "2026", title: "Little Nap Recliners achieves BIS certification under IS 302 (Part 1):2024 for motorized recliners", source: "ArticleBiz, written by Little Nap's team", note: "Published on 3 September 2026 by the company, on its BIS product certification.", href: "https://articlebiz.com/article/1052835058-little-nap-recliners-achieves-bis-certification-under-is-302-part-12024-for-motorized-recliners", img: aw + "articlebiz-logo.png" },
    {
      year: "2023",
      title: "Little Nap Recliners: A Brand Committed to Elevating the Future of the Recliner Industry Worldwide",
      source: "Prime Insights",
      note: "The March 2023 cover story, with Little Nap on the cover.",
      href: "https://primeinsights.in/little-nap-recliners/",
      img: aw + "prime-cover-2023.jpg",
    },
    {
      year: "2022",
      title: "Meet Ravinder Goel, Brain Behind the Little Nap Recliner",
      source: "The Entrepreneurs of India",
      note: "In his own words: why he chose entrepreneurship, how Little Nap began in 2011 and what he considers the key to success.",
      href: "https://www.theentrepreneursofindia.in/post/meet-ravinder-goel-brain-behind-the-little-nap-recliner",
      img: aw + "teoi-feature.jpg",
      full: aw + "teoi-feature.jpg",
    },
    {
      year: "2021",
      title: "Steering Indian Furniture Industry to a Promising Future",
      source: "CEO Insights, October 2021 cover story",
      note: "His cover story as one of the Top 10 Luxury Brand Leaders in Sofa.",
      href: "https://www.ceoinsightsindia.com/leader/ravinder-goel-steering-indian-furniture-industry-to-a-promising-future-cid-3371.html",
      img: aw + "ceo-cover-2021.jpg",
      full: aw + "ceo-cover-2021.jpg",
    },
    {
      year: "Interview",
      title: "Advance knowledge and particular demands of our clients motivates us to beat our competitors",
      source: "Franchise India, interview with directors Ravinder and Naveen Goel",
      href: "https://franchiseindia.com/insights/en/article/advance-knowledge-and-particular-demands-of-our-clients-motivates-us-to-beat-our-competitors-ravinder-and-naveen-goel.39397",
      img: aw + "franchiseindia-logo.png",
    },
    {
      year: "2019",
      title: "Rendering Comfort at the Top-Notch: Little Nap Recliners",
      source: "Theater World",
      href: "https://www.littlenap.in/sites/default/files/theater-world1.pdf",
    },
  ],
  talks: [
    { year: "2026", title: "Stop Complaining, Start Building", source: "YouTube Short, Little Nap Recliners", note: "A one-minute talk on the mindset behind every business that lasts.", href: "https://www.youtube.com/shorts/07K8w8aM-jU", hrefLabel: "Watch on YouTube", embed: "https://www.youtube-nocookie.com/embed/07K8w8aM-jU?autoplay=1&rel=0" },
    { year: "2026", title: "The Mindset Behind Building a Business Empire", source: "The Bigg Daddy Talks podcast", href: "https://www.youtube.com/watch?v=r3nnFgGnte8" },
    { year: "2026", title: "From 5 Lacs to 100Cr+: The Inspiring Journey of Ravinder Goel", source: "High Life podcast", note: "Recorded at the Little Nap experience centre in Panipat.", href: "https://youtu.be/59Su9Sp2uDw" },
    { year: "2025", title: "How He Built a ₹100 Crore Furniture Empire", source: "Personal story episode", note: "On failed entrance exams, a fifth-grade math book and learning sales door to door.", href: "https://youtu.be/lZpzhJfoxog" },
    { year: "2025", title: "Recliner manufacturer's journey from ₹22 Cr to ₹92 Cr revenue with joy", source: "Business Coaching India, Rahul Jain (Facebook reel)", href: "https://www.facebook.com/reel/1809809120240841/", hrefLabel: "Open on Facebook", img: aw + "rahul-jain-reel.jpg", embed: "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1809809120240841%2F&show_text=false&width=267&t=0" },
    { year: "2025", title: "How One Simple Observation Built a ₹100 Crore Brand", source: "Podcast", note: "On the 2011 observation that customers on a recliner didn't want to get up.", href: "https://www.youtube.com/watch?v=h8XsLDtAtxQ&t=752s" },
    { year: "2019", title: "Business Ki Aawaz", source: "Janta TV, 7 September 2019", note: "A full interview on his entrepreneurial journey and business challenges.", href: "https://www.youtube.com/watch?v=pYPJTgM-lv8" },
    { year: "2018", title: "Franchise India Show 2018", source: "Times Now", note: "He presented Little Nap Recliners on the show and won the purple ticket. See the award in the Awards tab.", href: "http://www.youtube.com/watch?v=DcIbyzaTmvE" },
  ],
};

/* ---------- Little Nap ---------- */

export const littleNap = {
  intro:
    "The company Ravinder Goel founded in July 2011 with ₹5 lakh, a 600 sq. ft. display area and a team of three.",
  today: [
    "Today it is a self-funded group of ",
    { n: 470, suffix: "+" },
    " people, ",
    { n: 2 },
    " factories and ",
    { n: 19 },
    " exclusive showrooms, with a monthly capacity of ",
    { n: 5000 },
    " recliners.",
  ],
  cinema: [
    "Its seats are in ",
    { n: 1300, suffix: "+" },
    " cinema screens, trusted by PVR INOX, Cinepolis and NY Cinemas.",
  ],
  placesTitle: "Where you find it",
  places: ["Homes", "Home theatres", "Multiplexes", "Hospitals", "Clubhouses", "Luxury buses"],
  craft:
    "German engineering, Indian craftsmanship and global design, with a 67-point quality inspection system to standardise durability and reliability.",
  groupTitle: "The Little Nap Group",
  group: [
    {
      name: "Little Nap Designs Pvt. Ltd.",
      logo: "/logos/little-nap.png",
      text: "The company he founded in July 2011, which makes Little Nap Recliners. It runs 2 manufacturing units at IMT Manesar, Haryana, and 19 exclusive showrooms.",
    },
    {
      name: "La-Z-Boy India",
      logo: "/logos/la-z-boy.png",
      text: "Little Nap is La-Z-Boy's exclusive partner in India, bringing La-Z-Boy, Incorporated, Michigan, USA to Indian homes.",
      href: "/la-z-boy",
      hrefLabel: "Read how it happened",
    },
    {
      name: "Seating Spectrum, Malaysia",
      logo: "/logos/seating-spectrum.png",
      text: "A global partner and joint venture. The first Seating Spectrum chairs made in India were produced at the Little Nap factory and launched at Big Cine Expo 2026 in Chennai, on 18 and 19 August 2026.",
    },
    {
      name: "Little Nap Seating Spectrum Private Limited",
      text: "A joint venture that makes standard cinema and auditorium chairs using Malaysian technology.",
    },
    {
      name: "Contract manufacturing",
      text: "The factories also make furniture for other brands.",
    },
  ],
  outro: "Joy of Comfort",
};

/* ---------- Connect ---------- */

export type QuickLink = { label: string; handle: string; href: string };

export const connect: { group: string; links: QuickLink[] }[] = [
  {
    group: "Ravinder Goel",
    links: [
      { label: "LinkedIn", handle: "in/ravindergoel", href: LINKEDIN },
      { label: "Crunchbase", handle: "person/ravinder-goel-b078", href: "https://www.crunchbase.com/person/ravinder-goel-b078" },
      { label: "IMDb", handle: "name/nm17756087", href: "https://www.imdb.com/name/nm17756087/" },
    ],
  },
  {
    group: "Little Nap Recliners",
    links: [
      { label: "Company website", handle: "littlenap.in", href: "https://www.littlenap.in" },
      { label: "Company LinkedIn", handle: "company/little-nap", href: "https://www.linkedin.com/company/little-nap" },
      { label: "Crunchbase", handle: "organization/little-nap-recliners", href: "https://www.crunchbase.com/organization/little-nap-recliners" },
      { label: "Seating Spectrum on Crunchbase", handle: "organization/a-c-seating-spectrum", href: "https://www.crunchbase.com/organization/a-c-seating-spectrum" },
      { label: "Little Nap Subhav on Crunchbase", handle: "organization/little-nap-subhav", href: "https://www.crunchbase.com/organization/little-nap-subhav" },
      { label: "Find a showroom", handle: "littlenap.in/showroom", href: "https://www.littlenap.in/showroom" },
      { label: "Franchise enquiries", handle: "littlenap.in/franchise", href: "https://www.littlenap.in/franchise" },
      { label: "Contact", handle: "littlenap.in/contact", href: "https://www.littlenap.in/contact" },
    ],
  },
];

/* ---------- Values (from Little Nap's own DNA and Core Values posters) ---------- */

export const dna = [
  { label: "Our vision", text: "To redefine the future of comfort and create an Indian legacy that reaches the world." },
  { label: "Our mission", text: "Delivering comfort with commitment: through innovation, customized seating, uncompromising quality and experiences that stay with every customer." },
  { label: "Our purpose", text: "We exist to make every moment worth sinking into." },
  { label: "Our culture", text: "Karo Toh Sabki Baat Karo. If you speak, speak for all." },
  { label: "Our brand promise", text: "Comfort You Can Feel. A Brand You Can Trust." },
];

export const coreValues = [
  { name: "Customer First", line: "Customer is God.", text: "Feel what the customer feels. Listen to everyone. Follow up. Customers include our clients, our vendors and our own people." },
  { name: "Integrity", line: "No wrong pitch, ever.", text: "Never cheat. Never promise what we don't have. Be straightforward, honest and truthful." },
  { name: "Ownership", line: "Act like it is your own company.", text: "Take ownership and accountability for the outcome, not just the task." },
  { name: "Learning", line: "The more you learn, the more you implement.", text: "Learning never stops, for any of us. We keep growing, one lesson at a time." },
  { name: "One Team, One Dream", line: "Unity in diversity.", text: "Teamwork, zero politics, transparency from top to bottom, and learning and growing together." },
];

/* ---------- Little Nap in 3D ---------- */

export const recliner = [
  { year: "2011", title: "He noticed people didn't want to get up.", text: "Recliners were far from mainstream in India. He saw that the moment customers sat on one, they didn't want to get up. He saw an experience, not just furniture." },
  { year: "July 2011", title: "One chair, one room, three people.", text: "Little Nap began with a ₹5 lakh credit card loan, a 600 sq. ft. display area and a team of three." },
  { year: "2018", title: "A purple ticket on national television.", text: "At the Franchise India Show on Times Now, Little Nap won the purple ticket." },
  { year: "2020", title: "A second name on the chair.", text: "During the lockdown, Little Nap signed its first contract with La-Z-Boy and became its exclusive partner in India." },
  { year: "2022", title: "Twelve showrooms.", text: "From a 600 sq. ft. showroom to 12 showrooms and 75,000 sq. ft. of production units." },
  { year: "2026", title: "In 1,300+ cinema screens.", text: "2 factories, 19 showrooms, a team of 470+ and a monthly capacity of 5,000 recliners." },
];

/* ---------- Ravinder in his own words ----------
   Only verbatim, sourced quotations go here. Each needs text, source and (where known) a link.
   Nothing is shown on a page until an entry exists, so no line is ever written in his voice for him. */

export type Quote = { text: string; source: string; href?: string };
export const quotes: Record<string, Quote | undefined> = {};

export const proof = [
  { n: "2011", l: "started with a ₹5 lakh credit card loan" },
  { n: "2", l: "factories" },
  { n: "19", l: "showrooms" },
  { n: "470+", l: "people" },
];

/* ---------- Showrooms (from the Little Nap store locator) ---------- */

export type Showroom = { city: string; state: string; region: "North" | "West" | "South" | "Central"; phone: string; map: string; img: string; address?: string; hours?: string; weekOff?: string };
const SR = "https://little-nap-website.savaapi.com/ssr/little/little-nap-website/assets/showrooms";
/** Showrooms named in Little Nap's WhatsApp assistant list (Dec 2026). */
export const SHOWROOM_COUNT = 19;
export const showrooms: Showroom[] = [
  { city: "Agra", state: "Uttar Pradesh", region: "North", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/pumK7cqwW7gA56Rs7", img: `${SR}/agra/1.webp?v=f0d71bb2`, address: "Unique Lites Furniture, Rishi Plaza, Agra Mathura Bypass Road, Khandari, Agra, Uttar Pradesh 282005", hours: "10:00 AM to 9:00 PM", weekOff: "Tuesday" },
  { city: "Ahmedabad", state: "Gujarat", region: "West", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/s4iqQH5hrSqzPgqx5", img: `${SR}/ahmedabad/1.webp?v=0ea4333d`, address: "105 First Floor, Unicus Shyamal, Shyamal Crossroads, Ahmedabad, Gujarat 380015", hours: "11:00 AM to 8:00 PM" },
  { city: "Bangalore", state: "Karnataka", region: "South", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/2WXrmXbEQgbs92Ee6", img: `${SR}/bangalore/1.webp?v=c2570991`, address: "Sony World Signal, Iyyapan Towers, 42/1, facing Intermediate Ring Road, signal Ejipura, Koramangala, Bengaluru, Karnataka 560047", hours: "10:30 AM to 9:00 PM" },
  { city: "Bhopal", state: "Madhya Pradesh", region: "Central", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/wE59UoS7NqccUW6b6", img: `${SR}/bhopal/1.webp?v=51e7b769`, address: "Phase-2, Dmart Service Road, Plot No. 96, Narmadapuram Road, Vidhya Nagar, Bhopal, Madhya Pradesh 462026", hours: "11:00 AM to 8:00 PM" },
  { city: "Chennai", state: "Tamil Nadu", region: "South", phone: "+91 94432 12345", map: "https://maps.app.goo.gl/KFgaJf1P5yg6HVSr9", img: `${SR}/chennai/1.webp?v=625a4bd6`, address: "1/4, Service Road West Mogappair, near Decathlon Sports, Nolambur, Chennai, Tamil Nadu 600058", hours: "10:00 AM to 8:00 PM" },
  { city: "Coimbatore", state: "Tamil Nadu", region: "South", phone: "+91 94432 12345", map: "https://maps.app.goo.gl/Dj1ecku5Li2t9tX77", img: `${SR}/coimbatore/1.webp?v=bd0f6a2c`, address: "1/482, Avinashi Road, Near S.P. Apparels Ltd, Neelambur, Tamil Nadu 641062", hours: "10:00 AM to 9:00 PM" },
  { city: "Ghitorni", state: "New Delhi", region: "North", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/AaGusGYyiYkzBpcz5", img: `${SR}/ghitorni/1.webp?v=0a362002`, address: "844, M.G road, Ghitorni (opposite metro pillar no 114), Ghitorni, New Delhi, Delhi 110030", hours: "11:00 AM to 8:30 PM" },
  { city: "Hyderabad", state: "Telangana", region: "South", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/VvVUtCF6xf4raRVp6", img: `${SR}/hyderabad/1.webp?v=951fb81b`, address: "4th Floor, 12, Shivaji Maharaj Road, Ministers Colony, NBT Nagar, Banjara Hills, Hyderabad, Telangana 500028", hours: "11:00 AM to 8:00 PM", weekOff: "Sunday" },
  { city: "Indore", state: "Madhya Pradesh", region: "Central", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/3TxbHhsLBJs1RNJs5", img: `${SR}/indore/1.webp?v=b1805c65`, address: "LG-1/2, Vidyapati Complex, Race Course Rd, New Palasia Extension, Indore, Madhya Pradesh 452001", hours: "11:00 AM to 8:00 PM", weekOff: "Sunday" },
  { city: "Jaipur", state: "Rajasthan", region: "North", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/pqa1AnWjLS3BVb6T6", img: `${SR}/jaipur/1.webp?v=51d29844`, address: "1st Floor, Atalon Furniture Building, Surya Nagar, Near Ridhi Sidhi Circle, Gopalpura Bypass Road, Jaipur, Rajasthan 302019", hours: "11:00 AM to 8:00 PM" },
  { city: "Kirti Nagar", state: "New Delhi", region: "North", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/WUTnaxUUL9fJMkRQ6", img: `${SR}/kirti-nagar/1.webp?v=567321d6`, address: "20 - 21, Mansarovar Garden, Furniture Block, Kirti Nagar, New Delhi, Delhi 110015", hours: "11:00 AM to 9:00 PM" },
  { city: "Ludhiana", state: "Punjab", region: "North", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/65opQBXzDNGZ7twb6", img: `${SR}/ludhiana/1.webp?v=72265cf9`, address: "B-28/814, Punjab Mata Nagar, Pakhowal Road, Near Celebration Guest House, Ludhiana, Punjab 141013", hours: "11:00 AM to 8:00 PM" },
  { city: "Mumbai", state: "Maharashtra", region: "West", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/C45i4JFST19szyWCA", img: `${SR}/mumbai/1.webp?v=c9901f5f`, address: "08, Raghuvanshi Mills, Senapati Bapat Marg, Lower Parel West, Mumbai, Maharashtra 400013", hours: "11:00 AM to 8:00 PM", weekOff: "Sunday" },
  { city: "Panipat", state: "Haryana", region: "North", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/a4pagQjnBDDs1tTE6", img: `${SR}/panipat/1.webp?v=9f7200df`, address: "HIE Life Global Technologies, 182, Khasra #720, Adjacent Suvidha Bajaj Motorcycles, GT Road, Panipat, Haryana 132103", hours: "10:30 AM to 7:30 PM", weekOff: "Sunday" },
  { city: "Puducherry", state: "Puducherry", region: "South", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/YMLA2iM2T748Hxy86", img: "/images/journal/recliner-showrooms-tamil-nadu.jpg", address: "149, 100 Feet Rd, Bharathidasan Nagar, Mudaliarpet, Puducherry 605004", hours: "10:00 AM to 8:00 PM", weekOff: "Sunday" },
  { city: "Pune", state: "Maharashtra", region: "West", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/54Pv9kdT2dzuxdMj6", img: `${SR}/pune/1.webp?v=198f3763`, address: "CREATICITY MALL, Ishanya Mall Rd, Shastrinagar, Yerawada, Pune, Maharashtra 411006", hours: "11:00 AM to 8:00 PM" },
  { city: "Raipur", state: "Chhattisgarh", region: "Central", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/dpXJU888sNZqVaD16", img: `${SR}/raipur/1.webp?v=5c6ec95c`, address: "Soha Homes, Block I - 14,15,16,17 Shriram Business Park, Vidhan Sabha Road, Opp. MGM Hospital, Raipur, Chhattisgarh 493111", hours: "11:00 AM to 8:30 PM" },
  { city: "Surat", state: "Gujarat", region: "West", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/gwPw145wcoGDAoC56", img: "/images/journal/recliner-showrooms-ahmedabad-vapi-gujarat.jpg", address: "1st Floor, Shree Laxminarayan Industrial Society, Z 366 to 379, Sachin Road, Baroda Rayon Corporation, Pandesara, Udhana, Surat, Gujarat 394210", hours: "10:00 AM to 8:00 PM", weekOff: "Sunday" },
  { city: "Vapi", state: "Gujarat", region: "West", phone: "+91 88828 00600", map: "https://maps.app.goo.gl/iHCTfWjzMWNA5qcG8", img: `${SR}/vapi/1.webp?v=412bc705`, address: "Plot No. 191, Vibrant Industrial Park, NH 48, Near Aum Auto, Phase 1, GIDC, Vapi, Gujarat 396191", hours: "10:00 AM to 8:00 PM" },
];

/* ---------- AmbitionBox employee reviews (5-star, quoted as written) ---------- */

export const employeeReviews: { quote: string; by: string; date: string }[] = [
  { quote: "The positive work environment, supportive management, and helpful team have made this journey a great learning experience. I truly appreciate the opportunity to learn, grow, and improve every day. Happy to be part of the little Nap family", by: "Process Coordinator, Gurugram", date: "23 Nov 2026" },
  { quote: "The supportive management friendly team positive work environment", by: "HR Executive, Manesar", date: "12 Nov 2026" },
  { quote: "I have loved the environment here of staff and management, everyone is very helpful here and I have learned a lot of things from my seniors and juniors.", by: "HR Executive, Manesar", date: "17 Oct 2026" },
  { quote: "The company is very good… They always support us. I got injured, and the company got my entire treatment done.", by: "Master Carpenter, Manesar", date: "17 Oct 2026" },
  { quote: "The company provides opportunities to learn all aspects of HR and helps us to take ownership. The culture of the company is also very good", by: "Senior HR Executive, New Delhi", date: "24 Aug 2026" },
];
