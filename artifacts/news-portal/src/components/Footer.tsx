import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-card py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg tracking-tighter">N</span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-primary">News</span>
              <span className="text-white">Portal</span>
            </span>
          </div>
          
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
            <Link href="/analytics" className="hover:text-white transition-colors">Analytics</Link>
            <Link href="/add-article" className="hover:text-white transition-colors">Submit Story</Link>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NewsPortal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
