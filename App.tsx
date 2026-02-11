import { useState, useEffect, useCallback } from 'react';
import { generateNewsArticles, breakingNewsUpdates, type NewsArticle } from './data/newsData';

// Header Component
function Header({ lastUpdate }: { lastUpdate: Date }) {
  const [currentBreaking, setCurrentBreaking] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBreaking((prev) => (prev + 1) % breakingNewsUpdates.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-yellow-500/30">
      {/* Breaking News Ticker */}
      <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <span className="flex items-center gap-2 font-semibold text-black text-sm whitespace-nowrap">
            <span className="w-2 h-2 bg-red-600 rounded-full live-indicator"></span>
            LIVE
          </span>
          <div className="overflow-hidden flex-1">
            <p className="text-black font-medium text-sm animate-pulse">
              {breakingNewsUpdates[currentBreaking]}
            </p>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center neon-box">
              <span className="font-orbitron font-bold text-black text-xl">J</span>
            </div>
            <div>
              <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-gold-gradient neon-glow">
                JbrossAI News
              </h1>
              <p className="text-yellow-500/70 text-xs">Your Source for AI Intelligence</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex gap-6">
              {['Home', 'Research', 'Technology', 'Opinion', 'Podcast'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-300 hover:text-yellow-400 transition-colors text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2 text-yellow-500/70 text-xs">
              <span className="w-2 h-2 bg-green-500 rounded-full pulse-glow"></span>
              Auto-update: {lastUpdate.toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// Hero Section with Author
function HeroSection() {
  // Using Google Drive direct link format
  const profileImageUrl = 'https://lh3.googleusercontent.com/d/1koFGxIg1Ht-Nwj2Iu3nshgkNewVG-t-Z';

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-transparent to-orange-900/20"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Author Image - Founder Profile */}
          <div className="relative">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden neon-border pulse-glow">
              <img
                src={profileImageUrl}
                alt="JbrossAI - Founder"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  // Fallback to alternative Google Drive format
                  const target = e.target as HTMLImageElement;
                  if (!target.dataset.fallbackAttempted) {
                    target.dataset.fallbackAttempted = 'true';
                    target.src = 'https://drive.google.com/thumbnail?id=1koFGxIg1Ht-Nwj2Iu3nshgkNewVG-t-Z&sz=w400';
                  }
                }}
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full px-4 py-2 text-black font-bold text-sm">
              Founder
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-400 text-sm font-medium mb-4 neon-border">
              🚀 The Future is Now
            </div>
            <h2 className="font-orbitron text-4xl md:text-6xl font-bold mb-6">
              <span className="text-gold-gradient neon-glow">Decoding AI</span>
              <br />
              <span className="text-white">For The World</span>
            </h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
              Welcome to the epicenter of artificial intelligence news. Where breakthrough discoveries meet 
              <span className="text-yellow-400 font-semibold"> compelling storytelling</span>. 
              Stay informed. Stay ahead. Stay human.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="gradient-gold text-black font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform neon-box">
                Subscribe Free
              </button>
              <button className="border border-yellow-500/50 text-yellow-400 px-8 py-3 rounded-full hover:bg-yellow-500/10 transition-colors">
                Latest Research
              </button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 mt-10 justify-center md:justify-start">
              {[
                { value: '2.5M+', label: 'Monthly Readers' },
                { value: '500+', label: 'AI Experts' },
                { value: '24/7', label: 'Live Coverage' }
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-orbitron text-2xl md:text-3xl font-bold text-yellow-400">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// News Card Component
function NewsCard({ article, featured = false }: { article: NewsArticle; featured?: boolean }) {
  return (
    <article 
      className={`bg-[#111118] rounded-2xl overflow-hidden card-hover neon-border ${
        featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      <div className={`relative ${featured ? 'h-64 md:h-80' : 'h-48'}`}>
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent"></div>
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-yellow-500/90 text-black text-xs font-bold rounded-full">
            {article.category}
          </span>
        </div>
        
        {/* Trending Badge */}
        {article.trending && (
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
              🔥 Trending
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className={`font-bold text-white mb-3 leading-tight hover:text-yellow-400 transition-colors cursor-pointer ${
          featured ? 'text-2xl md:text-3xl' : 'text-lg'
        }`}>
          {article.title}
        </h3>
        <p className={`text-gray-400 mb-4 ${featured ? 'text-base' : 'text-sm'} line-clamp-3`}>
          {article.excerpt}
        </p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">
              <span className="text-black font-bold text-xs">J</span>
            </div>
            <span className="text-gray-400">{article.author}</span>
          </div>
          <div className="flex items-center gap-4 text-gray-500">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

// Newsletter Section
function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-900/30 via-orange-900/20 to-yellow-900/30"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <div className="inline-block px-4 py-1 bg-yellow-500/20 rounded-full text-yellow-400 text-sm font-medium mb-4 neon-border">
          📬 Never Miss a Story
        </div>
        <h2 className="font-orbitron text-3xl md:text-5xl font-bold mb-6">
          <span className="text-gold-gradient neon-glow">Stay Ahead</span>
          <span className="text-white"> of the Curve</span>
        </h2>
        <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
          Join <span className="text-yellow-400 font-semibold">250,000+ visionaries</span> who receive 
          our daily AI briefing. Be the first to know about breakthroughs that will shape tomorrow.
        </p>
        
        {subscribed ? (
          <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-6 max-w-md mx-auto">
            <p className="text-green-400 font-semibold text-lg">🎉 Welcome to the future!</p>
            <p className="text-gray-300 mt-2">Check your inbox for your first AI briefing.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-[#111118] border border-yellow-500/30 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors"
              required
            />
            <button 
              type="submit"
              className="gradient-gold text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform neon-box whitespace-nowrap"
            >
              Subscribe Free
            </button>
          </form>
        )}
        
        <p className="text-gray-500 text-sm mt-4">
          No spam. Unsubscribe anytime. Your data is secure.
        </p>
      </div>
    </section>
  );
}

// Category Section
function CategorySection() {
  const categories = [
    { name: 'Research', icon: '🔬', count: 156 },
    { name: 'Robotics', icon: '🤖', count: 89 },
    { name: 'Healthcare', icon: '🏥', count: 124 },
    { name: 'Finance', icon: '💰', count: 98 },
    { name: 'Ethics', icon: '⚖️', count: 67 },
    { name: 'Startups', icon: '🚀', count: 203 },
  ];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-orbitron text-2xl font-bold text-white mb-8">
          <span className="text-gold-gradient">Explore</span> Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="bg-[#111118] rounded-xl p-6 text-center card-hover neon-border cursor-pointer"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="text-white font-semibold mb-1">{cat.name}</h3>
              <p className="text-yellow-500 text-sm">{cat.count} articles</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-yellow-500/20 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center">
                <span className="font-orbitron font-bold text-black text-lg">J</span>
              </div>
              <span className="font-orbitron text-xl font-bold text-gold-gradient">JbrossAI News</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-4">
              The world's most trusted source for AI news, research, and insights. 
              Empowering humans to understand and shape the future of intelligence.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'YouTube', 'Discord'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#111118] border border-yellow-500/30 flex items-center justify-center text-yellow-400 hover:bg-yellow-500/20 transition-colors"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About Us', 'Contact', 'Advertise', 'Careers', 'Press Kit'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {['AI Glossary', 'Research Papers', 'Podcast', 'Newsletter', 'API Access'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-yellow-500/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 JbrossAI News. All rights reserved. Powered by human curiosity and machine intelligence.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Terms</a>
            <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Update Timer Display
function UpdateTimer({ nextUpdate, isUpdating }: { nextUpdate: number; isUpdating: boolean }) {
  const minutes = Math.floor(nextUpdate / 60);
  const seconds = nextUpdate % 60;

  return (
    <div className="fixed bottom-4 right-4 bg-[#111118] border border-yellow-500/50 rounded-xl px-4 py-3 neon-box z-50">
      <div className="flex items-center gap-3">
        {isUpdating ? (
          <>
            <div className="w-3 h-3 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-yellow-400 text-sm font-medium">Fetching latest news...</span>
          </>
        ) : (
          <>
            <div className="w-2 h-2 bg-green-500 rounded-full pulse-glow"></div>
            <span className="text-gray-400 text-sm">
              Next update: <span className="text-yellow-400 font-mono">{minutes}:{seconds.toString().padStart(2, '0')}</span>
            </span>
          </>
        )}
      </div>
    </div>
  );
}

// Main App Component
export function App() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [nextUpdate, setNextUpdate] = useState(600); // 10 minutes in seconds
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateCount, setUpdateCount] = useState(0);

  // Fetch/Update news function
  const fetchNews = useCallback(async () => {
    setIsUpdating(true);
    
    // Simulate API fetch delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate fresh articles (simulating fetching from multiple sources)
    const newArticles = generateNewsArticles();
    
    // Shuffle and slightly modify to simulate updates
    const shuffled = [...newArticles].sort(() => Math.random() - 0.5);
    
    setArticles(shuffled);
    setLastUpdate(new Date());
    setNextUpdate(600);
    setIsUpdating(false);
    setUpdateCount(prev => prev + 1);
  }, []);

  // Initial load
  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  // Auto-update countdown and refresh
  useEffect(() => {
    const timer = setInterval(() => {
      setNextUpdate(prev => {
        if (prev <= 1) {
          fetchNews();
          return 600;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [fetchNews]);

  const featuredArticles = articles.filter(a => a.featured);
  const regularArticles = articles.filter(a => !a.featured);
  const trendingArticles = articles.filter(a => a.trending).slice(0, 5);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white scrollbar-gold">
      <Header lastUpdate={lastUpdate} />
      
      <main>
        <HeroSection />
        
        {/* Featured News */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-orbitron text-2xl font-bold">
                <span className="text-gold-gradient neon-glow">Featured</span>
                <span className="text-white"> Stories</span>
              </h2>
              <div className="flex items-center gap-2 text-yellow-500/70 text-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Updated {updateCount} {updateCount === 1 ? 'time' : 'times'} this session
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <NewsCard key={article.id} article={article} featured />
              ))}
              {regularArticles.slice(0, 4).map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* Trending Section */}
        <section className="py-12 bg-gradient-to-r from-yellow-900/10 via-[#0a0a0f] to-orange-900/10">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-orbitron text-2xl font-bold mb-8">
              <span className="text-white">🔥</span>
              <span className="text-gold-gradient"> Trending Now</span>
            </h2>
            
            <div className="grid gap-4">
              {trendingArticles.map((article, index) => (
                <div 
                  key={article.id}
                  className="bg-[#111118] rounded-xl p-4 flex items-center gap-6 card-hover neon-border cursor-pointer"
                >
                  <div className="font-orbitron text-3xl font-bold text-yellow-500/30 w-12">
                    {(index + 1).toString().padStart(2, '0')}
                  </div>
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-20 h-20 rounded-lg object-cover hidden sm:block"
                  />
                  <div className="flex-1">
                    <span className="text-yellow-400 text-xs font-medium">{article.category}</span>
                    <h3 className="text-white font-semibold hover:text-yellow-400 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{article.readTime}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CategorySection />
        
        {/* More Articles Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="font-orbitron text-2xl font-bold mb-8">
              <span className="text-gold-gradient">Latest</span>
              <span className="text-white"> Articles</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularArticles.slice(4).map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        <NewsletterSection />
      </main>
      
      <Footer />
      <UpdateTimer nextUpdate={nextUpdate} isUpdating={isUpdating} />
    </div>
  );
}
