import { Link } from "wouter";
import { format } from "date-fns";
import { Eye, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Article } from "@workspace/api-client-react";

interface ArticleCardProps {
  article: Article;
  index: number;
}

export function ArticleCard({ article, index }: ArticleCardProps) {
  const publishedDate = new Date(article.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative flex flex-col bg-card rounded-2xl border border-white/5 overflow-hidden hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
    >
      <div className="relative h-56 w-full overflow-hidden">
        {/* Placeholder gradient if image fails, but we assume imageUrl is valid */}
        <div className="absolute inset-0 bg-secondary" />
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground bg-accent rounded-full shadow-lg">
            {article.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3 font-medium">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{format(publishedDate, "MMM d, yyyy")}</span>
          </div>
          <div className="flex items-center gap-1.5 text-accent">
            <Eye className="w-3.5 h-3.5" />
            <span>{article.views.toLocaleString()}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-300">
          {article.title}
        </h3>
        
        <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
          {article.description}
        </p>

        <Link 
          href={`/article/${article.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white group/btn"
        >
          <span className="relative">
            Read Full Article
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover/btn:w-full" />
          </span>
          <ArrowRight className="w-4 h-4 text-primary group-hover/btn:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  );
}
