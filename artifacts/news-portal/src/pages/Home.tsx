import { useState } from "react";
import { useLocation } from "wouter";
import { Search, Filter, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useListArticles, useListCategories } from "@workspace/api-client-react";
import { useDebounce } from "@/hooks/use-debounce";
import { ArticleCard } from "@/components/ArticleCard";

export default function Home() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const urlCategory = searchParams.get("category") || undefined;
  
  const [searchTerm, setSearchToken] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(urlCategory);

  const { data, isLoading, isError } = useListArticles({
    category: selectedCategory,
    search: debouncedSearch || undefined,
    page,
    limit: 6
  });

  const { data: categoriesData } = useListCategories();

  const handleCategorySelect = (cat?: string) => {
    setSelectedCategory(cat);
    setPage(1); // Reset to page 1 on filter
    
    // Update URL without reload to make it shareable
    const newUrl = new URL(window.location.href);
    if (cat) {
      newUrl.searchParams.set("category", cat);
    } else {
      newUrl.searchParams.delete("category");
    }
    window.history.pushState({}, "", newUrl.toString());
  };

  const heroBgUrl = `${import.meta.env.BASE_URL}images/hero-bg.png`;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBgUrl} 
            alt="News Network Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Live & Breaking
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              Stay Updated with the <br className="hidden md:block" />
              <span className="text-gradient">Latest News</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Discover breaking stories, in-depth analysis, and exclusive insights from around the globe. Your premium source for truth.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search articles by title..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchToken(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 shadow-xl backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        
        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            <button
              onClick={() => handleCategorySelect(undefined)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategory 
                  ? "bg-white text-black shadow-lg shadow-white/10" 
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white border border-white/5"
              }`}
            >
              All News
            </button>
            {categoriesData?.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat 
                    ? "bg-primary text-white shadow-lg shadow-primary/20 border-transparent" 
                    : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white border border-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
            <Filter className="w-4 h-4" />
            <span>Showing {data?.articles.length || 0} articles</span>
          </div>
        </div>

        {/* Results Grid */}
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center text-muted-foreground">
            <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
            <p>Loading latest stories...</p>
          </div>
        ) : isError ? (
          <div className="py-20 text-center text-destructive">
            <p className="text-xl font-semibold">Failed to load articles.</p>
            <p className="text-sm mt-2">Please try refreshing the page.</p>
          </div>
        ) : data?.articles.length === 0 ? (
          <div className="py-32 text-center border border-white/5 rounded-3xl bg-white/5 border-dashed">
            <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-2xl font-bold text-white mb-2">No articles found</h3>
            <p className="text-muted-foreground">
              We couldn't find any news matching your criteria. Try adjusting your search or category.
            </p>
            <button 
              onClick={() => { setSearchToken(""); handleCategorySelect(undefined); }}
              className="mt-6 px-6 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data?.articles.map((article, idx) => (
                <ArticleCard key={article.id} article={article} index={idx} />
              ))}
            </div>

            {/* Pagination */}
            {data && data.totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-4">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-3 rounded-xl bg-card border border-white/10 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Page <span className="text-white text-base">{page}</span> of <span className="text-white text-base">{data.totalPages}</span>
                  </span>
                </div>
                <button
                  onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
                  disabled={page === data.totalPages}
                  className="p-3 rounded-xl bg-card border border-white/10 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
