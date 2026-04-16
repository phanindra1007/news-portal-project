import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { TrendingUp, FileText, Eye, Crown, Loader2 } from "lucide-react";
import { useGetAnalytics } from "@workspace/api-client-react";
import { Link } from "wouter";

export default function Analytics() {
  const { data, isLoading, isError } = useGetAnalytics();

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-muted-foreground">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <p className="text-lg">Crunching the numbers...</p>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen pt-32 text-center">
        <p className="text-xl text-destructive font-semibold">Failed to load analytics.</p>
      </div>
    );
  }

  // Find max count for color scaling in chart
  const maxCount = Math.max(...data.categoryBreakdown.map(d => d.count), 1);

  return (
    <div className="min-h-screen pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 flex items-center gap-4">
        <div className="p-3 bg-primary/10 rounded-xl text-primary">
          <TrendingUp className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white">Platform Analytics</h1>
          <p className="text-muted-foreground mt-1">Real-time metrics and performance insights.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Stat Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl p-8 border border-white/5 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
          <div className="flex items-center gap-4 mb-4 text-muted-foreground">
            <FileText className="w-6 h-6 text-white" />
            <h3 className="font-semibold text-lg">Total Published Articles</h3>
          </div>
          <p className="text-5xl font-black text-white">{data.totalArticles.toLocaleString()}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-card rounded-3xl p-8 border border-white/5 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-3xl rounded-full" />
          <div className="flex items-center gap-4 mb-4 text-muted-foreground">
            <Eye className="w-6 h-6 text-accent" />
            <h3 className="font-semibold text-lg">Platform Total Views</h3>
          </div>
          <p className="text-5xl font-black text-white">{data.totalViews.toLocaleString()}</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-card rounded-3xl p-8 border border-white/5 shadow-xl"
        >
          <h3 className="text-xl font-bold text-white mb-8">Articles per Category</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.categoryBreakdown} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', color: 'white' }}
                />
                <Bar dataKey="count" radius={[6, 6, 6, 6]}>
                  {data.categoryBreakdown.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.count === maxCount ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.4)'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Most Viewed Article */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-primary/20 to-card rounded-3xl p-1 border border-primary/20 shadow-xl shadow-primary/10"
        >
          <div className="bg-card w-full h-full rounded-[22px] p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-6 text-accent">
              <Crown className="w-7 h-7" />
              <h3 className="font-bold text-lg text-white">Most Viewed Story</h3>
            </div>
            
            {data.mostViewedArticle ? (
              <div className="flex flex-col flex-grow">
                <div className="aspect-video w-full rounded-xl overflow-hidden mb-4 relative">
                  <img 
                    src={data.mostViewedArticle.imageUrl} 
                    alt="Trending" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-background/80 backdrop-blur px-2 py-1 rounded text-xs font-bold text-accent flex items-center gap-1">
                    <Eye className="w-3 h-3" /> {data.mostViewedArticle.views}
                  </div>
                </div>
                <h4 className="text-lg font-bold text-white line-clamp-2 mb-2 group-hover:text-primary">
                  {data.mostViewedArticle.title}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-grow">
                  {data.mostViewedArticle.description}
                </p>
                <Link 
                  href={`/article/${data.mostViewedArticle.id}`}
                  className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-center hover:bg-primary/90 transition-colors"
                >
                  Read Article
                </Link>
              </div>
            ) : (
              <p className="text-muted-foreground text-center my-auto py-10">No articles available yet.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
