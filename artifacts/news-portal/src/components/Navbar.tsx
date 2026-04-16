import { Link, useLocation } from "wouter";
import { Search, Menu, X, TrendingUp, PlusCircle, LayoutGrid, Home } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Categories", path: "/categories", icon: LayoutGrid },
    { name: "Analytics", path: "/analytics", icon: TrendingUp },
    { name: "Add Article", path: "/add-article", icon: PlusCircle },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass-panel border-b-0 border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-red-800 flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
              <span className="text-white font-bold text-xl tracking-tighter">N</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              <span className="text-primary">News</span>
              <span className="text-white">Portal</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location === link.path;
              return (
                <Link 
                  key={link.path} 
                  href={link.path}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2
                    ${isActive 
                      ? "bg-white/10 text-white" 
                      : "text-muted-foreground hover:text-white hover:bg-white/5"}
                  `}
                >
                  <link.icon className={`w-4 h-4 ${isActive ? "text-primary" : ""}`} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-muted-foreground hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = location === link.path;
                return (
                  <Link 
                    key={link.path} 
                    href={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 flex items-center gap-3
                      ${isActive 
                        ? "bg-primary/10 text-white border border-primary/20" 
                        : "text-muted-foreground hover:text-white hover:bg-white/5"}
                    `}
                  >
                    <link.icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
