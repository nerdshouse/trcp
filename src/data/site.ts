export const site = {
  name: 'Writual',
  company: 'The Right Click Projects LLC',
  title: 'Writual | Executive communications for founders and leaders',
  description:
    "We're a boutique executive communications agency. We research your industry, develop original ideas and write content in each executive's voice.",

  email: 'hi@tanishavenkani.com',
  linkedin: 'https://www.linkedin.com/in/tanishavenkani/',

  // Shown after the enquiry form is completed. Opens in a new tab.
  bookingUrl: 'https://calendar.app.google/SfBLUuXL3KWUBdn48',

  // Where the enquiry form sends its answers.
  // Leave `endpoint` empty and the form opens the visitor's email app with the
  // answers filled in, addressed to `email` above. To receive answers without
  // that step, create a form at Formspree or Web3Forms using that inbox and
  // paste its endpoint here (Web3Forms also needs `accessKey`).
  enquiry: {
    endpoint: '',
    accessKey: '',
  },

  availability: 'Fully booked through January 2027. Now accepting enquiries for February.',
};

export const stats = [
  { value: '10M+', label: 'Impressions generated' },
  { value: '6,000+', label: 'LinkedIn & X posts written' },
  { value: '94%', label: 'Year-on-year client retention' },
  { value: '40+', label: 'Clients served' },
];

// Logos load from public/logos/<slug>.svg (or .png / .webp).
// Until a file exists, the publication's name is shown in its place.
// Optional per-logo tweaks (display only, the files are untouched):
//   zoom: for files with wide empty margins, show the middle at this magnification
//   dim:  for pale logos, darken so they match the others
//   tall: for stacked logos, allow more height so they read at the same weight
export const publications: {
  name: string;
  slug: string;
  zoom?: number;
  dim?: boolean;
  tall?: boolean;
}[] = [
  { name: 'Forbes', slug: 'forbes' },
  { name: 'Forbes India', slug: 'forbes-india' },
  { name: 'TED', slug: 'ted' },
  { name: 'Shark Tank India', slug: 'shark-tank-india', tall: true, dim: true },
  { name: 'The Economic Times', slug: 'the-economic-times' },
  { name: 'The Times of India', slug: 'the-times-of-india', zoom: 2.9 },
  { name: 'Mint', slug: 'live-mint', dim: true },
  { name: 'YourStory', slug: 'yourstory' },
  { name: 'Vogue India', slug: 'vogue-india' },
  { name: 'BBC Business World', slug: 'bbc-business-world' },
  { name: 'Entrepreneur India', slug: 'entrepreneur-india' },
  { name: 'BusinessLine', slug: 'businessline' },
];

export const problems = [
  {
    title: "Your executives don't have the time.",
    text: "They're busy running businesses, leading teams and making decisions. Writing regularly rarely makes it to the top of their list.",
  },
  {
    title: 'Your marketing team is already stretched.',
    text: 'Managing the individual voices of an entire leadership team is a job in itself.',
  },
  {
    title: "Generic content doesn't sound like you.",
    text: "Producing content is easy. Understanding an executive's experience, opinions and way of thinking takes time.",
  },
];

export const steps = [
  {
    title: 'We get to know you.',
    text: 'Understand your business, opinions, voice and communication goals.',
  },
  {
    title: 'We research your industry.',
    text: 'Follow industry developments every week and find ideas worth exploring.',
  },
  {
    title: 'We develop and write your content.',
    text: 'LinkedIn posts, X posts, articles, newsletters and executive communications.',
  },
  {
    title: 'We get better with time.',
    text: 'Bring you original ideas, develop your points of view and challenge your thinking when needed.',
  },
];

export const services = [
  {
    title: 'Executive Ghostwriting & Thought Leadership',
    text: [
      'We work with founders, CEOs and entire leadership teams to establish their voices online.',
      'Every week, we research your industry, identify relevant conversations, develop ideas with your executives and write content that reflects their experience and opinions.',
    ],
    items: [
      'LinkedIn and X posts',
      'Executive newsletters',
      'Thought leadership articles',
      'Founder stories and company announcements',
      'Executive profiles and positioning',
    ],
  },
  {
    title: 'Book Ghostwriting',
    text: [
      'You have years of experience and an idea worth turning into a book. We help you organise your thoughts, conduct research and develop a manuscript that sounds like you.',
    ],
    items: [
      'Business and leadership books',
      'Non-fiction manuscripts',
      'Interview-led books',
      'Research and chapter development',
    ],
    note: '4 books contributed to with authors in India and the US.',
  },
  {
    title: 'Technical Writing & White Papers',
    text: [
      'We spend time understanding complex industries, products and technologies so we can explain them clearly to the people who need to understand them.',
    ],
    items: [
      'Technical white papers',
      'Industry research reports',
      'Product explainers',
      'Research-led technical articles',
    ],
    note: 'Industry experience: B2B SaaS, AI, martech, sales technology and financial services.',
  },
  {
    title: 'Blogs & SEO Content',
    text: [
      'We combine search intent, keyword research and subject knowledge to write content that helps businesses get discovered and gives readers useful answers.',
    ],
    items: [
      'SEO-optimised blogs',
      'B2B thought leadership blogs',
      'Educational articles',
      'Long-form guides',
      'Website and landing page copy',
    ],
  },
  {
    title: 'PR & Media Communications',
    text: [
      'We work with executives, marketing teams and PR professionals to develop compelling stories and articles that communicate their expertise clearly.',
    ],
    items: [
      'Bylined media articles',
      'Opinion pieces',
      'Executive commentary',
      'Founder announcements',
      'Media-ready thought leadership',
    ],
    note: '48-hour Forbes India article turnaround, approved on the first draft.',
  },
];

export const faqs = [
  {
    q: 'Can you work with our entire leadership team?',
    a: 'Yes. We work directly with CEOs, founders and senior executives while coordinating with your marketing and communications teams. Each executive has their own voice, expertise and content strategy.',
  },
  {
    q: 'How much time do you need from our executives?',
    a: 'We spend more time with your executives initially to understand their business and voice. Over time, we become more independent in researching topics, developing ideas and writing content.',
  },
  {
    q: 'Do we need to come up with all the content ideas?',
    a: 'No. We research your industry every week, follow relevant conversations and bring ideas to you. We work together to develop perspectives worth sharing.',
  },
  {
    q: 'Can you work with our existing marketing team?',
    a: 'Absolutely. We work alongside your team, aligning executive communications with your marketing strategy, business goals and company messaging.',
  },
  {
    q: 'Do you write beyond LinkedIn?',
    a: 'Yes. We write X posts, articles, newsletters, B2B blogs, white papers, media articles, executive communications and books.',
  },
  {
    q: 'How do you handle confidentiality?',
    a: 'We respect client confidentiality, sign NDAs when required and never publish sensitive business information without approval.',
  },
  {
    q: 'How much does it cost to work with you?',
    a: 'Our pricing depends on the number of executives, scope of work and type of content required. We discuss this during our introductory call.',
  },
];

type Figure = { value: string; label: string };
type Growth = { from: { label: string; value: number }; to: { label: string; value: number } };

export const work: {
  who: string;
  title: string;
  text: string;
  growth?: Growth;
  figures?: Figure[];
}[] = [
  {
    who: 'Senior executive · Financial services · India',
    title: 'A Forbes India article in 48 hours.',
    text: 'Written in the voice of a senior executive at a leading Indian investment firm.',
    figures: [{ value: '48 hours', label: 'Brief to draft · First draft approved' }],
  },
  {
    who: 'CEO · Series B B2B SaaS · US',
    title: 'Turning thought leadership into business conversations.',
    text: 'Content on B2B marketing, AI and revenue growth opened doors to potential customers and industry leaders.',
    growth: { from: { label: 'Start', value: 4682 }, to: { label: 'Year 1', value: 11850 } },
    figures: [
      { value: '1.65M', label: 'Impressions' },
      { value: '153%', label: 'Follower growth' },
      { value: '7', label: 'Podcast invitations' },
    ],
  },
  {
    who: 'VP Global Sales · Series B B2B SaaS · US',
    title: 'Turning sales expertise into industry recognition.',
    text: 'Built credibility among sales professionals and helped create warmer conversations with potential customers.',
    growth: { from: { label: 'Start', value: 5700 }, to: { label: 'Month 13', value: 12651 } },
    figures: [
      { value: '3.7M', label: 'Impressions' },
      { value: '121%', label: 'Follower growth' },
      { value: '13 months', label: 'Partnership' },
    ],
  },
  {
    who: 'VP Customer Success · Series B B2B SaaS · US',
    title: 'Building a community of customer success professionals.',
    text: 'Developed content that led to industry recognition, consulting inquiries and mentorship opportunities.',
    growth: { from: { label: 'Start', value: 4000 }, to: { label: 'Month 10', value: 8709 } },
    figures: [
      { value: '1.85M', label: 'Impressions' },
      { value: '8,700+', label: 'Followers' },
      { value: '12+', label: 'Mentorship inquiries' },
    ],
  },
  {
    who: 'Founder · PR & Communications · US',
    title: 'Helping a communications expert share her own expertise.',
    text: "Research-led articles and media content that communicate the founder's perspectives and industry knowledge.",
  },
  {
    who: 'Authors & business leaders · India & US',
    title: 'Turning years of experience into books.',
    text: 'Helping authors develop their ideas, organise their research and communicate their knowledge through long-form writing.',
    figures: [{ value: '4 books', label: 'Contributed to across India and the US' }],
  },
];
