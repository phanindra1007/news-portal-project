import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus, Loader2, Send } from "lucide-react";
import { useCreateArticle } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

// Schema matching the backend requirements
const articleSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(150, "Title is too long"),
  category: z.string().min(1, "Please select a category"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  imageUrl: z.string().url("Must be a valid image URL")
});

type ArticleFormValues = z.infer<typeof articleSchema>;

const CATEGORIES = ["Technology", "Sports", "Business", "Health", "Entertainment", "Science"];

export default function AddArticle() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { mutateAsync: createArticle, isPending } = useCreateArticle();

  const { register, handleSubmit, formState: { errors, isValid }, watch } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleSchema),
    mode: "onChange"
  });

  const previewImageUrl = watch("imageUrl");

  const onSubmit = async (data: ArticleFormValues) => {
    try {
      // The openapi spec defines CreateArticleInput exactly matching our schema
      const newArticle = await createArticle({ data });
      
      toast({
        title: "Success! Article Published",
        description: "Your news story is now live on the portal.",
        className: "bg-green-950 border-green-800 text-white"
      });
      
      // Navigate to the new article
      setLocation(`/article/${newArticle.id}`);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to publish",
        description: "An error occurred while communicating with the server."
      });
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-white mb-4">Submit a News Story</h1>
        <p className="text-muted-foreground text-lg">
          Share breaking news, insights, or updates with our global audience.
        </p>
      </div>

      <div className="bg-card border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-white">Headline / Title</label>
            <input
              {...register("title")}
              className={`w-full px-5 py-4 rounded-xl bg-background border ${errors.title ? 'border-destructive' : 'border-white/10'} text-white placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all`}
              placeholder="e.g. Revolutionary Quantum Computer Achieves Supremacy"
            />
            {errors.title && <p className="text-sm text-destructive mt-1">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-white">Category</label>
              <select
                {...register("category")}
                className={`w-full px-5 py-4 rounded-xl bg-background border ${errors.category ? 'border-destructive' : 'border-white/10'} text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none`}
              >
                <option value="">Select a category...</option>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="text-sm text-destructive mt-1">{errors.category.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-white">Featured Image URL</label>
              <input
                {...register("imageUrl")}
                className={`w-full px-5 py-4 rounded-xl bg-background border ${errors.imageUrl ? 'border-destructive' : 'border-white/10'} text-white placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all`}
                placeholder="https://example.com/image.jpg"
              />
              {errors.imageUrl && <p className="text-sm text-destructive mt-1">{errors.imageUrl.message}</p>}
            </div>
          </div>

          {/* Image Preview Area */}
          {previewImageUrl && !errors.imageUrl && (
            <div className="w-full h-48 md:h-64 rounded-xl border border-white/10 overflow-hidden bg-background relative group">
              <img 
                src={previewImageUrl} 
                alt="Preview" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="%23333" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';
                }}
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-medium flex items-center gap-2"><ImagePlus className="w-5 h-5"/> Image Preview</span>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-white">Article Content</label>
            <textarea
              {...register("description")}
              rows={8}
              className={`w-full px-5 py-4 rounded-xl bg-background border ${errors.description ? 'border-destructive' : 'border-white/10'} text-white placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none`}
              placeholder="Write the full story here..."
            />
            {errors.description && <p className="text-sm text-destructive mt-1">{errors.description.message}</p>}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={!isValid || isPending}
              className={`
                flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300
                ${isValid && !isPending
                  ? "bg-primary text-white hover:bg-primary/90 shadow-xl shadow-primary/20 hover:scale-[1.02]" 
                  : "bg-white/5 text-muted-foreground cursor-not-allowed"
                }
              `}
            >
              {isPending ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  Publish Article
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
