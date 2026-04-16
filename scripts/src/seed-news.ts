import { db } from "@workspace/db";
import { articlesTable } from "@workspace/db";

const articles = [
  {
    title: "AI Breakthrough: New Model Surpasses Human Performance in Reasoning Tasks",
    category: "Technology",
    description: "Researchers have unveiled a groundbreaking artificial intelligence model that demonstrates unprecedented reasoning capabilities, outperforming human experts in complex problem-solving scenarios across multiple domains.",
    imageUrl: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
  },
  {
    title: "World Cup Qualifier: National Team Secures Spot with Historic Victory",
    category: "Sports",
    description: "In a stunning display of teamwork and determination, the national football team secured their World Cup qualifier berth with a dramatic last-minute goal, sending fans into celebrations across the country.",
    imageUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80",
  },
  {
    title: "Global Markets Rally as Inflation Data Shows Promising Signs",
    category: "Business",
    description: "Stock markets around the world surged as new inflation data revealed a significant slowdown, fueling hopes that central banks may soon pivot toward rate cuts and stimulate economic growth.",
    imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  },
  {
    title: "Revolutionary Cancer Treatment Shows 90% Success Rate in Clinical Trials",
    category: "Health",
    description: "A novel immunotherapy treatment has shown remarkable results in Phase 3 clinical trials, achieving a 90% success rate in treating previously untreatable forms of aggressive cancer.",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
  },
  {
    title: "Blockbuster Film Shatters Box Office Records Globally",
    category: "Entertainment",
    description: "The highly anticipated superhero sequel has obliterated box office records in its opening weekend, grossing over $400 million worldwide and setting new benchmarks for Hollywood productions.",
    imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80",
  },
  {
    title: "Scientists Discover Potentially Habitable Exoplanet Just 12 Light-Years Away",
    category: "Science",
    description: "Astronomers have identified a rocky exoplanet in the habitable zone of a nearby star system, with conditions that could potentially support liquid water and possibly life as we know it.",
    imageUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80",
  },
  {
    title: "Quantum Computing Achieves New Milestone with 1000-Qubit Processor",
    category: "Technology",
    description: "Tech giant unveils a revolutionary 1000-qubit quantum processor that could accelerate drug discovery, optimize supply chains, and crack previously unsolvable encryption problems.",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
  },
  {
    title: "Major Trade Deal Signed Between Economic Powers",
    category: "Business",
    description: "Leaders from two of the world's largest economies have signed a landmark trade agreement expected to boost bilateral trade by $500 billion annually and create millions of jobs.",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  },
  {
    title: "Mental Health Crisis: New Study Reveals Alarming Youth Statistics",
    category: "Health",
    description: "A comprehensive global study has revealed a dramatic increase in anxiety and depression among teenagers, prompting urgent calls for expanded mental health services and school-based support programs.",
    imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
  },
  {
    title: "Grammy Awards: Surprise Wins Dominate This Year's Ceremony",
    category: "Entertainment",
    description: "The annual music awards show delivered plenty of surprises as emerging artists swept multiple categories, while veteran performers received honorary recognition for their lifetime contributions to music.",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
  },
  {
    title: "NASA Mars Mission Returns First Soil Samples to Earth",
    category: "Science",
    description: "In a historic moment for space exploration, NASA's Mars sample return mission has successfully brought back the first Martian soil samples, offering scientists an unprecedented opportunity to search for ancient life.",
    imageUrl: "https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=800&q=80",
  },
  {
    title: "Electric Vehicle Adoption Hits Record High as Prices Drop",
    category: "Technology",
    description: "Global electric vehicle sales have surpassed internal combustion engine vehicles for the first time in history, driven by falling battery costs and expanded charging infrastructure worldwide.",
    imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
  },
];

async function seed() {
  console.log("Seeding articles...");
  
  const existing = await db.select().from(articlesTable).limit(1);
  if (existing.length > 0) {
    console.log("Articles already exist, skipping seed.");
    process.exit(0);
  }

  await db.insert(articlesTable).values(articles);
  console.log(`Seeded ${articles.length} articles successfully.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
