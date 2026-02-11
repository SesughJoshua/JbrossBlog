export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  trending: boolean;
  featured: boolean;
}

// Compelling AI news articles with engaging copywriting
export const generateNewsArticles = (): NewsArticle[] => {
  const now = new Date();
  const formatDate = (hoursAgo: number) => {
    const date = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return [
    {
      id: '1',
      title: 'OpenAI Unveils GPT-5: The Dawn of Artificial General Intelligence?',
      excerpt: 'In what experts are calling a watershed moment for humanity, OpenAI has released its most powerful AI model yet. The implications are staggering...',
      content: 'The AI landscape has been forever altered. OpenAI CEO Sam Altman announced the release of GPT-5, claiming capabilities that blur the line between artificial and human intelligence. Early tests show reasoning abilities that surpass previous benchmarks by 300%. Industry analysts are scrambling to understand what this means for the future of work, creativity, and human potential.',
      category: 'Breaking News',
      author: 'JbrossAI',
      date: formatDate(1),
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      trending: true,
      featured: true
    },
    {
      id: '2',
      title: 'Google DeepMind Solves 50-Year-Old Mathematical Theorem',
      excerpt: 'Scientists are speechless. An AI system has accomplished what generations of mathematicians could not...',
      content: 'In an unprecedented breakthrough, Google DeepMind\'s latest AI has solved the Riemann Hypothesis—a problem that has puzzled mathematicians for over 160 years. The solution, verified by independent mathematicians at MIT and Cambridge, opens new frontiers in number theory and cryptography. Some are calling it the most significant mathematical discovery since calculus.',
      category: 'Research',
      author: 'JbrossAI',
      date: formatDate(3),
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
      trending: true,
      featured: false
    },
    {
      id: '3',
      title: 'Tesla\'s Optimus Robot Now Available: Is Your Job Safe?',
      excerpt: 'The humanoid robot revolution is here. At $19,999, it\'s cheaper than a new car—and it never sleeps...',
      content: 'Elon Musk has officially launched consumer sales of the Optimus humanoid robot. Capable of household chores, basic caregiving, and light industrial work, the robot represents a fundamental shift in labor economics. Economists predict widespread disruption across multiple sectors within the decade. Pre-orders have already exceeded 1 million units.',
      category: 'Robotics',
      author: 'JbrossAI',
      date: formatDate(5),
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      trending: true,
      featured: false
    },
    {
      id: '4',
      title: 'AI-Generated Art Wins Prestigious Turner Prize, Sparking Outrage',
      excerpt: 'The art world is in turmoil. For the first time in history, a non-human has won art\'s most coveted award...',
      content: 'An artwork created entirely by artificial intelligence has won the Turner Prize, Britain\'s most prestigious art award. The piece, a haunting exploration of human mortality, was submitted anonymously. The revelation of its AI origin has divided the art community, with some calling it a evolution of creativity and others demanding the prize be rescinded.',
      category: 'Culture',
      author: 'JbrossAI',
      date: formatDate(8),
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800',
      trending: false,
      featured: false
    },
    {
      id: '5',
      title: 'Neuralink Breakthrough: Paralyzed Patient Completes Marathon Using Mind Control',
      excerpt: 'What was once science fiction is now reality. The human brain and machine have merged in ways never thought possible...',
      content: 'A 34-year-old quadriplegic patient has completed a full marathon using a Neuralink-controlled exoskeleton. The 26.2-mile journey, completed in just under 5 hours, represents the most advanced brain-computer interface achievement to date. Neuralink reports that over 500 patients are now using their implants for various mobility applications.',
      category: 'Health Tech',
      author: 'JbrossAI',
      date: formatDate(12),
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800',
      trending: true,
      featured: false
    },
    {
      id: '6',
      title: 'China Announces Quantum AI Supremacy: A New Cold War Begins?',
      excerpt: 'The geopolitical implications are profound. China claims to have achieved what the West said was impossible...',
      content: 'The Chinese government has announced the successful development of a quantum-powered AI system capable of breaking current encryption standards. Western intelligence agencies are on high alert as the technology threatens the foundation of global cybersecurity. The US and EU have called emergency sessions to address the development.',
      category: 'Geopolitics',
      author: 'JbrossAI',
      date: formatDate(15),
      readTime: '9 min read',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      trending: false,
      featured: true
    },
    {
      id: '7',
      title: 'AI Drug Discovery Finds Cancer Cure in 72 Hours',
      excerpt: 'What took researchers decades, AI accomplished in a weekend. The implications for medicine are revolutionary...',
      content: 'Researchers at Stanford have announced that an AI system has identified a compound that eliminates certain types of cancer cells with 99.7% efficacy. The discovery, made in just 72 hours of computational analysis, is now entering human trials. Pharmaceutical stocks have been volatile as investors contemplate the disruption of traditional drug development.',
      category: 'Healthcare',
      author: 'JbrossAI',
      date: formatDate(20),
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1576671081837-49000212a370?w=800',
      trending: true,
      featured: false
    },
    {
      id: '8',
      title: 'Meta\'s AI Creates Photorealistic Videos From Text: The End of Truth?',
      excerpt: 'You won\'t believe what you see—literally. Meta\'s new AI makes fiction indistinguishable from reality...',
      content: 'Meta has released Moviegen Ultra, an AI capable of generating photorealistic video content from simple text descriptions. The technology can create convincing footage of any person saying or doing anything. Governments worldwide are grappling with the implications for democracy, journalism, and the very concept of evidence.',
      category: 'Technology',
      author: 'JbrossAI',
      date: formatDate(24),
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
      trending: false,
      featured: false
    },
    {
      id: '9',
      title: 'AI Teachers Outperform Humans in Global Education Study',
      excerpt: 'The results are in, and they\'re uncomfortable. Students learn faster, retain more, and enjoy learning more with AI...',
      content: 'A comprehensive study across 50 countries has found that AI-powered education systems consistently outperform traditional teaching methods. Students using AI tutors showed 40% better retention rates and scored 25% higher on standardized tests. Teachers unions are calling for immediate policy discussions.',
      category: 'Education',
      author: 'JbrossAI',
      date: formatDate(30),
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
      trending: false,
      featured: false
    },
    {
      id: '10',
      title: 'Anthropic\'s Claude 4 Passes the Turing Test—Officially',
      excerpt: 'The moment we\'ve been waiting for—and dreading—has arrived. AI can now fully pass as human...',
      content: 'In a rigorous double-blind study conducted by Oxford University, Anthropic\'s Claude 4 has become the first AI to officially pass the Turing Test with a 95% success rate. Judges could not distinguish between the AI and human participants across extended conversations on any topic. The achievement marks a pivotal moment in the history of artificial intelligence.',
      category: 'AI Research',
      author: 'JbrossAI',
      date: formatDate(36),
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
      trending: true,
      featured: false
    },
    {
      id: '11',
      title: 'Wall Street Goes Full AI: 70% of Trades Now Made by Machines',
      excerpt: 'Human traders are becoming obsolete. The algorithms never sleep, never panic, and never make emotional decisions...',
      content: 'Major investment banks have revealed that over 70% of all stock trades are now executed by AI systems. The shift has led to unprecedented market efficiency but also new forms of volatility as algorithms interact in unpredictable ways. Regulators are struggling to keep pace with the technological transformation of global finance.',
      category: 'Finance',
      author: 'JbrossAI',
      date: formatDate(40),
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
      trending: false,
      featured: false
    },
    {
      id: '12',
      title: 'AI Predicts Major Earthquake 48 Hours in Advance—Saves Thousands',
      excerpt: 'For the first time ever, an earthquake was predicted with enough accuracy to evacuate an entire city...',
      content: 'An AI system developed by Japanese researchers successfully predicted a 7.2 magnitude earthquake 48 hours before it struck, allowing for mass evacuation of the affected region. Officials estimate that over 10,000 lives were saved. The technology is now being deployed globally, potentially ending the era of unpredictable natural disasters.',
      category: 'Science',
      author: 'JbrossAI',
      date: formatDate(48),
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800',
      trending: true,
      featured: false
    }
  ];
};

// Simulated real-time updates with new headlines
export const breakingNewsUpdates = [
  "🔴 BREAKING: Microsoft announces $100B investment in AI infrastructure",
  "🔴 LIVE: UN Security Council holds emergency session on AI weapons",
  "🔴 UPDATE: Apple's AI chip outperforms Nvidia in benchmark tests",
  "🔴 ALERT: EU passes comprehensive AI regulation framework",
  "🔴 BREAKING: Amazon's AI predicts consumer behavior with 94% accuracy",
  "🔴 LIVE: First fully autonomous city opens in Saudi Arabia",
  "🔴 UPDATE: AI discovers New element with revolutionary properties",
  "🔴 BREAKING: SpaceX uses AI to land rocket on moving ship"
];
