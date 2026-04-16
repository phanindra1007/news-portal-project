import { useParams, Link } from "wouter";
import { format } from "date-fns";
import { ArrowLeft, Clock, Eye, Share2, Tag, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useGetArticle } from "@workspace/api-client-react";

export default function ArticleDetail() {
  const { id } = useParams();
  const articleId = parseInt(id || "0", 10);

  const { data: article, isLoading, isError } = useGetArticle(articleId, {
    query: {
      enabled: !isNaN(articleId) && articleId > 0,
      retry: false
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-muted-foreground">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-lg">Fetching article...</p>
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center text-center px-4">
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
          <span className="text-4xl">🗞️</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Article Not Found</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          The story you are looking for doesn't exist or has been removed.
        </p>
        <Link href="/" className="px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors">
          Return to Home
        </Link>
      </div>
    );
  }

  const publishedDate = new Date(article.createdAt);

  return (
    <article className="min-h-screen pb-20">
      {/* Hero Image Header */}
      <div className="relative w-full h-[60vh] lg:h-[70vh] min-h-[400px]">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/30" />
        
        <div className="absolute inset-0 flex items-end pb-12 pt-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to News
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <Link 
                  href={`/?category=${encodeURIComponent(article.category)}`}
                  className="px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-bold tracking-wide uppercase hover:scale-105 transition-transform"
                >
                  {article.category}
                </Link>
                <div className="flex items-center gap-4 text-sm text-white/80">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {format(publishedDate, "MMMM d, yyyy")}</span>
                  <span className="flex items-center gap-1.5 text-accent"><Eye className="w-4 h-4" /> {article.views.toLocaleString()} Views</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {/* Action Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-8 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-red-900 flex items-center justify-center">
                <span className="text-white font-bold">NP</span>
              </div>
              <div>
                <p className="text-white font-semibold">NewsPortal Editorial</p>
                <p className="text-sm text-muted-foreground">Official Staff Writer</p>
              </div>
            </div>
            
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                // In a real app we'd use a toast here
                alert('Link copied to clipboard!');
              }}
              className="p-3 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors tooltip-trigger"
              title="Share Article"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Article Body */}
          <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80 prose-img:rounded-xl">
            {article.description.split('\n').map((paragraph, i) => (
              paragraph.trim() ? <p key={i} className="text-gray-300 leading-relaxed text-lg mb-6">{paragraph}</p> : null
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-3">
            <Tag className="w-5 h-5 text-muted-foreground" />
            <span className="text-muted-foreground">Topics:</span>
            <Link href={`/?category=${encodeURIComponent(article.category)}`} className="text-primary hover:underline">
              {article.category}
            </Link>
          </div>
        </motion.div>
      </div>
    </article>
  );
}
