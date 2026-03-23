import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient();

const niches = ["AI & Tech", "Career", "Startups", "Leadership", "Marketing", "Sales", "Product", "Productivity", "Finance", "Health & Wellness"];
const languages = ["en"];
const hookTypes = ["Personal Story", "Bold Statement", "Question", "Number/Stat", "Controversial Take", "List Teaser", "Curiosity Gap", "How-to"];
const formats = ["List", "Story", "Framework", "Opinion", "How-to", "Case Study", "Thread"];

const firstNames = ["Sarah", "Alex", "Maria", "David", "Emily", "James", "Lisa", "Mike", "Rachel", "Tom", "Nina", "Chris", "Priya", "Ryan", "Olivia", "Daniel", "Sofia", "Kevin", "Anna", "Mark"];
const lastNames = ["Johnson", "Chen", "Garcia", "Kim", "Brown", "Wilson", "Park", "Davis", "Martinez", "Lee", "Patel", "Anderson", "Taylor", "Thomas", "White", "Harris", "Clark", "Lewis", "Robinson", "Walker"];
const companies = ["TechCorp", "StartupXYZ", "GrowthCo", "InnovateLabs", "ScaleUp Inc", "DataFlow", "CloudNine", "MindShift", "NextLevel", "Visionary Co"];
const titles = ["CEO", "VP Marketing", "Founder", "CTO", "Head of Product", "Director of Engineering", "Leadership Coach", "Sales Director", "Growth Lead", "AI/ML Engineer", "Content Strategist", "Startup Advisor"];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const postTemplates = [
  (name: string) => `I got rejected from ${randomBetween(10, 50)} jobs in ${randomBetween(2018, 2023)}.\n\nToday, I lead a team of ${randomBetween(10, 50)}.\n\nHere's what nobody tells you about rejection:\n\n1. Every 'no' refines your pitch\n2. Rejection builds resilience\n3. The right 'yes' is worth 100 'no's\n4. Your worst moments become your best stories\n5. Persistence is the ultimate superpower\n\nDon't let rejection define you.\nLet it refine you.`,
  (name: string) => `Stop building features.\nStart solving problems.\n\nThe best product strategy I've ever seen:\n\n→ Talk to 100 customers\n→ Find the pattern\n→ Build the simplest solution\n→ Ship in 2 weeks\n→ Measure what matters\n→ Repeat\n\nFeatures don't win markets.\nSolutions do.`,
  (name: string) => `I spent ${randomBetween(100, 1000)} hours studying ${randomFrom(["AI tools", "sales psychology", "leadership", "marketing", "product management"])} this year.\n\nHere are the ${randomBetween(5, 10)} key lessons:\n\n1. Start before you're ready\n2. Consistency beats talent\n3. Learn from failures, not just wins\n4. Network is everything\n5. Simple beats complex every time\n\nWhich resonates most with you?`,
  (name: string) => `Unpopular opinion:\n\n${randomFrom(["Remote work isn't for everyone", "Most meetings are a waste of time", "Hustle culture is toxic", "College degrees are overrated", "AI won't replace you, but someone using AI will"])}.\n\nHere's why I believe this:\n\nAfter ${randomBetween(5, 15)} years in the industry, I've seen the pattern repeat.\n\nThe people who succeed aren't the ones following trends.\nThey're the ones thinking critically.\n\nAgree or disagree?`,
  (name: string) => `The most successful people I know share one trait:\n\nThey ${randomFrom(["listen more than they speak", "ask better questions", "take massive action", "learn continuously", "build genuine relationships"])}.\n\nIn a world obsessed with shortcuts,\nthe fundamentals still win.\n\n✅ Show up consistently\n✅ Add value first\n✅ Stay curious\n✅ Be patient\n✅ Keep learning\n\nSuccess is simple. Not easy.`,
  (name: string) => `I made $0 in my first year of ${randomFrom(["freelancing", "entrepreneurship", "consulting", "content creation"])}.\n\nYear 2: $${randomBetween(20, 80)}K\nYear 3: $${randomBetween(100, 300)}K\nYear 4: $${randomBetween(300, 800)}K\n\nThe difference? I stopped:\n\n❌ Chasing every opportunity\n❌ Saying yes to everything\n❌ Working without a system\n❌ Ignoring my network\n\nAnd started:\n\n✅ Focusing on my niche\n✅ Building in public\n✅ Creating systems\n✅ Nurturing relationships`,
  (name: string) => `${randomBetween(5, 12)} frameworks that changed how I think about ${randomFrom(["growth", "leadership", "marketing", "sales", "product"])}:\n\n1. The 80/20 Rule — Focus on what moves the needle\n2. First Principles — Question everything\n3. Compounding — Small daily improvements\n4. Inversion — Think about what to avoid\n5. Systems Thinking — Build processes, not goals\n\nSave this for later. ♻️`,
  (name: string) => `Hot take: ${randomFrom(["Most roadmaps are fiction", "Your competition isn't who you think", "The best marketing is a great product", "Culture eats strategy for breakfast", "Data without action is just trivia"])}.\n\nInstead of planning ${randomBetween(6, 12)} months ahead,\ntry planning ${randomBetween(4, 12)} weeks.\n\nShip faster.\nLearn faster.\nWin faster.`,
  (name: string) => `My morning routine that 10x'd my productivity:\n\n5:00 AM — Wake up, no phone\n5:15 AM — 20 min meditation\n5:35 AM — Journal 3 priorities\n6:00 AM — Deep work block\n8:00 AM — Exercise\n9:00 AM — Start meetings\n\nThe secret isn't the routine.\nIt's the consistency.\n\nWhat's your morning routine?`,
  (name: string) => `The #1 mistake I see in ${randomFrom(["hiring", "marketing", "sales", "leadership", "product development"])}:\n\nOptimizing for speed instead of quality.\n\nEvery time I've taken a shortcut,\nit cost me 10x more to fix later.\n\nSlow down to speed up.\nDo it right the first time.\nBuild on solid foundations.\n\nYour future self will thank you.`,
];

async function main() {
  console.log("Seeding database...");

  // Create 500+ viral posts
  const viralPosts = [];
  for (let i = 0; i < 520; i++) {
    const firstName = randomFrom(firstNames);
    const lastName = randomFrom(lastNames);
    const template = randomFrom(postTemplates);
    const name = `${firstName} ${lastName}`;

    viralPosts.push({
      linkedinAuthorName: name,
      linkedinAuthorHeadline: `${randomFrom(titles)} @ ${randomFrom(companies)}`,
      content: template(name),
      likes: randomBetween(500, 50000),
      comments: randomBetween(50, 2000),
      reposts: randomBetween(100, 10000),
      impressions: randomBetween(10000, 500000),
      postedAt: new Date(Date.now() - randomBetween(1, 365) * 86400000),
      niche: randomFrom(niches),
      language: randomFrom(languages),
      hookType: randomFrom(hookTypes),
      format: randomFrom(formats),
    });
  }

  await prisma.viralPost.createMany({ data: viralPosts });
  console.log(`Created ${viralPosts.length} viral posts`);

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
