// Central content + asset map for Brain Champions TV.
// All textual content is preserved from the live site (brainchampionstv.org)
// and all images are the real assets pulled from the original WordPress media library.

export const asset = (file: string) => `/assets/${file}`;

export const site = {
  name: "Brain Champions TV",
  shortName: "Brain Champions",
  domain: "brainchampionstv.org",
  tagline: "Empowering Young Minds, Shaping Futures.",
  subtitle: "The Ultimate Arena for Academic Excellence.",
  description:
    "Brain Champions is Nigeria's premier academic quiz TV show, bringing together the brightest students from across the nation in a thrilling battle of intellect, speed, and precision.",
  logo: asset("cropped-WhatsApp-Image-2025-06-03-at-23.40.53_4fa8a701-1.jpg"),
  producer: "Da'ar Communication PLC, AIT Abuja",
  contact: {
    phone: "+234 810 044 7535",
    email: "info@brainchampions.com",
    register: "register@brainchampionstv.com",
    address: "Da'ar Communication PLC, AIT Abuja",
  },
  socials: [
    { label: "YouTube", href: "https://www.youtube.com/results?search_query=Brain+Champions+TV", icon: "youtube" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
    { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
    { label: "X", href: "https://twitter.com/", icon: "x" },
    { label: "TikTok", href: "https://www.tiktok.com/", icon: "tiktok" },
  ],
};

// --- Navigation ------------------------------------------------------------
export const nav: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "The Show", href: "/the-show" },
  { label: "Segments", href: "/segments" },
  { label: "Watch", href: "/watch" },
  { label: "Schools", href: "/schools" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Contact", href: "/contact" },
];

export const mobileTabs = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Watch", href: "/watch", icon: "play" },
  { label: "Schools", href: "/schools", icon: "school" },
  { label: "Ranks", href: "/leaderboard", icon: "trophy" },
  { label: "Vote", href: "/vote", icon: "vote" },
];

// --- Image collections -----------------------------------------------------
// ONLY authentic images from the original site are used: real photos from
// Brain Champions show recordings / school activations, and real student
// portrait photography. No stock imagery.

// Candid photos from real Brain Champions recordings & school visits
const LIVE_EVENT = [
  "WhatsApp-Image-2025-06-02-at-19.25.49_7ea9b320.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.50_595a1c3e.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.50_c95b1005.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.51_7886c5e7.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.51_a4b8f0f6.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.51_dce699f7.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.52_14681ab6.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.52_5fa18fb7.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.53_55e89548.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.53_7925ebf2.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.53_89a519ee.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.54_1de87de8.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.54_803bc6df.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.54_bd20d2ab.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.55_08f3141d.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.55_0dc3e9f8.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.55_4858edf2.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.55_9f11ee47.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.55_ebcb8f3a.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.56_0bfc8654.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.56_3fe49949.jpg",
  "WhatsApp-Image-2025-06-02-at-19.25.56_88fd019e.jpg",
  "WhatsApp-Image-2025-06-04-at-06.24.51_a4f87bca.jpg",
].map(asset);

// Real student portrait photography (graduation / promo cut-outs)
const STUDENT_PORTRAITS = [
  "klasddak-scaled.jpg",
  "jka.kd_-scaled.jpg",
  "kksdjaj-scaled.jpg",
  "Untitled-1jkjikueo-scaled.jpg",
  "Untitled-1lksdo-scaled.jpg",
  "Untitled-1kj-scaled.jpg",
  "Untitled-1-2-scaled.jpg",
].map(asset);

export const images = {
  logo: site.logo,
  studentsRing: asset("unnamed-file.png"),
  liveEvent: LIVE_EVENT,
  portraits: STUDENT_PORTRAITS,
  // Student faces used for avatars / showcase cards
  people: [...STUDENT_PORTRAITS, ...LIVE_EVENT],
  // Wide banners, all real show photography
  heroStock: LIVE_EVENT,
  wide: LIVE_EVENT,
  sponsors: [
    "A-1-1.png",
    "A-2-1.png",
    "A-3.png",
    "A-4.png",
    "A-5.png",
    "Client-4.png",
    "Client-5.png",
    "Client-6.png",
  ].map(asset),
};

// --- Stats -----------------------------------------------------------------
export const stats = [
  { value: 12000, suffix: "+", label: "Students Reached" },
  { value: 240, suffix: "+", label: "Schools Participated" },
  { value: 3, suffix: "M+", label: "Viewers Weekly" },
  { value: 36, suffix: "", label: "States Covered" },
];

// --- Segments (real show format) ------------------------------------------
export type Segment = {
  slug: string;
  no: string;
  emoji: string;
  name: string;
  short: string;
  description: string;
  scoring: string[];
  focus: string;
  image: string;
};

export const segments: Segment[] = [
  {
    slug: "brain-champions-trivia",
    no: "01",
    emoji: "🧠",
    name: "Brain Champions Trivia",
    short: "A 2-minute blitz of 20 rapid-fire questions.",
    description:
      "A 2-minute blitz of 20 rapid-fire questions covering a wide range of topics, from history and geography to science and current affairs.",
    scoring: ["1 point per correct answer"],
    focus: "Speed, quick recall, and general knowledge",
    image: asset("WhatsApp-Image-2025-06-02-at-19.25.52_14681ab6.jpg"),
  },
  {
    slug: "spelling-bee",
    no: "02",
    emoji: "📝",
    name: "Spelling Bee",
    short: "Spell academically-rooted words against the clock.",
    description:
      "Each team member spells 3 academically-rooted words with only 15 seconds per word.",
    scoring: ["1 point per correct spelling"],
    focus: "Language skills, vocabulary, and confidence",
    image: asset("WhatsApp-Image-2025-06-02-at-19.25.55_08f3141d.jpg"),
  },
  {
    slug: "brain-stormer",
    no: "03",
    emoji: "🔬",
    name: "Brain Stormer",
    short: "The ultimate collaborative problem-solving round.",
    description:
      "The ultimate problem-solving round. Teams choose numbered questions and tackle complex math or science challenges collaboratively.",
    scoring: [
      "2 points for each correct team answer",
      "1 point for opposing team if they correct a wrong answer",
    ],
    focus: "Logic, strategy, teamwork, and analytical thinking",
    image: asset("WhatsApp-Image-2025-06-02-at-19.25.53_89a519ee.jpg"),
  },
];

// --- Why Brain Champions (real copy) --------------------------------------
export const whyPoints = [
  {
    title: "Promotes Academic Excellence",
    body: "Brain Champions provides a national stage for students to showcase their academic prowess across a wide range of subjects. The show motivates participants to dig deeper, aim higher, and take pride in their learning journey.",
    icon: "medal",
  },
  {
    title: "Encourages Teamwork & Collaboration",
    body: "From strategy to problem-solving, Brain Champions challenges students to work together, listen actively, and combine their strengths to achieve a common goal, essential skills both in and out of the classroom.",
    icon: "users",
  },
  {
    title: "Develops Critical Thinking Skills",
    body: "Each segment of the show is crafted to push students beyond memorization. They're required to analyze, reason, and respond under pressure, sharpening their minds and decision-making abilities in real time.",
    icon: "brain",
  },
  {
    title: "Makes Learning Fun & Competitive",
    body: "With its fast-paced format and dynamic challenges, Brain Champions transforms education into an exciting game. It brings out the thrill of competition while keeping learning at the heart of the action.",
    icon: "spark",
  },
  {
    title: "Spotlights Tomorrow's Leaders",
    body: "By giving young scholars a platform to shine, Brain Champions inspires others and builds confidence in participants. It's not just a show, it's a launchpad for future innovators, thinkers, and changemakers.",
    icon: "star",
  },
];

// --- About: values, mission, vision (real copy) ---------------------------
export const values = [
  {
    title: "Academic Excellence",
    body: "We believe that intellectual achievement deserves to be celebrated and spotlighted just as much as sports and entertainment.",
  },
  {
    title: "Teamwork & Collaboration",
    body: "Great minds don't just compete, they connect. We create spaces where students learn to work together, support one another, and grow stronger as a team.",
  },
  {
    title: "Critical Thinking",
    body: "In a world that demands solutions, we champion the power of reasoning, analysis, and problem-solving, beyond rote learning.",
  },
  {
    title: "Educational Empowerment",
    body: "We aim to spark lifelong curiosity and empower students to view learning as a powerful tool for shaping their future and their communities.",
  },
  {
    title: "Fun & Positive Competition",
    body: "We believe learning should be enjoyable! Our show is designed to blend excitement with education, inspiring students and entertaining audiences alike.",
  },
];

export const mission =
  "To ignite a passion for learning, showcase academic talent, and promote critical thinking and collaboration among students through fun and engaging competitions.";
export const vision =
  "To become the most recognized and respected educational competition in Africa, inspiring a new generation of thinkers, leaders, and changemakers.";

export const aboutIntro =
  "Brain Champions is Nigeria's premier academic quiz TV show, designed to celebrate the brilliance, creativity, and competitive spirit of young minds. We bring together high-achieving students from schools across the nation to compete in an electrifying, fast-paced contest of knowledge, intellect, and teamwork. From trivia and spelling bees to complex problem-solving, each episode is packed with learning, excitement, and inspiration. Brain Champions is more than a game show, it's a platform that shapes future leaders and inspires millions to value education, curiosity, and innovation.";

// --- FAQ (real copy) -------------------------------------------------------
export const faqs = [
  {
    q: "Who can participate in Brain Champions?",
    a: "Students currently enrolled in secondary schools across the country are eligible to participate. Schools are encouraged to nominate their top-performing students for the competition.",
  },
  {
    q: "How can schools register for the show?",
    a: "Schools can register by filling out the application form on our website or contacting our team directly via email at register@brainchampionstv.com. Registration details and requirements will be provided upon inquiry.",
  },
  {
    q: "Is there a registration fee?",
    a: "No. Participation in Brain Champions is absolutely free for all selected schools and students.",
  },
  {
    q: "What subjects are covered in the quiz?",
    a: "The show features a wide range of academic topics including history, literature, science, mathematics, current affairs, geography, and technology.",
  },
  {
    q: "How are the teams selected?",
    a: "Each participating school forms a team of selected students. These students may be chosen through internal school competitions or academic performance assessments.",
  },
  {
    q: "Are there prizes for the winners?",
    a: "Yes. Winning teams and outstanding individuals receive trophies, certificates, educational materials, and scholarships or sponsored opportunities (depending on sponsors and partners).",
  },
];

export const subjects = [
  "History",
  "Literature",
  "Science",
  "Mathematics",
  "Current Affairs",
  "Geography",
  "Technology",
];

// --- Vote (real copy) ------------------------------------------------------
export const vote = {
  headline: "Vote for Your Favorite School!",
  prize:
    "Help decide which school wins the celebrity school award plus 1 million naira cash prize.",
  intro:
    "Brain Champions is not just a test of knowledge, it's also about community pride and support. Now, you can be part of the excitement by voting for your favorite participating school.",
  spotlight:
    "The school with the most votes at the end of each voting cycle will be featured on our “Fan Favorite Spotlight” segment!",
  how: [
    "Each week, schools go head-to-head in high-stakes academic battles.",
    "Viewers can vote online to support their favorite teams.",
    "The votes will count toward a People's Choice Bonus, giving schools an extra edge in tight competitions.",
  ],
  steps: [
    "Scroll through the list of competing schools",
    "Click on your favorite team",
    "Submit your vote, that's it!",
  ],
};

// --- Mock data for richer pages -------------------------------------------
export const schools = [
  { name: "Greenfield International College", region: "Lagos", state: "Lagos", points: 248, wins: 6, status: "Quarter Finalist" },
  { name: "Loyola Jesuit College", region: "FCT", state: "Abuja", points: 236, wins: 5, status: "Quarter Finalist" },
  { name: "Federal Government College, Enugu", region: "South East", state: "Enugu", points: 221, wins: 5, status: "Group Stage" },
  { name: "Air Force Comprehensive School", region: "South West", state: "Ibadan", points: 214, wins: 4, status: "Group Stage" },
  { name: "Command Day Secondary School", region: "North Central", state: "Kaduna", points: 205, wins: 4, status: "Group Stage" },
  { name: "Christ the King College", region: "South East", state: "Onitsha", points: 198, wins: 3, status: "Group Stage" },
  { name: "Government College, Kano", region: "North West", state: "Kano", points: 190, wins: 3, status: "Group Stage" },
  { name: "Holy Child College", region: "South West", state: "Lagos", points: 183, wins: 3, status: "Qualified" },
  { name: "Baptist High School", region: "South South", state: "Port Harcourt", points: 176, wins: 2, status: "Qualified" },
  { name: "Queen's College", region: "South West", state: "Lagos", points: 168, wins: 2, status: "Qualified" },
  { name: "Federal Science College", region: "North East", state: "Yola", points: 159, wins: 2, status: "Qualified" },
  { name: "Unity High School", region: "North Central", state: "Jos", points: 151, wins: 1, status: "Qualified" },
];

export const champions = [
  { name: "Adaeze Okeke", school: "Greenfield International College", points: 92, badge: "Trivia Master" },
  { name: "Ibrahim Sani", school: "Loyola Jesuit College", points: 88, badge: "Brain Stormer" },
  { name: "Tomiwa Adeyemi", school: "Air Force Comprehensive School", points: 85, badge: "Spelling Ace" },
  { name: "Chiamaka Nwosu", school: "Federal Government College, Enugu", points: 83, badge: "Fast Recall" },
  { name: "Emeka Obi", school: "Christ the King College", points: 80, badge: "Strategist" },
  { name: "Halima Yusuf", school: "Government College, Kano", points: 78, badge: "Rising Star" },
];

export const episodes = [
  { no: "S2 · E08", title: "Quarter Final Showdown", teams: "Greenfield vs Loyola Jesuit", duration: "44 min", tag: "Latest", img: 0 },
  { no: "S2 · E07", title: "Brain Stormer Thriller", teams: "Air Force vs FGC Enugu", duration: "42 min", tag: "Replay", img: 6 },
  { no: "S2 · E06", title: "Spelling Bee Special", teams: "Christ the King vs Command Day", duration: "41 min", tag: "Replay", img: 10 },
  { no: "S2 · E05", title: "Rapid-Fire Rumble", teams: "Government College vs Holy Child", duration: "43 min", tag: "Replay", img: 14 },
  { no: "S2 · E04", title: "Comeback Kings", teams: "Baptist High vs Queen's College", duration: "40 min", tag: "Replay", img: 18 },
  { no: "S2 · E03", title: "Group Stage Finale", teams: "Federal Science vs Unity High", duration: "42 min", tag: "Replay", img: 2 },
];

export const news = [
  {
    title: "Season 2 Quarter Finals Set to Air Across Africa",
    excerpt:
      "Eight of the nation's sharpest secondary-school teams advance to a knockout stage that promises record viewership and high-stakes academic drama.",
    category: "Competition Update",
    date: "Jun 12, 2026",
    img: 4,
    body: [
      "The stakes have never been higher. After weeks of gruelling group-stage battles, eight schools have earned their place in the Season 2 quarter finals, where a single wrong answer can end a team's journey.",
      "Broadcast across the continent, the knockout stage introduces tougher Brain Stormer problems and a faster trivia round, rewarding the teams that stay calm under pressure. Fans can back their favourites through the voting platform, adding a People's Choice Bonus to the mix.",
    ],
  },
  {
    title: "Brain Champions Reaches Over 3 Million Weekly Viewers",
    excerpt:
      "The fast-paced academic format continues to redefine how young Africans engage with education on television and online.",
    category: "Milestone",
    date: "May 30, 2026",
    img: 19,
    body: [
      "What began as a bold idea, celebrating academic excellence with the energy of a sports broadcast, has become appointment television for families across the country.",
      "With over three million viewers tuning in each week and a fast-growing online audience, Brain Champions is proving that learning can be every bit as thrilling to watch as it is to take part in.",
    ],
  },
  {
    title: "How Schools Can Nominate Their Brightest Students",
    excerpt:
      "A step-by-step guide for principals and teachers preparing teams for the next season of the competition.",
    category: "Guide",
    date: "May 18, 2026",
    img: 7,
    body: [
      "Participation in Brain Champions is completely free, and every secondary school in the country is welcome to apply. Schools typically select their team through internal competitions or academic performance assessments.",
      "Principals and teachers can register online or reach the team directly by email. Once nominated, students receive orientation on the show format and the segments they will face on set.",
    ],
  },
  {
    title: "Behind the Scenes: Inside a Live Brain Champions Recording",
    excerpt:
      "From the buzzer system to the question vault, here's how an episode comes together on set at AIT Abuja.",
    category: "Behind the Scenes",
    date: "May 4, 2026",
    img: 11,
    body: [
      "Long before the cameras roll, producers, question writers and judges assemble to lock every detail of an episode. The question vault is sealed, the buzzers are tested, and the set is lit for television.",
      "When the students arrive, nerves quickly turn to focus. The result is the fast, fair and unforgettable competition audiences have come to love, captured live at AIT Abuja.",
    ],
  },
  {
    title: "Sponsoring Brilliance: Why Partners Back Brain Champions",
    excerpt:
      "Brands are investing in a platform that celebrates intellect and reaches millions of students and families nationwide.",
    category: "Sponsorship",
    date: "Apr 22, 2026",
    img: 15,
    body: [
      "For partners, Brain Champions offers something rare, authentic alignment with education and a passionate national audience of students, parents and educators.",
      "Sponsors help fund scholarships, prizes and the production itself, putting their brand alongside the country's brightest young minds while making a measurable impact on learning.",
    ],
  },
  {
    title: "Meet the Judges Shaping This Season's Toughest Rounds",
    excerpt:
      "A panel of educators and subject experts ensures every question is fair, rigorous, and rewarding.",
    category: "Feature",
    date: "Apr 9, 2026",
    img: 9,
    body: [
      "Behind every question is a panel of educators and subject specialists whose job is to keep the competition rigorous and fair across science, literature, history and more.",
      "Their standards are exacting, but so are the rewards, the students who rise to the challenge walk away with trophies, certificates and confidence that lasts far beyond the studio.",
    ],
  },
];

export const sponsorTiers = [
  {
    name: "Title Partner",
    price: "Lead the Season",
    highlight: true,
    perks: [
      "Naming rights & on-air branding in every episode",
      "Premium logo placement across all platforms",
      "Bespoke segment sponsorship & student awards",
      "VIP access to all live recordings & finals",
      "Year-round CSR & education impact reporting",
    ],
  },
  {
    name: "Gold Partner",
    price: "Champion Education",
    highlight: false,
    perks: [
      "Logo on broadcast lower-thirds & website",
      "Sponsored scholarship or prize package",
      "Social media activations & shout-outs",
      "Tickets to live recordings",
    ],
  },
  {
    name: "Community Partner",
    price: "Support the Mission",
    highlight: false,
    perks: [
      "Logo on website & end credits",
      "Recognition across social channels",
      "Impact summary at season's end",
    ],
  },
];

export const sponsorImpact = [
  { value: "3M+", label: "Weekly broadcast reach" },
  { value: "240+", label: "Schools engaged nationwide" },
  { value: "12k+", label: "Students inspired" },
  { value: "36", label: "States represented" },
];

export const timeline = [
  { year: "2024", title: "The Idea", body: "Brain Champions is conceived as a televised celebration of academic excellence for Nigerian secondary schools." },
  { year: "2025", title: "First Season Recorded", body: "The inaugural season is produced at AIT Abuja, bringing rapid-fire trivia, spelling and problem-solving to screens nationwide." },
  { year: "2025", title: "Schools Rally Nationwide", body: "Hundreds of schools register as the show's reputation for fair, rigorous and thrilling competition spreads." },
  { year: "2026", title: "Continental Ambition", body: "Brain Champions sets its sights on becoming the most respected educational competition in Africa." },
];

export const registerTracks = [
  { slug: "schools", title: "Schools", blurb: "Enter your school's brightest minds into the national competition. Participation is completely free.", icon: "school", cta: "Register a School" },
  { slug: "students", title: "Students & Contestants", blurb: "Are you a high-achieving secondary-school student? Let your school know you're ready to represent.", icon: "user", cta: "Express Interest" },
  { slug: "teachers", title: "Teachers & Coaches", blurb: "Lead and mentor your school's team through training, strategy and the road to the finals.", icon: "mentor", cta: "Join as a Coach" },
  { slug: "volunteers", title: "Volunteers", blurb: "Support recordings, logistics and outreach. Help bring the Brain Champions experience to life.", icon: "hands", cta: "Volunteer With Us" },
  { slug: "sponsors", title: "Sponsors & Partners", blurb: "Invest in education and reach millions. Power scholarships, prizes and the platform itself.", icon: "handshake", cta: "Become a Sponsor" },
  { slug: "media", title: "Media & Press", blurb: "Request press access, interviews and media kits for coverage of the show.", icon: "press", cta: "Request Access" },
];
