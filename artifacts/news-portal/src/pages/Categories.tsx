import { Link } from "wouter";
import { motion } from "framer-motion";
import { LayoutGrid, ArrowRight, Activity, Heart, Briefcase, MonitorPlay, FlaskConical, Trophy } from "lucide-react";
import { useListCategories } from "@workspace/api-client-react";

export default function Categories() {
  const { data, isLoading } = useListCategories();

  const getIconForCategory = (cat: string) => {
    switch(cat.toLowerCase()) {
      case 'technology': return <MonitorPlay className="w-8 h-8" />;
      case 'sports': return <Trophy className="w-8 h-8" />;
      case 'business': return <Briefcase className="w-8 h-8" />;
      case 'health': return <Heart className="w-8 h-8" />;
      case 'entertainment': return <Activity className="w-8 h-8" />;
      case 'science': return <FlaskConical className="w-8 h-8" />;
      default: return <LayoutGrid className="w-8 h-8" />;
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Browse Topics</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Dive deep into specific subjects. Select a category below to filter our entire news database.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="h-40 bg-card rounded-2xl border border-white/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.categories.map((category, idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
            >
              <Link 
                href={`/?category=${encodeURIComponent(category)}`}
                className="group block p-8 bg-card rounded-3xl border border-white/5 hover:border-primary/50 hover:bg-white/5 transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative background glow */}
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full group-hover:bg-primary/30 transition-colors" />
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                    {getIconForCategory(category)}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">{category}</h3>
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
