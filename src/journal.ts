export type Source = { label: string; href: string };
export type Block = { h?: string; p: string[] };
export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  updated?: string; // ISO, when the text was last changed
  minutes: number;
  topic: string;
  body: Block[];
  sources: Source[];
  related: Source[];
  faq?: { q: string; a: string }[];
};

const LI: Source = { label: "Ravinder Goel on LinkedIn", href: "https://www.linkedin.com/in/ravindergoel/" };

export const articles: Article[] = [
  {
    slug: "from-5-lakh-to-100-crore",
    title: "From ₹5 lakh to ₹100 crore: how Ravinder Goel started Little Nap",
    description:
      "In July 2011 Ravinder Goel started Little Nap Recliners with a ₹5 lakh credit card loan, a 600 sq. ft. display area and a team of three. This is how the first years went.",
    date: "2026-11-24",
    minutes: 4,
    topic: "Founder story",
    body: [
      {
        p: [
          "Little Nap Recliners began in July 2011. Ravinder Goel had left a job in furniture sales and had no outside investor. The money was a ₹5 lakh loan on a single credit card. The business was a 600 sq. ft. display area and a team of three.",
          "Fifteen years later the company says it has two factories, 18 showrooms, more than 470 people and a turnover above ₹100 crore, without outside funding.",
        ],
      },
      {
        h: "The first door was closed",
        p: [
          "In an interview with FounderGyaan that he shared on LinkedIn, Ravinder describes what happened when he quit his job. He went to friends expecting them to invest. Every one said no. He says that was when he understood that the world salutes the rising sun, and decided to bet on himself.",
        ],
      },
      {
        h: "Doing every job himself",
        p: [
          "In his own profile he writes that in the early years he managed sales, dispatch and invoicing himself, including midnight dispatches, and won early customers one call at a time.",
          "His sales approach, as quoted in the same interview, is simple: meet the customer, show the product, and solve the customer's problem.",
        ],
      },
      {
        h: "What came next",
        p: [
          "From that start the company reached cinema chains, an exclusive partnership with La-Z-Boy in India, and showrooms in cities across the country. Those stories are told in the other articles in this Journal.",
        ],
      },
    ],
    sources: [
      { label: "FounderGyaan interview, shared by Ravinder Goel", href: "https://www.linkedin.com/in/ravindergoel/" },
      { label: "Sugermint: How Ravinder Goel Made Little Nap the Go-To for Ultimate Relaxation (5 February 2026)", href: "https://sugermint.com/ravinder-goel/" },
      LI,
    ],
    related: [
      { label: "His journey", href: "/journey" },
      { label: "Press kit and fact sheet", href: "/press" },
      { label: "The Little Nap story", href: "/little-nap" },
      { label: "The observation behind Little Nap", href: "/journal/the-observation-behind-little-nap" },
    ],
  },
  {
    slug: "the-observation-behind-little-nap",
    title: "The observation behind Little Nap: customers who did not want to get up",
    description:
      "In 2011 recliners were far from mainstream in India. Ravinder Goel noticed that people who sat in one did not want to leave, and built Little Nap around that.",
    date: "2026-11-25",
    minutes: 3,
    topic: "Founder story",
    body: [
      {
        p: [
          "When Ravinder Goel started Little Nap in 2011, recliners were far from mainstream in India. In a podcast clip he shared, he explains the one thing he noticed: the moment customers sat in a recliner, they did not want to get up.",
          "That told him he was not selling another piece of furniture. He was selling an experience. He describes that observation as the foundation of Little Nap Recliners.",
        ],
      },
      {
        h: "Comfort as a human need",
        p: [
          "The same idea runs through how he describes the company. On his LinkedIn profile he writes that comfort is not a luxury but a fundamental human experience, and that design is how we shape emotion, behaviour and memory. Little Nap's stated vision is to redefine comfort as an experience.",
          "In a later conversation with the High Life team, recorded at their experience centre in Panipat, he said that a good home without a couple of recliners is not complete, and that India's demand for comfort is growing across cinemas and living rooms.",
        ],
      },
      {
        h: "Customer first",
        p: [
          "He calls the company's guiding philosophy Customer First. In his words, the biggest opportunities are often hidden in what customers already love.",
        ],
      },
    ],
    sources: [
      { label: "Podcast clip: How One Simple Observation Built a ₹100 Crore Brand (YouTube)", href: "https://www.youtube.com/watch?v=h8XsLDtAtxQ&t=752s" },
      { label: "High Life podcast: From 5 Lacs to 100Cr+ (YouTube)", href: "https://youtu.be/59Su9Sp2uDw" },
      LI,
    ],
    related: [
      { label: "Vision", href: "/vision" },
      { label: "Values", href: "/values" },
      { label: "His journey", href: "/journey" },
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
    ],
  },
  {
    slug: "failing-and-starting-over",
    title: "Failing the MBA exams and starting over: Ravinder Goel on rock bottom",
    description:
      "Ravinder Goel failed several MBA entrance exams, bought a fifth-grade maths book to rebuild his basics, and learned sales by knocking on doors. He tells the story in a YouTube interview.",
    date: "2026-11-26",
    minutes: 3,
    topic: "Founder story",
    body: [
      {
        p: [
          "In a YouTube conversation about building a ₹100 crore furniture business, Ravinder Goel spends most of the time on a period before the business existed. He describes a phase when he felt everything was over. He had failed several MBA entrance exams after studying for long hours every day.",
        ],
      },
      {
        h: "Rebuilding the basics",
        p: [
          "Instead of giving up, he says, he swallowed his pride, bought a fifth-grade maths book and started again from the fundamentals. He went on to study management at the Welingkar Institute of Management in Mumbai.",
        ],
      },
      {
        h: "Learning sales from scratch",
        p: [
          "He says he learned sales by knocking on the doors of houses under construction. Later he worked in retail and furniture sales in Delhi, Bengaluru and across South India, before starting Little Nap in 2011 with a small credit card loan.",
        ],
      },
      {
        h: "Why he tells it",
        p: [
          "He calls the conversation personal. It is, in his words, about resilience, self-belief and starting over when life feels uncertain, and he hopes it helps at least one person keep going.",
        ],
      },
    ],
    sources: [
      { label: "How He Built a ₹100 Crore Furniture Empire (YouTube)", href: "https://youtu.be/lZpzhJfoxog" },
      LI,
    ],
    related: [
      { label: "His journey", href: "/journey" },
      { label: "From ₹5 lakh to ₹100 crore", href: "/journal/from-5-lakh-to-100-crore" },
      { label: "Press kit and fact sheet", href: "/press" },
    ],
  },
  {
    slug: "recliners-in-1300-cinema-screens",
    title: "How Little Nap recliners reached more than 1,300 cinema screens",
    description:
      "From a first order from PVR to more than 1,300 screens and a joint venture with Seating Spectrum of Malaysia: the cinema side of Little Nap, and Ravinder Goel's role in it.",
    date: "2026-11-27",
    minutes: 4,
    topic: "Cinema",
    body: [
      {
        p: [
          "Cinema seating is the part of Little Nap that most people notice without knowing it. Ravinder Goel's profile lists PVR INOX, Cinepolis and NY Cinemas among the chains that have installed Little Nap recliners, and the company counts more than 1,300 screens today.",
        ],
      },
      {
        h: "A first order, then a count that kept rising",
        p: [
          "A 2021 CEO Insights feature records that the company closed its first order with PVR cinemas and later completed a cinema export order to Europe that was manufactured in 18 days. The number of screens has grown steadily since: the company has described itself as having 840+ screens, then around 1,200, and now more than 1,300.",
        ],
      },
      {
        h: "Meeting the industry in person",
        p: [
          "Little Nap exhibits at the industry's own events. In August 2026 Ravinder announced that he would be at the Little Nap booth (211) at BIG Cine Expo, Chennai Trade Centre, on 18 and 19 August, with new designs developed for cinemas. Afterwards he thanked cinema clients for their trust and called it one of the company's best Big Cine Expo experiences.",
        ],
      },
      {
        h: "A joint venture with Seating Spectrum",
        p: [
          "At the same expo, he said, Little Nap marked a milestone with Seating Spectrum of Malaysia. The joint venture brings Malaysian cinema seating expertise together with Little Nap's manufacturing in India, and the first Seating Spectrum chairs made at the Little Nap factory were launched there. The group now includes Little Nap Seating Spectrum Private Limited, which makes standard cinema and auditorium chairs.",
        ],
      },
    ],
    sources: [
      { label: "CEO Insights India: Ravinder Goel, Steering Indian Furniture Industry to a Promising Future", href: "https://www.ceoinsightsindia.com/leader/ravinder-goel-steering-indian-furniture-industry-to-a-promising-future-cid-3371.html" },
      { label: "Sugermint feature (5 February 2026)", href: "https://sugermint.com/ravinder-goel/" },
      LI,
    ],
    related: [
      { label: "The Little Nap story and group", href: "/little-nap" },
      { label: "Showrooms", href: "/showrooms" },
      { label: "Planning a home theatre with recliners", href: "/journal/home-theatre-recliners-how-to-plan" },
    ],
  },
  {
    slug: "la-z-boy-in-india",
    title: "How La-Z-Boy came to India through Little Nap",
    description:
      "La-Z-Boy, the American brand that invented the recliner, made Little Nap its exclusive partner in India in April 2020. What the partnership is and how it started.",
    date: "2026-11-28",
    minutes: 3,
    topic: "Partnerships",
    body: [
      {
        p: [
          "La-Z-Boy began in 1927 in Monroe, Michigan, and is the American brand most people associate with the recliner. In April 2020, during the national lockdown, Little Nap signed its first contract with La-Z-Boy and became its exclusive partner in India.",
          "In an interview he shared on LinkedIn, Ravinder Goel describes it as part of how Little Nap grew from a ₹5 lakh start: from cinema chains to an exclusive partnership with the company that invented the recliner.",
        ],
      },
      {
        h: "Why it mattered",
        p: [
          "La-Z-Boy has said it chose Little Nap for its business ethics, core values, team and ten years of growth. For Little Nap the partnership put a global name beside its own and opened the way to co-creating with global furniture companies, a phrase Ravinder uses on his profile.",
        ],
      },
      {
        h: "More",
        p: [
          "The full timeline, from Michigan to Thailand and then to Delhi, is on the La-Z-Boy page of this site.",
        ],
      },
    ],
    sources: [
      { label: "FounderGyaan interview, shared by Ravinder Goel", href: "https://www.linkedin.com/in/ravindergoel/" },
      { label: "Little Nap: La-Z-Boy at Little Nap", href: "https://www.littlenap.in/about-lazyboy" },
    ],
    related: [
      { label: "La-Z-Boy in India: the full story", href: "/la-z-boy" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "The Little Nap story", href: "/little-nap" },
    ],
  },
  {
    slug: "afmt-north-india-chapter",
    title: "AFMT North India Chapter: what the association does and Ravinder Goel's role",
    description:
      "AFMT is India's largest furniture association. Ravinder Goel has been Vice President of its North India Chapter since 2023 and began a third consecutive term in 2026.",
    date: "2026-11-29",
    minutes: 3,
    topic: "Industry",
    body: [
      {
        p: [
          "AFMT, the Association of Furniture Manufacturers & Traders (INDIA), was founded in 2008. Ravinder Goel describes it as India's largest furniture association. It is a non-profit with a nationwide presence and 350+ members, and it speaks to government and government agencies on behalf of furniture manufacturers and traders, runs seminars and knowledge sessions, and connects with furniture associations abroad.",
        ],
      },
      {
        h: "His role",
        p: [
          "The North India Chapter was launched in March 2023, and Ravinder was elected its Vice President. Members have re-elected him, and in 2026 he began a third consecutive term, running to 2028.",
          "He also chaired and presented the 3rd Annual General Meeting of the chapter in 2026. In a LinkedIn post about it he wrote that after more than 15 years in the furniture industry his firm belief is that the greatest strength lies in collaboration: when members share knowledge and support one another, the whole industry rises.",
        ],
      },
      {
        h: "What he says he is working towards",
        p: [
          "He describes the goal as a stronger, more innovative, globally competitive and proudly Made in India furniture industry.",
        ],
      },
    ],
    sources: [
      { label: "Ravinder Goel on LinkedIn: AFMT North India Chapter 3rd AGM", href: "https://www.linkedin.com/in/ravindergoel/" },
    ],
    related: [
      { label: "About AFMT on the Journey page", href: "/journey" },
      { label: "Awards and press", href: "/recognition" },
      { label: "The Little Nap story", href: "/little-nap" },
    ],
  },
  {
    slug: "building-a-470-person-team",
    title: "Building a 470-person team: the quarterly strategy meeting at Little Nap",
    description:
      "Every quarter Little Nap holds a full-day strategy meeting where each department head presents. Ravinder Goel explains why he speaks for 25 minutes and then listens.",
    date: "2026-11-30",
    minutes: 4,
    topic: "Leadership",
    body: [
      {
        p: [
          "On Thursday, 8 October 2026, Little Nap held its full-day Q2 Review and Q3 Strategy Meeting. Ravinder Goel spoke for 25 minutes. Then, in his words, he sat down and listened.",
          "Every department head took the stage after him: Sales, Production, Finance, Marketing, Innovation, HR, Tech and AI, and Service.",
        ],
      },
      {
        h: "Why it is done this way",
        p: [
          "He says the company does this every quarter because strategy should not be shaped by leadership alone. It should be built by the people who bring it to life. His summary: when leaders give the plan, people listen; when teams shape the plan, they own it.",
        ],
      },
      {
        h: "People who stay and grow",
        p: [
          "At the end of the previous quarter's meeting he noted team members who had been part of the journey for six to thirteen years. What inspired him most, he wrote, was not their tenure but their transformation: people who became leaders, took ownership and mentored others. In his view businesses may be built on products and strategies, but they are sustained by trust, commitment and people who believe in a common vision.",
          "The company marked 15 years with a team day at Rangmanch Farms, with team activities, shared stories and thanks to long-standing colleagues.",
        ],
      },
      {
        h: "The numbers behind the team",
        p: [
          "In 2011 the company had three people and a 600 sq. ft. room. Today the Little Nap Group has more than 470 people, two factories and 18 showrooms.",
        ],
      },
    ],
    sources: [
      { label: "Ravinder Goel on LinkedIn: Q2 Review and Q3 Strategy Meeting (October 2026)", href: "https://www.linkedin.com/in/ravindergoel/" },
      { label: "Ravinder Goel on LinkedIn: The greatest achievement of any organization is who it builds", href: "https://www.linkedin.com/in/ravindergoel/" },
    ],
    related: [
      { label: "Values and beliefs", href: "/values" },
      { label: "The Little Nap story", href: "/little-nap" },
      { label: "Fifteen years of Little Nap", href: "/journal/fifteen-years-of-little-nap" },
    ],
  },
  {
    slug: "leading-through-uncertainty",
    title: "Leading a factory through uncertain times: a manufacturer's reflection",
    description:
      "Ravinder Goel on rising costs, shifting supply chains and what a manufacturer can control: costs, discipline, systems and people.",
    date: "2026-12-01",
    minutes: 3,
    topic: "Leadership",
    body: [
      {
        p: [
          "In 2026 Ravinder Goel wrote a LinkedIn post that began with a question he said kept coming back: how long is this going to continue? He was describing the global situation as manufacturers experienced it: costs that change without warning, supply chains that shift overnight, and short-term planning that starts to feel unpredictable.",
        ],
      },
      {
        h: "What he says a manufacturer can control",
        p: [
          "His answer was practical. We may not control the environment outside, he wrote, but we can control how we respond. He listed four things: being more mindful of costs, planning with more discipline and foresight, strengthening what can be built within the company's own systems, and supporting teams so they stay focused and confident.",
        ],
      },
      {
        h: "Everyone contributes",
        p: [
          "He added that every individual contribution matters, on the shop floor, in operations, in sales and in service, because businesses are sustained by people who choose to stay steady, responsible and committed, especially when the future is unclear.",
        ],
      },
    ],
    sources: [{ label: "Ravinder Goel on LinkedIn: How long is this going to continue? (2026)", href: "https://www.linkedin.com/in/ravindergoel/" }],
    related: [
      { label: "Vision", href: "/vision" },
      { label: "His journey", href: "/journey" },
      { label: "Building a 470-person team", href: "/journal/building-a-470-person-team" },
    ],
  },
  {
    slug: "fifteen-years-of-little-nap",
    title: "Fifteen years of Little Nap: Ravinder Goel's note of thanks",
    description:
      "On 15 July 2026 Little Nap Recliners completed 15 years. Ravinder Goel marked the day with thanks to his team, customers, dealers, suppliers, family and mentors.",
    date: "2026-12-02",
    minutes: 2,
    topic: "Milestones",
    body: [
      {
        p: [
          "Little Nap Recliners completed 15 years on 15 July 2026. Ravinder Goel called it a very emotional and proud day and wrote that the journey was one he could never have completed alone.",
        ],
      },
      {
        h: "Who he thanked",
        p: [
          "He thanked, in turn, the Little Nap family past and present; customers who let Little Nap into their homes, cinemas, hospitals and workplaces; dealers, distributors, suppliers and business associates; and his family, mentors and well-wishers.",
        ],
      },
      {
        h: "What the 15 years taught him",
        p: [
          "His summary: great journeys are built together. He looked forward to more years of innovation, growth and creating comfort together.",
        ],
      },
    ],
    sources: [{ label: "Ravinder Goel on LinkedIn: 15 Years of Little Nap. A Journey of Gratitude (15 July 2026)", href: "https://www.linkedin.com/in/ravindergoel/" }],
    related: [
      { label: "His journey", href: "/journey" },
      { label: "The Little Nap story", href: "/little-nap" },
      { label: "Little Nap recliners", href: "/recliners" },
    ],
  },
  {
    slug: "little-nap-franchise",
    title: "The Little Nap franchise: showroom size and investment, as shared in 2026",
    description:
      "In 2026 Ravinder Goel shared the basics of the Little Nap franchise model: a 1,500 to 2,500 sq. ft. showroom and an investment of ₹35 to ₹55 lakh.",
    date: "2026-12-03",
    minutes: 2,
    topic: "Franchise",
    body: [
      {
        p: [
          "In a 2026 LinkedIn post, Ravinder Goel asked why some brands expand faster across India than others. His answer: when the brand is built on trust, aspiration and products people genuinely connect with.",
        ],
      },
      {
        h: "What he shared about the model",
        p: [
          "He wrote that franchise partners enter a business backed by strong brand recall, premium lifestyle positioning, growing market demand and scalable opportunities. The showroom requirement he gave was 1,500 to 2,500 sq. ft., with an investment of ₹35 to ₹55 lakh.",
          "He named a growing presence in Delhi, Mumbai, Bangalore, Hyderabad, Pune, Chennai, Ahmedabad and Jaipur, and said the aim is to build the country's leading recliner network.",
        ],
      },
      {
        h: "Check the current terms",
        p: [
          "These figures are from a post in 2026. For current terms and to apply, use the franchise page on Little Nap's own website.",
        ],
      },
    ],
    sources: [
      { label: "Ravinder Goel on LinkedIn: Why do some brands expand across India faster than others? (2026)", href: "https://www.linkedin.com/in/ravindergoel/" },
      { label: "Little Nap: franchise enquiries", href: "https://www.littlenap.in/franchise" },
    ],
    related: [
      { label: "Showrooms", href: "/showrooms" },
      { label: "The Little Nap story", href: "/little-nap" },
      { label: "How a Little Nap recliner is made", href: "/journal/how-a-little-nap-recliner-is-made" },
    ],
  },
  {
    slug: "manual-vs-motorised-recliners",
    title: "Manual vs motorised recliners: which one should you buy?",
    description:
      "Manual vs motorised (motorized) recliners compared: how they work, weight, power needs, running cost, warranty and who each one suits, with figures from Little Nap.",
    date: "2026-12-04",
    updated: "2026-12-12",
    minutes: 4,
    topic: "Guides",
    body: [
      {  p: ["A manual recliner is moved by hand. A motorised recliner has an electric motor and moves at the press of a button. Both can be as comfortable. The difference is the effort to operate them, the cost, and what you need around the chair."] },
      { h: "Positions and weight", p: ["According to Little Nap's FAQ, a manual recliner has 3 positions, while a motorised recliner can stop at any position. A motorised recliner is heavier at about 75 kg, against about 65 kg for a manual one."] },
      { h: "Power", p: ["A motorised recliner needs a 5-amp socket close by, and it stops working when there is no power. Little Nap uses an Okin motor rated at 58 W and 29 V. Options include a headrest motor, dual motor and triple motor, and the dual motor control is priced separately."] },
      { h: "Warranty and life", p: ["On living room and home theatre recliners, Little Nap gives 3 years on the mechanism, 2 years on the motor and 1 year on accessories. Recliners in the Smart Comfort range carry 1 year on the mechanism, the motor and accessories. Damage from power spikes is not covered. The company says motorised units last 10 to 15 years. The mechanism is rated for 160 kg, and motorised units for up to 165 kg."] },
      { h: "Who each one suits", p: ["Manual recliners suit a tighter budget and users with no trouble moving. Motorised recliners suit elderly users and anyone who wants easy, one-touch control, and they allow extras such as a massage function. Motorised recliners generally cost more. For a compact room, a manual model needs less electrical planning."] },
      { h: "Getting up and sitting down", p: ["A manual recliner closes when you push the footrest down with your legs or pull the lever again. That is easy for most adults, but it can be hard for someone with weak knees or after an operation. A motorised recliner brings you back upright at the press of a button, which is why it is often the choice for elderly parents."] },
      { h: "Space and where it can go", p: ["Both types need room behind them to recline. Little Nap's figures are about 6 inches for a standard recliner, 5 inches for a slider, 9 inches for a motorised lounger and 15 inches for a press-back lounger. A motorised recliner also needs a socket within reach of its cable, so decide where the chair will sit before you choose."] },
      { h: "Running cost", p: ["A manual recliner costs nothing to run. The motor in a Little Nap motorised recliner is rated at 58 W and draws power only while the chair is moving, so its running cost is small. The real difference is the price you pay at the start, and the chance of a service visit for the motor in later years."] },
      { h: "During a power cut", p: ["A motorised recliner stays where it is when the power goes. If cuts are common where you live, keep the chair upright when nobody is using it, and ask the showroom what options there are for your model. A manual recliner is not affected."] },
      { h: "Swivel, rocking and gliding", p: ["Some recliners also swivel or glide. On Little Nap's swivel models the swivel can be stopped, and a swivel glider can be locked at 180 degrees. Rocking cannot be stopped, and a swivel glider does not rock once it is fully reclined."] },
      { h: "A note on certification", p: ["In 2026 Little Nap Recliners achieved BIS certification under IS 302 (Part 1):2024 for motorised recliners."] },
      { h: "Before you decide", p: ["Both types are for indoor use only. Specifications vary by model, so check the model you like with a Little Nap showroom."] },
    ],
    faq: [
      { q: "Is a motorised recliner better than a manual one?", a: "Not for everyone. A motorised recliner is easier to use and can stop at any angle, but it costs more, weighs more and needs a socket. A manual recliner suits anyone who moves easily and wants a simpler chair." },
      { q: "Is a motorized recliner the same as a power recliner?", a: "Yes. Motorised, motorized, electric and power recliner all mean a recliner that moves with a motor at the press of a button." },
      { q: "Do motorised recliners use a lot of electricity?", a: "No. The motor runs only while the chair is moving. Little Nap's motors are rated at 58 W." },
      { q: "Which lasts longer, a manual or a motorised recliner?", a: "A manual recliner has fewer parts that can fail, so it usually needs less servicing. Little Nap says its motorised recliners last 10 to 15 years with normal care." },
      { q: "How many positions does a manual recliner have?", a: "A Little Nap manual recliner has 3 positions. A motorised recliner can stop at any point between upright and fully reclined." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "Manual Recliners Vs. Motorised Recliners, Little Nap", href: "https://www.littlenap.in/blog/manual-recliners-vs-motorised-recliners" },
      { label: "Little Nap Recliners achieves BIS certification, ArticleBiz", href: "https://articlebiz.com/article/1052835058-little-nap-recliners-achieves-bis-certification-under-is-302-part-12024-for-motorized-recliners" },
    ],
    related: [
      { label: "What is motion furniture?", href: "/journal/what-is-motion-furniture" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "Showrooms", href: "/showrooms" },
      { label: "Choosing a recliner for elderly parents", href: "/journal/recliners-for-elderly-parents" },
      { label: "What decides the price of a recliner", href: "/journal/what-decides-the-price-of-a-recliner" },
    ],
  },
  {
    slug: "how-to-choose-a-recliner",
    title: "How to choose a recliner: size, fit, frame and fabric",
    description:
      "A buying guide for recliner chairs in India: how to measure the room, check the fit, look under the seat, and choose a fabric, with sizes Little Nap offers.",
    date: "2026-12-05",
    updated: "2026-12-12",
    minutes: 5,
    topic: "Guides",
    body: [
      {  p: ["A recliner is a chair you will sit in for years, so the choice is worth a little care. These are the checks Little Nap suggests, in the order they usually matter."] },
      { h: "Measure the room, and the wall behind it", p: ["Measure the space for the chair upright and fully reclined. A standard recliner needs about 6 inches behind it, a motorised lounger about 9 inches, and a slider about 5 inches. In a small apartment, leave 10 to 15 cm behind the chair and put it beside a window or in a corner, not the middle of the room. A chair needs a door at least 24 inches wide to come in."] },
      { h: "Check that it fits you", p: ["Sit in it. Your feet should reach the floor and your head should rest on the headrest. The gap between the leg rest and the seat should be 5 inches or less, and the footrest should support your heels. Lumbar support should be firm without being hard. A poor fit is a common cause of back pain."] },
      { h: "Look under the seat", p: ["A four-sided frame lasts longer than a two- or three-sided one, which can warp when people push on the arms to stand up. Look for a mesh layer between springs and cushions, and a hardwood base instead of plastic. Little Nap's frames are hardwood, with no-sag springs."] },
      { h: "Choose the fabric", p: ["Leatherette is easy to clean but can feel warm. Fabric is more comfortable but needs more care. Full leather costs extra. Little Nap offers fabric, leatherette, full leather and touch leather, in more than 150 colours. In a small room, light neutrals make it feel more open."] },
      { h: "Sizes you can ask for", p: ["Little Nap offers seat widths of 22, 23 or 24 inches and arm heights from 4 to 7 inches. A cup holder needs an arm at least 5.5 inches high, and a chiller glass holder at least 6 inches. Changing the arm size carries no extra charge. You can also choose how hard or soft the seat is, and add USB ports."] },
      { h: "Think about who will use it most", p: ["A tall person needs a longer seat and a higher headrest. A shorter person needs a seat they can sit back in with their feet still on the floor. For an elderly parent, a seat that is not too low and firm arms that reach the front of the seat make standing up easier. If two people of very different heights will share the chair, let both sit in it before you buy."] },
      { h: "Manual or motorised", p: ["A manual recliner moves with a lever or when you push back. A motorised one moves at the press of a button and can stop at any angle, but needs a socket nearby and costs more. Our comparison of manual and motorised recliners covers the details."] },
      { h: "Single seater, two seater or three seater", p: ["A single seater fits a corner, a bedroom or a reading spot. A two- or three-seater recliner sofa takes the place of a normal sofa in the living room, and an L-shape suits a large room or a big family. Each reclining seat needs its own space behind it, so measure the whole wall, not just the sofa."] },
      { h: "Check the details before you pay", p: ["Ask which parts the warranty covers, for how long, and whether service is done at home. Ask how long the model takes to make: at Little Nap most models take at least 15 days, and some take 45. A recliner usually comes in two parts, the backrest and the seat, which helps it through narrow doors."] },
      { h: "Try before you buy", p: ["Sit in the chair for a few minutes, recline it fully and bring it back upright. Listen to the motor if it has one, and feel whether the leg rest supports your heels. If you cannot visit a showroom, Little Nap can show recliners on a video call."] },
      { h: "Pick the type for the room", p: ["Living room recliners, home theatre recliners, loungers and recliner sofas are built differently, so choose for where it will sit."] },
    ],
    faq: [
      { q: "What size recliner do I need?", a: "Measure the space with the chair fully reclined, not just upright. On Little Nap's figures a recliner is about 39 inches deep upright and about 69 inches long fully reclined, and it needs about 6 inches behind it." },
      { q: "Is leather or fabric better for a recliner?", a: "Leatherette is the easiest to clean but can feel warm. Fabric is softer and breathes better in hot weather but needs more care. Full leather costs the most." },
      { q: "How long does a made-to-order recliner take?", a: "At Little Nap, most models take at least 15 days to make. Grande and Versatil take at least 21 days, and Adorne, Verve, Aderia, Niveo and Fusion take at least 45." },
      { q: "Will a recliner fit through my door?", a: "Most recliners arrive in two parts, the backrest and the seat, and are put together in your home. Little Nap asks for a door at least 24 inches wide." },
      { q: "Can I choose how soft the seat is?", a: "Yes. Little Nap lets you choose how hard or soft the seat is, along with seat width, arm height and the fabric." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "A Buying Guide For Comfortable Recliners, Little Nap", href: "https://www.littlenap.in/blog/a-buying-guide-for-comfortable-recliners" },
      { label: "Best Single-Seater Recliners for Small Indian Apartments, Little Nap", href: "https://www.littlenap.in/blog/best-single-seater-recliners-for-small-indian-apartments" },
    ],
    related: [
      { label: "Recliner size and dimensions", href: "/journal/recliner-size-and-dimensions" },
      { label: "Leather, leatherette or fabric", href: "/journal/leather-leatherette-or-fabric-recliner" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "Showrooms", href: "/showrooms" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "Recliners for back pain", href: "/journal/recliners-for-back-pain" },
      { label: "Single seater or 3-seater", href: "/journal/single-seater-vs-three-seater-recliner" },
    ],
  },
  {
    slug: "how-a-little-nap-recliner-is-made",
    title: "How a Little Nap recliner is made: frame, foam, motor and leather",
    description:
      "What goes into a Little Nap recliner: teak and hardwood frame, no-sag springs, foam, Okin motor, leather, a 67-point inspection and the factories in Manesar and Dewas.",
    date: "2026-12-06",
    updated: "2026-12-12",
    minutes: 4,
    topic: "Guides",
    body: [
      {  p: ["Little Nap recliners are hand-crafted in the company's two factories, in IMT Manesar in Haryana and Dewas in Madhya Pradesh. Together they can build about 5,000 recliners a month. The company describes its method as German engineering, Indian craftsmanship and global design."] },
      { h: "The frame", p: ["According to Little Nap, the frame is teak wood with no-sag springs, and it uses kiln-dried hardwood. The plywood is 18 mm and 12 mm, and Kitply is used for resistance to moisture and borers."] },
      { h: "The mechanism and the motor", p: ["The mechanisms are lead-free mild steel. Motorised recliners use an electric Okin motor rated at 58 W and 29 V."] },
      { h: "Foam, thread and cover", p: ["The foam density is 28 throughout. Stitching uses Gutermann thread. The leather is bovine leather from Gruppo Mastrotto, and one recliner uses about 150 sq ft of leather or about 7 metres of fabric or leatherette."] },
      { h: "Choices made for each order", p: ["Because each recliner is made to order, the buyer chooses much of it. Seat widths are 22, 23 or 24 inches, and arm heights run from 4 to 7 inches. The seat can be made harder or softer. Covers come in fabric, leatherette, full leather and touch leather, in more than 150 colours."] },
      { h: "Functions and extras", p: ["A Little Nap recliner can be manual, motorised, push-back or a swivel glider, and motorised models come with a single motor, a headrest motor, two motors or three. Extras include multifunction cup holders and USB ports. A cup holder needs an arm at least 5.5 inches high, and a chiller glass holder at least 6 inches."] },
      { h: "Living room and home theatre builds", p: ["The two are built differently. On a living room recliner the arms sit in the air and move as the chair reclines, so there is no glass holder. On a home theatre recliner the arms sit on the floor, which gives a more commercial look and room for more accessories, but a swivel glider is not available."] },
      { h: "Inspection and lead time", p: ["Every seat goes through a 67-point quality inspection, from material selection to final assembly. Most models take at least 15 days to make. Grande and Versatil take 21 days, and Adorne, Verve, Aderia, Niveo and Fusion take 45 days."] },
      { h: "How it reaches you", p: ["A recliner ships in two parts, the backrest and the seat. On site, the backrest bracket fits into the seat's KD fitting, and a locking sound tells you it is in place. Little Nap says on-site service is provided within 7 working days."] },
      { h: "From one chair to cinemas", p: ["The same factories make the recliners in more than 1,300 cinema screens, and the recliners sold through Little Nap's 18 showrooms across India."] },
    ],
    faq: [
      { q: "Where are Little Nap recliners made?", a: "In Little Nap's own factories in IMT Manesar, Haryana, and Dewas, Madhya Pradesh. Together they can make about 5,000 recliners a month." },
      { q: "What wood is used in the frame?", a: "Little Nap says the frame is teak wood with no-sag springs and kiln-dried hardwood. The plywood is 18 mm and 12 mm Kitply, chosen for resistance to moisture and borers." },
      { q: "How long does it take to make a recliner?", a: "Most models take at least 15 days. Grande and Versatil take at least 21 days, and Adorne, Verve, Aderia, Niveo and Fusion take at least 45." },
      { q: "How much leather goes into one recliner?", a: "About 150 sq ft of leather, or about 7 metres of fabric or leatherette." },
      { q: "What motor does a Little Nap recliner use?", a: "An electric Okin motor rated at 58 W and 29 V." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "What to Look for in a High-Quality Leather Recliner Couch, Little Nap", href: "https://www.littlenap.in/blog/what-to-look-for-in-a-high-quality-leather-recliner-couch" },
      { label: "Little Nap Recliners", href: "https://www.littlenap.in" },
    ],
    related: [
      { label: "Made-to-order recliners", href: "/journal/made-to-order-recliners" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "The Little Nap story", href: "/little-nap" },
      { label: "Cinema recliners", href: "/journal/recliners-in-1300-cinema-screens" },
    ],
  },
  {
    slug: "home-theatre-recliners-how-to-plan",
    title: "Home theatre recliners: how to plan your room",
    description:
      "Planning a home theatre with recliners: arms, cup holders, power, space behind each seat and what Little Nap's cinema work has taught it about layout.",
    date: "2026-12-07",
    updated: "2026-12-12",
    minutes: 4,
    topic: "Guides",
    body: [
      {  p: ["A home theatre recliner looks like cinema seating but is made for a private room. Little Nap makes recliners for both, and its multiplex work gives it a clear view of what makes a seating layout work."] },
      { h: "What is different about a home theatre recliner", p: ["On a home theatre recliner the arms sit on the floor, not in the air as on a living room model, which gives it a commercial look. Accessories can be added freely, and many models include built-in cup holders. A swivel glider is not available on these models. Little Nap offers them in various sizes for different room dimensions, with power reclining and adjustable headrests."] },
      { h: "Power and space", p: ["Each motorised recliner needs a 5-amp socket, so plan the sockets before the seats go in. Leave about 6 inches behind a standard recliner and more for a lounger. Little Nap's FAQ gives 39 inches as the depth upright and 69 inches as the length fully reclined, so check the room for the reclined size. The door has to be at least 24 inches wide."] },
      { h: "What cinemas do", p: ["For multiplexes, Little Nap offers 3D layout help, detailed drawings and consultation before installation. Its cinema seats include swivel tables that turn 90 degrees to stay clear of the next seat, and motorised seats for tight spaces. Its recliners are in more than 1,300 cinema screens, with clients including PVR INOX, Cinepolis, Miraj Cinemas and NY Cinemas."] },
      { h: "Seats and rows", p: ["Start with the width of the room. Each recliner needs its own width plus its arms, and seats in a row share arms only on some models, so ask for the total width of the row you want. Leave a walkway at one end of each row. For a second row, home theatre planners usually raise the back row on a platform so that people can see over the heads in front."] },
      { h: "Distance from the screen", p: ["Measure from the screen to where your eyes will be with the seat reclined, not upright, because a reclined seat sits further back. A common rule for a 4K screen is to sit between 1 and 1.5 times the screen's diagonal away."] },
      { h: "Cup holders, tables and charging", p: ["A cup holder needs an arm at least 5.5 inches high, and a chiller glass holder at least 6 inches. USB ports can be added. Little Nap's swivel tables turn 90 or 180 degrees; a 360-degree table does not fit the Millux, Versatil HT, Serene or Signature models."] },
      { h: "Light and sound", p: ["Keep speakers clear of the backrest when it is fully reclined, and leave room behind the back row for the recline. Darker covers reflect less light from the screen."] },
      { h: "Warranty", p: ["On living room and home theatre recliners, Little Nap gives 3 years on the mechanism, 2 years on the motor and 1 year on accessories. Recliners in the Smart Comfort range carry 1 year on the mechanism, the motor and accessories."] },
    ],
    faq: [
      { q: "How much space does a home theatre recliner need?", a: "On Little Nap's figures, about 39 inches of depth upright and about 69 inches fully reclined, plus about 6 inches behind a standard recliner and more behind a lounger." },
      { q: "Do I need a separate socket for each recliner?", a: "Yes. Each motorised recliner needs its own 5-amp socket, so plan the sockets before the seats go in." },
      { q: "Can home theatre recliners have cup holders?", a: "Yes. Many models include them. The arm must be at least 5.5 inches high for a cup holder and 6 inches for a chiller glass holder." },
      { q: "What is the difference between a home theatre and a living room recliner?", a: "On a home theatre recliner the arms sit on the floor and take more accessories. On a living room recliner the arms are in the air and move with the chair, and a swivel glider is available." },
    ],
    sources: [
      { label: "Little Nap: home theatre recliners", href: "https://www.littlenap.in/home-theater-recliners" },
      { label: "Little Nap: multiplex recliners", href: "https://www.littlenap.in/multiplex-recliners" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "Lounger or recliner", href: "/journal/lounger-vs-recliner" },
      { label: "Cinema recliners for multiplexes", href: "/journal/cinema-recliners-for-multiplexes" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "Recliners in 1,300 cinema screens", href: "/journal/recliners-in-1300-cinema-screens" },
      { label: "Showrooms", href: "/showrooms" },
    ],
  },
  {
    slug: "how-long-do-recliners-last-and-how-to-care-for-them",
    title: "How long do recliners last, and how to care for one",
    description:
      "A recliner should last 10 to 15 years with care. Cleaning, sunlight, hardware checks and servicing for manual and motorised recliners, with Little Nap's warranty terms.",
    date: "2026-12-08",
    updated: "2026-12-12",
    minutes: 4,
    topic: "Guides",
    body: [
      {  p: ["Little Nap says a well-made recliner lasts about 10 to 15 years, and sometimes longer. How long yours lasts depends on the materials, the type of mechanism and how often it is used."] },
      { h: "What decides the life of a recliner", p: ["Hardwood, good foam and a strong fabric last longer than cheaper parts. A chair used every day wears sooner than one used now and then. Motorised recliners may need servicing from time to time, while manual ones generally need less."] },
      { h: "Looking after it", p: ["Vacuum or wipe the chair every week. Keep it out of long direct sunlight, which can fade or crack fabric and leather. Do not stand or jump on it, and teach children to use the footrest gently. Every few months, check the mechanism for loose screws and bolts. Little Nap recommends a professional service once a year, especially for motorised models."] },
      { h: "How long do recliner motors last?", p: ["Little Nap says its motorised recliners last 10 to 15 years. The motor is usually the part that needs attention first. On Little Nap recliners the motor carries a 2-year warranty, which does not cover damage from power spikes, so a surge protector or stabiliser is worth having where the supply is unsteady."] },
      { h: "How long do manual recliners last?", p: ["A manual recliner has no motor or wiring, so there is less to wear out. With a sound frame and regular care it can last as long as a motorised one. The parts that wear are usually the springs, the lever and the cushions."] },
      { h: "Signs a recliner needs a service", p: ["Book a service if the chair squeaks or creaks, the footrest does not close fully, the chair leans to one side, the motor hums but the chair does not move, or the lever becomes stiff. Flattened cushions can often be refilled or replaced without changing the chair."] },
      { h: "Repair or replace", p: ["If the frame is sound, a new mechanism, motor or cover usually costs less than a new chair. If the frame is cracked or the chair wobbles at the joints, replacing it is often the better choice."] },
      { h: "Fabric or leatherette", p: ["Leatherette is easy to clean but can feel warm. Fabric is more comfortable but costs more to maintain. Napper leatherette is fire resistant and looks closer to real leather than standard leatherette."] },
      { h: "Massage chairs", p: ["Clean a massage chair with a soft cloth, avoid spills and keep it away from direct sunlight."] },
      { h: "Warranty and service", p: ["On living room and home theatre recliners, Little Nap gives 3 years on the mechanism, 2 years on the motor and 1 year on accessories. Recliners in the Smart Comfort range carry 1 year on the mechanism, the motor and accessories. On-site service is provided within 7 working days. Damage from power spikes is not covered. Recliners are for indoor use only."] },
    ],
    faq: [
      { q: "How long should a recliner last?", a: "Little Nap says a well-made recliner lasts about 10 to 15 years, and sometimes longer. Materials, the type of mechanism and how often it is used make the difference." },
      { q: "How long do power recliner motors last?", a: "Little Nap says its motorised recliners last 10 to 15 years with normal care. A yearly service and protection from power spikes help the motor last." },
      { q: "How long do manual recliners last?", a: "As long as a motorised recliner or longer, because there is no motor to wear out. The springs, lever and cushions are the parts to watch." },
      { q: "Does daily use wear a recliner out faster?", a: "Yes. A chair used every day wears sooner than one used now and then. A yearly service and checking the screws every few months help it last." },
    ],
    sources: [
      { label: "Do Recliners Last Long?, Little Nap", href: "https://www.littlenap.in/blog/do-recliners-last-long-what-to-expect-and-how-to-extend-lifespan" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "Looking after a recliner in Indian weather", href: "/journal/recliner-care-in-indian-weather" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "Showrooms", href: "/showrooms" },
      { label: "What decides the price of a recliner", href: "/journal/what-decides-the-price-of-a-recliner" },
    ],
  },
  {
    slug: "recliners-for-back-pain",
    title: "Recliners for back pain: what to look for",
    description:
      "What makes a recliner kinder to your back: lumbar support, seat depth, firmness, footrest and recline angle, and how to sit in it, with sizes Little Nap offers.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["A good recliner can make long hours of sitting easier on the back. A poorly fitted one can make things worse. This guide covers what to check, and how to use the chair once it is home. It is not medical advice: if you have ongoing or severe back pain, speak to a doctor or physiotherapist before you buy."] },
      { h: "Lumbar support", p: ["Your lower back should rest against the chair with no gap. The support should be firm without being hard. Too soft, and you sink and slouch; too hard, and it pushes you forward. Sit for a few minutes, not seconds, before you decide."] },
      { h: "Seat depth and height", p: ["When you sit right back, there should be a small gap between the front of the seat and the back of your knees, and your feet should reach the floor. A seat that is too deep makes you slide forward or sit on the edge, which takes the back off the backrest. A seat that is too low makes standing up harder. Little Nap offers seat widths of 22, 23 and 24 inches, so ask to try more than one."] },
      { h: "Firmness", p: ["Many people with a sore back prefer a medium-firm seat, which holds the hips level. Little Nap lets you choose how hard or soft the seat is when you order. Foam density matters too: Little Nap uses a density of 28 throughout."] },
      { h: "The footrest", p: ["The leg rest should support your heels and calves, with a gap of 5 inches or less between it and the seat. Raising the legs takes some weight off the lower back, which many people find comfortable after a long day."] },
      { h: "Recline that stops where you want", p: ["A motorised recliner can stop at any angle, so you can find the position that suits your back on that day. A manual recliner has fixed positions, usually 3. For someone who finds it hard to push the footrest down to get up, a motorised chair with a one-touch return to upright is easier."] },
      { h: "How to sit in it", p: ["Sit right back against the backrest. If you read or use a laptop, bring the work to eye level instead of bending your neck down. Sit upright for tasks and recline for rest. Get up and move about once an hour: no chair is a substitute for moving."] },
      { h: "Try it before you buy", p: ["Back comfort is personal, so sit in the chair, recline it fully and bring it back upright. If you cannot reach a showroom, Little Nap can show recliners on a video call, but a visit is better for this purpose."] },
    ],
    faq: [
      { q: "Is a recliner good for back pain?", a: "A well-fitted recliner with firm lumbar support can make sitting more comfortable. It does not treat back pain, so ask a doctor or physiotherapist about ongoing pain." },
      { q: "Should a recliner for back pain be soft or firm?", a: "Medium-firm suits most people, because it keeps the hips level and the lower back supported. Very soft seats let you sink and slouch." },
      { q: "Is a motorised recliner better for back pain?", a: "It can be, because it stops at any angle and returns you upright without effort. A manual recliner works well too if it fits you." },
      { q: "Can I sleep in a recliner?", a: "Many people nap in one. For regular overnight sleep, ask your doctor, especially if you have a back or health condition." },
    ],
    sources: [
      { label: "A Buying Guide For Comfortable Recliners, Little Nap", href: "https://www.littlenap.in/blog/a-buying-guide-for-comfortable-recliners" },
      { label: "La-Z-Boy Recliners for Work-from-Home Professionals, Little Nap", href: "https://www.littlenap.in/blog/la-z-boy-recliners-for-work-from-home-professionals" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "Showrooms", href: "/showrooms" },
    ],
  },
  {
    slug: "what-decides-the-price-of-a-recliner",
    title: "Recliner price in India: what decides what you pay",
    description:
      "Why one recliner costs more than another: manual or motorised, number of seats, fabric or leather, frame, motors and extras, and how to compare prices fairly.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Two recliners can look alike and cost very different amounts. The price comes from a handful of choices: how the chair moves, how many seats it has, what it is covered in and what is inside it. Knowing these helps you compare prices fairly, and decide where it is worth spending more."] },
      { h: "Manual or motorised", p: ["A motorised recliner costs more than a manual one, because of the motor, the wiring and the remote. More motors cost more again: Little Nap offers a single motor, a headrest motor, two motors and three motors, and prices the dual motor control separately."] },
      { h: "How many seats", p: ["A single seater costs least. Two- and three-seater recliner sofas cost more, and the price rises with the number of seats that recline, since each reclining seat has its own mechanism. An L-shaped recliner sofa usually costs the most."] },
      { h: "Fabric, leatherette or leather", p: ["Fabric and leatherette cost less than full leather. Little Nap charges extra for leather, and one recliner uses about 150 sq ft of it, against about 7 metres of fabric or leatherette. Leatherette is easiest to clean; fabric is softer and breathes better; leather costs the most and lasts well with care."] },
      { h: "What is inside", p: ["The parts you cannot see make a large difference over the years: the frame, the springs, the foam and the mechanism. A hardwood frame, no-sag springs and a steel mechanism cost more than plywood alone and plastic parts, and they are what keep a chair in shape. The cheapest chair is rarely the best value."] },
      { h: "Extras", p: ["Cup holders, chiller glass holders, USB ports, swivel tables, swivel and glide, and storage in a lounger all add to the price. Choose the ones you will actually use."] },
      { h: "Comparing prices fairly", p: ["When you compare, check that you are comparing the same thing: the same number of seats, the same cover, the same number of motors and the same warranty. Little Nap says that lower prices online can reflect bulk buying, fewer colour choices and shorter warranties from resellers, so read the warranty before you compare. Festive offers come and go, so confirm any offer with the seller."] },
    ],
    faq: [
      { q: "Why are motorised recliners more expensive?", a: "They have a motor, wiring and a remote, and each extra motor adds cost. A manual recliner has none of these." },
      { q: "Does leather cost more than fabric on a recliner?", a: "Yes. Little Nap charges extra for full leather. Fabric and leatherette cost less." },
      { q: "Is the cheapest recliner good value?", a: "Not usually. The frame, springs, foam and mechanism decide how long a chair lasts, and these are where cheaper chairs save money." },
      { q: "Where can I see Little Nap's current prices?", a: "On littlenap.in, or by visiting or calling a Little Nap showroom." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "Is October the Best Time to Buy a Recliner Chair in India?, Little Nap", href: "https://www.littlenap.in/blog/is-october-the-best-time-to-buy-a-recliner-chair-in-india" },
      { label: "How to Choose the Best Recliner Sofa for Your Home, Little Nap", href: "https://www.littlenap.in/blog/how-to-choose-the-best-recliner-sofa-for-your-home" },
    ],
    related: [
      { label: "Recliner delivery and installation", href: "/journal/recliner-delivery-and-installation" },
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "How a Little Nap recliner is made", href: "/journal/how-a-little-nap-recliner-is-made" },
    ],
  },
  {
    slug: "single-seater-vs-three-seater-recliner",
    title: "Single seater or 3-seater recliner: which suits your home?",
    description:
      "Choosing between a single seater, two seater, three seater or L-shaped recliner sofa: room size, who sits where, space behind each seat, sockets and budget.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["The first decision is not the fabric or the colour, but how many seats you need. A single seater recliner and a three-seater recliner sofa do different jobs, and the right one depends on the room and the people in it."] },
      { h: "When a single seater makes sense", p: ["A single seater fits a corner, a bedroom, a reading spot or a small apartment. It is the usual choice as a personal chair, for example for a parent who wants their own seat. It is also the easiest to place, since it needs space behind and in front of one chair only. In a small room, place it beside a window or in a corner, not in the middle of the room."] },
      { h: "When a two or three seater makes sense", p: ["A two- or three-seater recliner sofa replaces a normal sofa in the living room. It suits a family that watches television together, and it keeps the room looking like a living room rather than a row of chairs. Think about which seats need to recline: in many homes only the two end seats do, which saves money and space."] },
      { h: "L-shapes and home theatres", p: ["An L-shaped recliner sofa suits a large living room and a big family. For a room used mainly for films, rows of home theatre recliners, with arms on the floor and room for cup holders, are the better fit. Our guide to planning a home theatre covers that in detail."] },
      { h: "Measure the whole wall", p: ["Each reclining seat needs its own space behind it: about 6 inches for a standard recliner on Little Nap's figures, and more for a lounger. Fully reclined, a seat is about 69 inches long, so measure the room for the open chair. A sofa that fits against the wall when upright can block a walkway once it reclines."] },
      { h: "Power for motorised seats", p: ["Each motorised seat needs a 5-amp socket. For a three-seater with two or three motorised seats, plan the sockets before the sofa arrives, ideally behind it, so that cables do not cross the floor."] },
      { h: "Getting it into the room", p: ["Recliners arrive in parts and are assembled in your home. Little Nap asks for a door at least 24 inches wide. For a large sofa, check the turns in the corridor and the stairs as well as the door."] },
    ],
    faq: [
      { q: "Is a single seater recliner good for a small room?", a: "Yes. It needs the least space and is the easiest to place. Put it in a corner or beside a window and leave about 6 inches behind it." },
      { q: "Do all seats on a 3-seater recliner sofa recline?", a: "Not always. You can often choose which seats recline. Many homes recline only the two end seats." },
      { q: "How much space does a 3-seater recliner sofa need?", a: "Measure the full width of the sofa, then allow about 69 inches of length for each seat fully reclined and about 6 inches behind it." },
      { q: "Can I mix manual and motorised seats on one sofa?", a: "Ask the showroom for the model you like, since options vary by model." },
    ],
    sources: [
      { label: "How to Choose the Best Recliner Sofa for Your Home, Little Nap", href: "https://www.littlenap.in/blog/how-to-choose-the-best-recliner-sofa-for-your-home" },
      { label: "Best Single-Seater Recliners for Small Indian Apartments, Little Nap", href: "https://www.littlenap.in/blog/best-single-seater-recliners-for-small-indian-apartments" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "Recliner sofa or normal sofa", href: "/journal/recliner-sofa-vs-normal-sofa" },
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
      { label: "Planning a home theatre with recliners", href: "/journal/home-theatre-recliners-how-to-plan" },
      { label: "Showrooms", href: "/showrooms" },
    ],
  },
  {
    slug: "recliners-for-elderly-parents",
    title: "Choosing a recliner for elderly parents",
    description:
      "What to look for in a recliner for an elderly parent: seat height, sturdy arms, simple controls, one-touch return to upright, easy-clean covers and space to move.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["For an older parent, a recliner is often the chair they use most of the day: for television, reading, a nap after lunch. The right one makes sitting down and getting up easier. The wrong one can make both harder. These are the points to check, ideally with your parent sitting in the chair."] },
      { h: "Seat height", p: ["The seat should suit your parent's leg length. When they sit right back, their feet should rest flat on the floor. A seat that is too low makes standing up hard on the knees; a seat that is too high leaves their feet hanging."] },
      { h: "Sturdy arms", p: ["Look for firm, padded arms that reach the front of the seat. Older people push on the arms to stand up, so the arms need to be solid. A four-sided frame resists this pressure better than a two- or three-sided one."] },
      { h: "Motorised, with a one-touch return", p: ["A motorised recliner suits most older users. It moves at the press of a button, stops at any angle, and brings the chair back upright without any push from the legs. Choose a simple remote with clear buttons, and let your parent try it before you buy."] },
      { h: "Raising the legs", p: ["Many older people find it comfortable to rest with their legs raised. If your parent has swelling in the feet or a health condition, ask their doctor how they should sit."] },
      { h: "Covers that are easy to keep clean", p: ["Leatherette wipes clean easily. Fabric breathes better in hot weather and is softer to sit on for long hours, but needs more care. Choose what suits the season and the household."] },
      { h: "Space and safety around the chair", p: ["Leave room behind the chair to recline and a clear path in front of it, with no loose rugs or cables in the way. A motorised chair needs a 5-amp socket close by. Place the chair where your parent can reach a side table, the light switch and their phone."] },
      { h: "As a gift", p: ["A recliner is a common gift for parents, for a retirement or a festival. If it is a surprise, measure the room in advance, and keep the receipt in case the size or the seat height needs changing."] },
    ],
    faq: [
      { q: "What type of recliner is best for elderly people?", a: "Usually a motorised recliner with a one-touch return to upright, sturdy arms and a seat height that lets the feet rest flat on the floor." },
      { q: "Are manual recliners suitable for older people?", a: "Only if they can push the footrest down and stand up easily. Many older users find a motorised chair easier." },
      { q: "How high should the seat be for an elderly parent?", a: "High enough that their feet rest flat on the floor and their knees are roughly level with their hips. Try it in person." },
      { q: "Is leather or fabric better for an elderly user?", a: "Leatherette is easiest to clean. Fabric is cooler in summer and softer for long sitting. Both work; choose for the household." },
    ],
    sources: [
      { label: "Why Elderly Parents in Indian Homes Are Benefiting Most from Recliners, Little Nap", href: "https://www.littlenap.in/blog/why-elderly-parents-in-indian-homes-are-benefiting-most-from-recliners" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "Swivel, glider and rocker recliners", href: "/journal/swivel-glider-and-rocker-recliners" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
      { label: "Showrooms", href: "/showrooms" },
    ],
  },
  {
    slug: "what-is-motion-furniture",
    title: "What is motion furniture? Recliners, recliner sofas and loungers explained",
    description:
      "Motion furniture is seating that moves: recliners, recliner sofas, loungers, swivel gliders and cinema seats. What each type does, manual or motorised, and how to choose.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Motion furniture is seating with a moving part: a back that reclines, a footrest that rises, a seat that swivels, glides or slides. The term covers single recliners, recliner sofas, loungers and cinema seats. In India most people simply call it recliner furniture, and Little Nap Recliners has made it since 2011."] },
      { h: "Recliner chairs", p: ["The best-known piece of motion furniture. The back tilts and a footrest rises, either by hand or with a motor. A single recliner suits a corner, a bedroom or a reading spot."] },
      { h: "Recliner sofas", p: ["A two- or three-seater sofa in which some or all seats recline. Little Nap makes single, two- and three-seater recliners, and sets such as 3+1+1 for a family and 3+2+1 for homes that host guests. In many homes only the end seats recline, which saves space and money."] },
      { h: "Loungers", p: ["A lounger is a longer chair for stretching out. Little Nap's standard lounger is 6 feet long, larger sizes cost extra, and storage is possible only in 7-foot loungers. Its models include the Repose, Regalia and Primus loungers."] },
      { h: "Swivel, glide and rock", p: ["Some recliners also turn or move gently. On Little Nap's swivel models the swivel can be stopped, and a swivel glider can be locked at 180 degrees. Rocking cannot be stopped, and a swivel glider does not rock once fully reclined."] },
      { h: "Home theatre and cinema seating", p: ["Home theatre recliners have arms that sit on the floor and room for cup holders, chiller glass holders and USB ports. Cinema recliners add swivel tables and are planned row by row. Little Nap's seats are in more than 1,300 cinema screens."] },
      { h: "Manual or motorised", p: ["Any of these can be manual or motorised. A manual recliner has 3 positions and needs no power. A motorised one stops at any angle and needs a 5-amp socket. Little Nap's options include a headrest motor, a dual motor and a triple motor."] },
      { h: "What to check before you buy", p: ["Measure the room with the furniture fully open: a Little Nap recliner is about 69 inches long fully reclined and needs about 6 inches behind it. Sit in it before you buy, and ask what the warranty covers. On Little Nap living room and home theatre recliners it is 3 years on the mechanism, 2 years on the motor and 1 year on accessories."] },
    ],
    faq: [
      { q: "What does motion furniture mean?", a: "Seating with a moving part, such as a reclining back, a rising footrest, or a seat that swivels, glides or slides. Recliners, recliner sofas, loungers and cinema seats are all motion furniture." },
      { q: "Is a recliner sofa motion furniture?", a: "Yes. A recliner sofa is one of the most common kinds of motion furniture." },
      { q: "Does motion furniture need electricity?", a: "Only motorised pieces do. Each motorised seat needs a 5-amp socket. Manual pieces need no power." },
      { q: "Who makes motion furniture in India?", a: "Little Nap Recliners makes recliners, recliner sofas, loungers and cinema seating in its factories in IMT Manesar and Dewas, and is the exclusive La-Z-Boy partner in India." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "Little Nap: loungers and recliner sofas", href: "https://www.littlenap.in/lounger" },
      { label: "Little Nap: multiplex recliners", href: "https://www.littlenap.in/multiplex-recliners" },
    ],
    related: [
      { label: "Little Nap recliners", href: "/recliners" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "Single seater or 3-seater recliner", href: "/journal/single-seater-vs-three-seater-recliner" },
    ],
  },
  {
    slug: "recliner-sofa-vs-normal-sofa",
    title: "Recliner sofa or normal sofa: which suits your living room?",
    description:
      "Recliner sofa vs a normal sofa: comfort, space, price, power, seating sets such as 3+1+1 and 3+2+1, and how to decide which suits your home and family.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["A recliner sofa looks much like a normal sofa when it is upright. The difference shows when you lean back: the backrest tilts and a footrest rises, so you can sit up for guests and stretch out for a film. Whether it is worth it depends on how you use the room."] },
      { h: "Comfort over long hours", p: ["A normal sofa holds you in one position. A recliner sofa lets you change position through the evening, with your legs raised and your back supported. If the living room is where the family watches television together, this is the main reason to choose one."] },
      { h: "Space", p: ["A recliner sofa needs more room than a normal one. Each reclining seat needs space behind it, about 6 inches on Little Nap's figures, and room in front for the footrest. Fully reclined, a seat is about 69 inches long. Measure the room with the sofa open, not closed."] },
      { h: "Price", p: ["A recliner sofa costs more than a normal sofa of the same size, because each reclining seat has its own mechanism, and motorised seats add a motor and wiring. Choosing which seats recline, often only the two ends, keeps the price down."] },
      { h: "Power", p: ["Manual seats need no power. Each motorised seat needs a 5-amp socket close by, so plan where the sofa will stand before it arrives."] },
      { h: "Sets for different homes", p: ["Little Nap makes single, two- and three-seater recliners, and sets such as 3+1+1 for a family and 3+2+1 for homes that often host guests. A single recliner beside a normal sofa is another way to start."] },
      { h: "Care and life", p: ["A recliner sofa has more moving parts than a normal sofa, so it benefits from a yearly service, especially if it is motorised. Little Nap says its recliners last 10 to 15 years with care, and gives 3 years on the mechanism, 2 years on the motor and 1 year on accessories on its living room and home theatre recliners."] },
    ],
    faq: [
      { q: "Is a recliner sofa better than a normal sofa?", a: "For long evenings of television or rest, usually yes. For a small room used mostly for sitting upright with guests, a normal sofa may suit better." },
      { q: "Does a recliner sofa take more space?", a: "Yes. Each reclining seat needs about 6 inches behind it and room in front for the footrest, about 69 inches in all when fully reclined." },
      { q: "Do all seats on a recliner sofa need to recline?", a: "No. Many homes recline only the two end seats, which saves money and space." },
      { q: "How long does a recliner sofa last?", a: "Little Nap says its recliners last 10 to 15 years with normal care and a yearly service." },
    ],
    sources: [
      { label: "Little Nap: loungers and recliner sofas", href: "https://www.littlenap.in/lounger" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "Single seater or 3-seater recliner", href: "/journal/single-seater-vs-three-seater-recliner" },
      { label: "What decides the price of a recliner", href: "/journal/what-decides-the-price-of-a-recliner" },
      { label: "Showrooms", href: "/showrooms" },
    ],
  },
  {
    slug: "cinema-recliners-for-multiplexes",
    title: "Cinema recliners for multiplexes: what cinema owners look for",
    description:
      "Choosing recliner seating for a multiplex or single screen: layout planning, motorised and slider seats, swivel tables, comfort over a full film, and Little Nap's cinema work.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Recliner seating has changed what a cinema ticket buys. For a cinema owner, the seats are a large investment that has to fit the hall, survive daily use and still feel comfortable at the end of a three-hour film. Little Nap's seats are in more than 1,300 cinema screens, and these are the points its cinema work focuses on."] },
      { h: "Plan the hall before the seats", p: ["The number of seats, row spacing, steps and sight lines decide the layout. Little Nap offers 3D layout help, detailed drawings and consultation before installation, so an owner can see the finished hall before the seats are made."] },
      { h: "Motorised, manual or slider", p: ["Motorised recliners suit premium rows and tight spaces, because they recline without the seat moving forward much. Little Nap also makes slider seats, which need only about 5 inches behind them."] },
      { h: "Tables and holders", p: ["Food and drink are part of the experience. Little Nap's cinema seats can have swivel tables that turn 90 degrees to stay clear of the next seat, along with cup holders."] },
      { h: "Comfort for a full film", p: ["Every Little Nap seat passes a 67-point quality inspection, from material selection to final assembly, and the seats are made in the company's own factories in IMT Manesar and Dewas."] },
      { h: "Who uses them", p: ["Little Nap began in cinema seating with a first order from PVR. Its cinema clients include PVR INOX, Cinepolis, Miraj Cinemas, NY Cinemas, Carnival and regional chains such as Rajhans, Connplex and Wave Cinemas. It also runs a joint venture with Seating Spectrum of Malaysia."] },
      { h: "From cinemas to homes", p: ["The home theatre range brings the same kind of seating into homes, with arms that sit on the floor and room for cup holders and USB ports."] },
    ],
    faq: [
      { q: "How many cinema screens have Little Nap seats?", a: "More than 1,300 cinema screens in India." },
      { q: "Does Little Nap help with the cinema layout?", a: "Yes. It offers 3D layout help, detailed drawings and consultation before installation." },
      { q: "What kinds of cinema seats does Little Nap make?", a: "Motorised recliners, including models for tight spaces, slider seats and seats with swivel tables that turn 90 degrees." },
      { q: "Where are Little Nap cinema seats made?", a: "In Little Nap's own factories in IMT Manesar, Haryana, and Dewas, Madhya Pradesh." },
    ],
    sources: [
      { label: "Little Nap: multiplex recliners", href: "https://www.littlenap.in/multiplex-recliners" },
      { label: "Little Nap Recliners", href: "https://www.littlenap.in" },
    ],
    related: [
      { label: "Recliners in 1,300 cinema screens", href: "/journal/recliners-in-1300-cinema-screens" },
      { label: "Home theatre recliners: how to plan your room", href: "/journal/home-theatre-recliners-how-to-plan" },
      { label: "The Little Nap story", href: "/little-nap" },
    ],
  },
  {
    slug: "leather-leatherette-or-fabric-recliner",
    title: "Leather, leatherette or fabric: which recliner cover is right for you?",
    description:
      "Choosing a recliner cover: full leather, touch leather, leatherette and fabric compared for feel, heat, cleaning, children and pets, cost and colour choice.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["The cover is the part of a recliner you touch every day. It decides how the chair feels in summer, how easily it cleans and how it looks after a few years. Little Nap offers four kinds of cover, in more than 150 colours."] },
      { h: "Full leather", p: ["Full leather looks rich and ages well with care. It costs more: Little Nap charges extra for leather, and one recliner uses about 150 sq ft of it. Little Nap uses bovine leather from Gruppo Mastrotto."] },
      { h: "Touch leather", p: ["Little Nap also offers touch leather. Ask to see it beside full leather and leatherette at a showroom, as the feel is easier to judge in person than in a picture."] },
      { h: "Leatherette", p: ["Leatherette is the easiest to keep clean: a wipe with a damp cloth removes most spills, which suits homes with children or pets. It can feel warm and sticky in hot weather. Little Nap's Napper leatherette is fire resistant."] },
      { h: "Fabric", p: ["Fabric is soft and breathes, so it is cooler to sit on for long hours in summer. It needs more care, as spills can soak in. A recliner uses about 7 metres of fabric."] },
      { h: "Colour", p: ["Light neutrals make a small room feel more open. Darker colours hide wear and suit home theatres, where they reflect less light from the screen."] },
      { h: "Caring for each one", p: ["Vacuum or wipe the cover every week and keep the chair out of long direct sunlight, which can fade fabric and crack leather. Avoid harsh chemicals on leather and leatherette."] },
    ],
    faq: [
      { q: "Is leather or fabric better for a recliner?", a: "Leather looks rich and lasts well; fabric is cooler and softer. Leatherette is the easiest to clean. Choose for your weather, your household and your budget." },
      { q: "Which recliner cover is best with children or pets?", a: "Leatherette, because it wipes clean easily." },
      { q: "Does leather cost more on a recliner?", a: "Yes. Little Nap charges extra for full leather." },
      { q: "How many colours can I choose from?", a: "Little Nap offers more than 150 colours across fabric, leatherette, full leather and touch leather." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "Little Nap Recliners", href: "https://www.littlenap.in" },
    ],
    related: [
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
      { label: "How long do recliners last", href: "/journal/how-long-do-recliners-last-and-how-to-care-for-them" },
      { label: "How a Little Nap recliner is made", href: "/journal/how-a-little-nap-recliner-is-made" },
    ],
  },
  {
    slug: "recliner-showrooms-delhi-ncr-north-india",
    title: "Recliner showrooms in Delhi NCR and North India",
    description:
      "Where to see and try Little Nap recliners in North India: showrooms in Kirti Nagar and Ghitorni in New Delhi, Panipat, Agra, Ludhiana and Jaipur, and the factory in IMT Manesar.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["A recliner is best chosen in person. Little Nap Recliners started in New Delhi in 2011, and North India has six of its 18 showrooms. Its main factory is in IMT Manesar, Haryana."] },
      { h: "New Delhi: Kirti Nagar and Ghitorni", p: ["Little Nap has two showrooms in New Delhi, in Kirti Nagar and in Ghitorni. Kirti Nagar is one of Delhi's best-known furniture markets. Both are reachable on +91 88828 00600."] },
      { h: "Haryana: Panipat", p: ["The Panipat showroom serves Haryana. It is also where the High Life podcast with Ravinder Goel was recorded, at the Little Nap experience centre."] },
      { h: "Uttar Pradesh, Punjab and Rajasthan", p: ["There are showrooms in Agra, Ludhiana and Jaipur. Each can be reached on +91 88828 00600, and the showrooms page has directions to every one."] },
      { h: "What to do at the showroom", p: ["Sit in a few chairs and recline them fully. Compare manual and motorised models, and see fabric, leatherette and leather in more than 150 colours. Ask about seat widths of 22, 23 or 24 inches and arm heights from 4 to 7 inches, and about La-Z-Boy recliners, which Little Nap brings to India as the brand's exclusive partner."] },
      { h: "Before you visit", p: ["Measure your room with the chair fully reclined, about 69 inches long on Little Nap's figures, and the doors on the way in, which need to be at least 24 inches wide. If you cannot visit, Little Nap can show recliners live on a video call."] },
    ],
    faq: [
      { q: "Where are Little Nap showrooms in Delhi?", a: "In Kirti Nagar and Ghitorni, New Delhi." },
      { q: "Which North Indian cities have Little Nap showrooms?", a: "New Delhi (Kirti Nagar and Ghitorni), Panipat, Agra, Ludhiana and Jaipur." },
      { q: "Where is the Little Nap factory near Delhi?", a: "In IMT Manesar, Haryana. The second factory is in Dewas, Madhya Pradesh." },
      { q: "What is the phone number for North India showrooms?", a: "+91 88828 00600." },
    ],
    sources: [
      { label: "Little Nap Recliners", href: "https://www.littlenap.in" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "All showrooms", href: "/showrooms" },
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
      { label: "Recliner showrooms in South, West and Central India", href: "/journal/recliner-showrooms-south-west-central-india" },
    ],
  },
  {
    slug: "recliner-showrooms-south-west-central-india",
    title: "Recliner showrooms in South, West and Central India",
    description:
      "Where to see Little Nap recliners in Bangalore, Chennai, Coimbatore, Hyderabad, Karur, Mumbai, Pune, Ahmedabad, Vapi, Bhopal, Indore and Raipur, with what to check when you visit.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Little Nap Recliners has 18 showrooms across India. Twelve of them are in the South, West and Central regions, and its second factory is in Dewas, Madhya Pradesh."] },
      { h: "South India", p: ["There are showrooms in Bangalore (Bengaluru), Hyderabad, Chennai, Coimbatore and Karur. The Tamil Nadu showrooms in Chennai, Coimbatore and Karur can be reached on +91 94432 12345, and Bangalore and Hyderabad on +91 88828 00600."] },
      { h: "West India", p: ["In Maharashtra there are showrooms in Mumbai and Pune, and in Gujarat in Ahmedabad and Vapi. All four can be reached on +91 88828 00600."] },
      { h: "Central India", p: ["Bhopal, Indore and Raipur have showrooms, close to Little Nap's factory in Dewas. They can be reached on +91 88828 00600."] },
      { h: "What you can see", p: ["Living room recliners, recliner sofas, loungers and home theatre recliners, in fabric, leatherette and leather in more than 150 colours. Little Nap is also the exclusive La-Z-Boy partner in India. Ask about made-to-order sizes: seat widths of 22, 23 or 24 inches and arm heights from 4 to 7 inches."] },
      { h: "Before you visit", p: ["Measure the room with the chair fully reclined, about 69 inches on Little Nap's figures, and allow about 6 inches behind it. If you cannot reach a showroom, Little Nap can show recliners live on a video call."] },
    ],
    faq: [
      { q: "Is there a Little Nap showroom in Bangalore?", a: "Yes. Little Nap has a showroom in Bangalore (Bengaluru), on +91 88828 00600." },
      { q: "Which South Indian cities have Little Nap showrooms?", a: "Bangalore, Hyderabad, Chennai, Coimbatore and Karur." },
      { q: "Are there Little Nap showrooms in Mumbai and Pune?", a: "Yes, and in Ahmedabad and Vapi in Gujarat." },
      { q: "Where is Little Nap's factory in Central India?", a: "In Dewas, Madhya Pradesh, near the Indore, Bhopal and Raipur showrooms." },
    ],
    sources: [
      { label: "Little Nap Recliners", href: "https://www.littlenap.in" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "All showrooms", href: "/showrooms" },
      { label: "Recliner showrooms in Delhi NCR and North India", href: "/journal/recliner-showrooms-delhi-ncr-north-india" },
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
    ],
  },
  {
    slug: "recliner-size-and-dimensions",
    title: "Recliner size and dimensions: how much space a recliner needs",
    description:
      "Recliner dimensions in inches and feet: length fully reclined, depth upright, space behind the chair, seat widths, arm heights, lounger lengths and door width, with Little Nap's figures.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["The most common mistake with a recliner is measuring it upright. A recliner gets longer as it opens, and it needs space behind it to tilt back. These are the measurements to check, using the figures Little Nap gives for its own recliners."] },
      { h: "Length fully reclined", p: ["A Little Nap recliner is about 69 inches long when fully reclined, a little under 6 feet. Measure from where the backrest will be to the nearest table or wall in front, and leave room to walk past."] },
      { h: "Depth upright", p: ["Upright, the same recliner is about 39 inches deep, a little over 3 feet. This is the figure to use when the chair is pushed against a wall and not in use."] },
      { h: "Space behind the chair", p: ["Different types need different gaps behind them: about 6 inches for a standard recliner, about 5 inches for a slider, about 9 inches for a motorised lounger and about 15 inches for a press-back lounger. In a small apartment, a corner or the space beside a window often works better than the middle of the room."] },
      { h: "Seat width and arm height", p: ["Little Nap offers seat widths of 22, 23 or 24 inches and arm heights from 4 to 7 inches. A cup holder needs an arm at least 5.5 inches high, and a chiller glass holder at least 6 inches. Changing the arm size carries no extra charge."] },
      { h: "Loungers", p: ["Little Nap's standard lounger is 6 feet long. Larger sizes cost extra, and storage is possible only in 7-foot loungers."] },
      { h: "Getting it through the door", p: ["A recliner usually arrives in two parts, the backrest and the seat, and is put together in your home. Little Nap asks for a door at least 24 inches wide. For a recliner sofa, check the corridor, the turns and the stairs as well."] },
      { h: "A quick checklist", p: ["Measure the room length with the chair open, the gap behind it, the door width and the distance to a 5-amp socket if the chair is motorised. Take these numbers with you to the showroom."] },
    ],
    faq: [
      { q: "How long is a recliner when fully reclined?", a: "A Little Nap recliner is about 69 inches long fully reclined, a little under 6 feet." },
      { q: "How much space does a recliner need behind it?", a: "About 6 inches for a standard recliner, 5 inches for a slider, 9 inches for a motorised lounger and 15 inches for a press-back lounger." },
      { q: "What seat widths do recliners come in?", a: "Little Nap offers seat widths of 22, 23 or 24 inches." },
      { q: "Will a recliner fit through a narrow door?", a: "Recliners usually come in two parts. Little Nap asks for a door at least 24 inches wide." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "Little Nap: loungers and recliner sofas", href: "https://www.littlenap.in/lounger" },
    ],
    related: [
      { label: "How to choose a recliner", href: "/journal/how-to-choose-a-recliner" },
      { label: "Single seater or 3-seater recliner", href: "/journal/single-seater-vs-three-seater-recliner" },
      { label: "Showrooms", href: "/showrooms" },
    ],
  },
  {
    slug: "lounger-vs-recliner",
    title: "Lounger or recliner: what is the difference?",
    description:
      "Lounger vs recliner: length, how each one opens, space behind it, storage, motorised options and which one suits a living room, bedroom or home theatre.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Both a lounger and a recliner let you lean back and raise your legs. The difference is in the shape. A recliner is a chair that opens into a resting position. A lounger is longer and built for lying back for a long time, closer to a day bed."] },
      { h: "Length", p: ["A Little Nap recliner is about 69 inches long when fully reclined. Little Nap's standard lounger is 6 feet long, and larger sizes are available at extra cost."] },
      { h: "Space behind", p: ["A standard recliner needs about 6 inches behind it. A motorised lounger needs about 9 inches, and a press-back lounger, which you open by leaning back, about 15 inches."] },
      { h: "Storage", p: ["Storage space is possible only in 7-foot loungers, which makes them useful in a bedroom or a study where space is short."] },
      { h: "Little Nap loungers", p: ["Little Nap's loungers include the Repose, a front-row lounger with loose cushions, the Regalia, with a PU back and seat, and the Primus, a multipurpose lounger. Zero gravity loungers are also part of the range."] },
      { h: "Which to choose", p: ["Choose a recliner if the chair is mainly for sitting, watching television and reading, or if space is tight. Choose a lounger if you want to lie back fully for long periods, for a nap after lunch or a full-length film, and you have the room for it."] },
      { h: "In a home theatre", p: ["Many home theatres use recliners in the back rows and loungers in the front row, where there is more room to stretch out. Plan the sockets for any motorised seats before the seating goes in."] },
    ],
    faq: [
      { q: "Is a lounger the same as a recliner?", a: "No. A recliner is a chair that opens into a resting position. A lounger is longer and made for lying back for long periods." },
      { q: "How long is a lounger?", a: "Little Nap's standard lounger is 6 feet long. Larger sizes cost extra." },
      { q: "Can a lounger have storage?", a: "At Little Nap, storage is possible only in 7-foot loungers." },
      { q: "How much space does a lounger need behind it?", a: "About 9 inches for a motorised lounger and about 15 inches for a press-back lounger." },
    ],
    sources: [
      { label: "Little Nap: loungers and recliner sofas", href: "https://www.littlenap.in/lounger" },
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "What is motion furniture?", href: "/journal/what-is-motion-furniture" },
      { label: "Home theatre recliners: how to plan your room", href: "/journal/home-theatre-recliners-how-to-plan" },
      { label: "Recliner size and dimensions", href: "/journal/recliner-size-and-dimensions" },
    ],
  },
  {
    slug: "swivel-glider-and-rocker-recliners",
    title: "Swivel, glider and rocker recliners explained",
    description:
      "How swivel, glider and rocker recliners work, which movements can be stopped or locked, and who each one suits, with details from Little Nap.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Some recliners do more than lean back. A swivel recliner turns, a glider moves gently backwards and forwards, and a rocker rocks. Each one suits a different room and a different person."] },
      { h: "Swivel recliners", p: ["A swivel recliner turns on its base, so you can face the television, a window or the person next to you without moving the chair. On Little Nap's swivel models, the swivel can be stopped when you do not want it."] },
      { h: "Swivel gliders", p: ["A swivel glider turns and also glides with a smooth, gentle movement. On Little Nap's swivel gliders, the glide can be locked at 180 degrees. Once the chair is fully reclined, it does not glide."] },
      { h: "Rockers", p: ["A rocking recliner rocks like a traditional rocking chair when upright. On Little Nap's rocking models the rocking cannot be stopped, so think about where it will sit and who will use it."] },
      { h: "Who each one suits", p: ["A swivel suits an open living room or a reading corner. A glider is popular in a nursery and with anyone who finds gentle movement relaxing. For an elderly parent, a fixed base with a motorised recline and a one-touch return to upright is often the safer choice."] },
      { h: "Space", p: ["A swivel or rocking chair needs a little more room around it than a fixed recliner, so it does not touch a wall or a side table as it moves. Sit in it at the showroom and try the full movement."] },
    ],
    faq: [
      { q: "Can the swivel on a recliner be stopped?", a: "On Little Nap's swivel models, yes, the swivel can be stopped." },
      { q: "Can a glider recliner be locked?", a: "Little Nap's swivel gliders can be locked at 180 degrees, and they do not glide once fully reclined." },
      { q: "Can the rocking be stopped?", a: "On Little Nap's rocking models, no, the rocking cannot be stopped." },
      { q: "Which is best for an elderly person?", a: "Often a fixed base with a motorised recline and a one-touch return to upright. Try it in person first." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "Choosing a recliner for elderly parents", href: "/journal/recliners-for-elderly-parents" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
      { label: "What is motion furniture?", href: "/journal/what-is-motion-furniture" },
    ],
  },
  {
    slug: "recliner-delivery-and-installation",
    title: "Recliner delivery and installation: what to expect",
    description:
      "How long a made-to-order recliner takes, how it arrives in two parts, how it is put together at home, door width, sockets and after-sales service, with Little Nap's timelines.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["A recliner is usually made to order, so it does not arrive the next day. Knowing the steps between paying and sitting in it helps you plan the room and the date."] },
      { h: "How long it takes to make", p: ["At Little Nap, most models take at least 15 days to make. The Grande and Versatil take 21 days, and the Adorne, Verve, Aderia, Niveo and Fusion take 45 days. Ask for the time for your model when you order."] },
      { h: "How it arrives", p: ["A recliner ships in two parts, the backrest and the seat. This helps it through narrow doors and corridors. Little Nap asks for a door at least 24 inches wide."] },
      { h: "Putting it together", p: ["On site, the backrest bracket slides into the seat's fitting, and a locking sound tells you it is in place. Check that both sides are locked before anyone sits in the chair."] },
      { h: "Before the delivery day", p: ["Clear the path from the door to the room, and measure the turns on stairs and corridors for a recliner sofa. For a motorised chair, make sure there is a 5-amp socket close to where it will stand."] },
      { h: "After-sales service", p: ["Little Nap says on-site service is provided within 7 working days. On its living room and home theatre recliners, the warranty is 3 years on the mechanism, 2 years on the motor and 1 year on accessories. Damage from power spikes is not covered, so a surge protector is worth having."] },
    ],
    faq: [
      { q: "How long does a recliner take to deliver?", a: "At Little Nap, most models take at least 15 days to make; some take 21 or 45 days. Ask for the time for your model." },
      { q: "Does a recliner come assembled?", a: "It comes in two parts, the backrest and the seat, which lock together in your home." },
      { q: "How wide must the door be?", a: "Little Nap asks for a door at least 24 inches wide." },
      { q: "How quickly is service provided?", a: "Little Nap says on-site service is provided within 7 working days." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "How a Little Nap recliner is made", href: "/journal/how-a-little-nap-recliner-is-made" },
      { label: "Recliner size and dimensions", href: "/journal/recliner-size-and-dimensions" },
      { label: "How long do recliners last", href: "/journal/how-long-do-recliners-last-and-how-to-care-for-them" },
    ],
  },
  {
    slug: "made-to-order-recliners",
    title: "Made-to-order recliners: what you can customise",
    description:
      "What you can choose on a made-to-order recliner: seat width, arm height, firmness, cover and colour, motors, USB ports and cup holders, and how long it takes, with Little Nap's options.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["A recliner off the shelf fits an average person. A made-to-order recliner can be fitted to you and your room. Little Nap makes each recliner to order, so much of it is your choice."] },
      { h: "Seat width", p: ["Seat widths of 22, 23 or 24 inches are available. A wider seat suits a larger frame or someone who likes to sit cross-legged. A narrower one gives better support at the sides."] },
      { h: "Arm height", p: ["Arm heights run from 4 to 7 inches, with no extra charge for changing them. A cup holder needs an arm at least 5.5 inches high, and a chiller glass holder at least 6 inches."] },
      { h: "Firmness", p: ["The seat can be made harder or softer. Someone with back trouble often prefers a firmer seat, while a softer one suits long hours of television."] },
      { h: "Cover and colour", p: ["Covers come in fabric, leatherette, full leather and touch leather, in more than 150 colours. Full leather costs extra."] },
      { h: "Motors and extras", p: ["Motorised options include a headrest motor, a dual motor and a triple motor. USB ports can be added, and home theatre models can carry cup holders and chiller glass holders."] },
      { h: "Time to make", p: ["Because each chair is built for you, it takes time: at least 15 days for most Little Nap models, 21 days for the Grande and Versatil, and 45 days for the Adorne, Verve, Aderia, Niveo and Fusion."] },
    ],
    faq: [
      { q: "Can I choose the size of a recliner?", a: "At Little Nap, yes. Seat widths are 22, 23 or 24 inches, and arm heights run from 4 to 7 inches." },
      { q: "Does changing the arm size cost more?", a: "No. Little Nap does not charge extra for changing the arm size." },
      { q: "How many colours are available?", a: "More than 150, across fabric, leatherette, full leather and touch leather." },
      { q: "How long does a custom recliner take?", a: "At least 15 days for most Little Nap models, and up to 45 days for some." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
      { label: "Little Nap Recliners", href: "https://www.littlenap.in" },
    ],
    related: [
      { label: "Leather, leatherette or fabric", href: "/journal/leather-leatherette-or-fabric-recliner" },
      { label: "Recliners for back pain", href: "/journal/recliners-for-back-pain" },
      { label: "How a Little Nap recliner is made", href: "/journal/how-a-little-nap-recliner-is-made" },
    ],
  },
  {
    slug: "recliner-care-in-indian-weather",
    title: "Looking after a recliner in Indian summers and monsoons",
    description:
      "How heat, sunlight, humidity, dust and power cuts affect a recliner in India, and simple care for leather, leatherette, fabric and motorised recliners through the year.",
    date: "2026-12-12",
    minutes: 3,
    topic: "Guides",
    body: [
      {  p: ["Indian weather is hard on furniture: strong sun and heat for months, then humidity in the monsoon, and dust for much of the year. A little care through the seasons keeps a recliner looking and working well. Little Nap says a well-made recliner lasts about 10 to 15 years with care."] },
      { h: "Summer and sunlight", p: ["Keep the recliner out of long direct sunlight, which can fade fabric and crack leather. Curtains or blinds in the afternoon make a real difference. Leatherette can feel warm in hot weather, so a light throw helps in May and June."] },
      { h: "Monsoon and humidity", p: ["Damp air can leave a musty smell in fabric and mark leather. Keep the chair a few inches from damp walls, let air move around it, and wipe off any moisture straight away."] },
      { h: "Dust", p: ["Vacuum fabric or wipe leather and leatherette every week. Dust works into the seams and the mechanism, so vacuum under the footrest too."] },
      { h: "Power cuts and voltage", p: ["A motorised recliner stops where it is when the power goes. Where the supply is unsteady, use a surge protector or stabiliser, because Little Nap's warranty does not cover damage from power spikes."] },
      { h: "A yearly service", p: ["Every few months, check the mechanism for loose screws and bolts. Little Nap recommends a professional service once a year, especially for motorised models, and its living room and home theatre recliners carry 3 years on the mechanism, 2 years on the motor and 1 year on accessories."] },
    ],
    faq: [
      { q: "Does sunlight damage a recliner?", a: "Yes. Long direct sunlight can fade fabric and crack leather. Keep the chair out of strong afternoon sun." },
      { q: "How do I protect a recliner in the monsoon?", a: "Keep it away from damp walls, let air move around it and wipe off moisture straight away." },
      { q: "Does a power spike affect a motorised recliner?", a: "It can. Use a surge protector or stabiliser; Little Nap's warranty does not cover damage from power spikes." },
      { q: "How often should a recliner be serviced?", a: "Little Nap recommends a professional service once a year, especially for motorised models." },
    ],
    sources: [
      { label: "Little Nap FAQ", href: "https://www.littlenap.in/faqs" },
    ],
    related: [
      { label: "How long do recliners last", href: "/journal/how-long-do-recliners-last-and-how-to-care-for-them" },
      { label: "Leather, leatherette or fabric", href: "/journal/leather-leatherette-or-fabric-recliner" },
      { label: "Manual vs motorised recliners", href: "/journal/manual-vs-motorised-recliners" },
    ],
  },
];

export const bySlug = (slug: string) => articles.find((a) => a.slug === slug);

// Articles go live one per day. Dates are compared in Indian time.
export const todayIST = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
export const isPublished = (a: Article, today: string = todayIST()) => a.date <= today;

type Pic = { src: string; pos?: string };
const CAP = "Ravinder Goel, Founder and CEO, Little Nap Recliners";
export const media: Record<string, { hero: Pic }> = {
  "from-5-lakh-to-100-crore": { hero: { src: "ravinder-portrait.jpg", pos: "50% 20%" } },
  "the-observation-behind-little-nap": { hero: { src: "ravinder-showroom-standing.jpg", pos: "50% 20%" } },
  "failing-and-starting-over": { hero: { src: "ravinder-red-wall.jpg", pos: "50% 22%" } },
  "recliners-in-1300-cinema-screens": { hero: { src: "ravinder-theatre-hands.jpg", pos: "50% 20%" } },
  "la-z-boy-in-india": { hero: { src: "ravinder-showroom-arms.jpg", pos: "50% 22%" } },
  "afmt-north-india-chapter": { hero: { src: "ravinder-gesture.jpg", pos: "50% 20%" } },
  "building-a-470-person-team": { hero: { src: "ravinder-showroom-smile.jpg", pos: "50% 22%" } },
  "leading-through-uncertainty": { hero: { src: "ravinder-studio-point.jpg", pos: "50% 30%" } },
  "fifteen-years-of-little-nap": { hero: { src: "ravinder-office.jpg", pos: "50% 22%" } },
  "little-nap-franchise": { hero: { src: "ravinder-lounge.jpg", pos: "50% 22%" } },
  "manual-vs-motorised-recliners": { hero: { src: "concepts/design.jpg", pos: "50% 50%" } },
  "how-to-choose-a-recliner": { hero: { src: "concepts/home.jpg", pos: "50% 50%" } },
  "how-a-little-nap-recliner-is-made": { hero: { src: "concepts/learning.jpg", pos: "50% 50%" } },
  "home-theatre-recliners-how-to-plan": { hero: { src: "concepts/comfort.jpg", pos: "50% 50%" } },
  "how-long-do-recliners-last-and-how-to-care-for-them": { hero: { src: "concepts/home.jpg", pos: "50% 50%" } },
  "recliners-for-back-pain": { hero: { src: "concepts/customer-first.jpg", pos: "50% 50%" } },
  "what-decides-the-price-of-a-recliner": { hero: { src: "concepts/integrity.jpg", pos: "50% 50%" } },
  "single-seater-vs-three-seater-recliner": { hero: { src: "concepts/home.jpg", pos: "50% 50%" } },
  "recliners-for-elderly-parents": { hero: { src: "concepts/customers.jpg", pos: "50% 50%" } },
  "what-is-motion-furniture": { hero: { src: "concepts/design.jpg", pos: "50% 50%" } },
  "recliner-sofa-vs-normal-sofa": { hero: { src: "concepts/home.jpg", pos: "50% 50%" } },
  "cinema-recliners-for-multiplexes": { hero: { src: "concepts/comfort.jpg", pos: "50% 50%" } },
  "leather-leatherette-or-fabric-recliner": { hero: { src: "concepts/learning.jpg", pos: "50% 50%" } },
  "recliner-showrooms-delhi-ncr-north-india": { hero: { src: "concepts/customers.jpg", pos: "50% 50%" } },
  "recliner-showrooms-south-west-central-india": { hero: { src: "concepts/india.jpg", pos: "50% 50%" } },
  "recliner-size-and-dimensions": { hero: { src: "concepts/design.jpg", pos: "50% 50%" } },
  "lounger-vs-recliner": { hero: { src: "concepts/comfort.jpg", pos: "50% 50%" } },
  "swivel-glider-and-rocker-recliners": { hero: { src: "concepts/one-team.jpg", pos: "50% 50%" } },
  "recliner-delivery-and-installation": { hero: { src: "concepts/ownership.jpg", pos: "50% 50%" } },
  "made-to-order-recliners": { hero: { src: "concepts/learning.jpg", pos: "50% 50%" } },
  "recliner-care-in-indian-weather": { hero: { src: "concepts/home.jpg", pos: "50% 50%" } },
};
export const caption = CAP;
