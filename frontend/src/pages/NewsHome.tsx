import { useState, useEffect } from "react";
import NewsNavbar from "@/components/news/NewsNavbar";
import CategoryTabs from "@/components/news/CategoryTabs";
import NewsCard, { type NewsArticle } from "@/components/news/NewsCard";
import NewsCardSkeleton from "@/components/news/NewsCardSkeleton";
import { Newspaper, TrendingUp, Zap, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const scopes = ["All", "Local", "National", "International"];

const NewsHome = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedScope, setSelectedScope] = useState("All");
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const { toast } = useToast();

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8012/news?t=${new Date().getTime()}`);
      if (!response.ok) throw new Error("Failed to fetch news");
      const data = await response.json();
      setArticles(data.articles || []);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error fetching news",
        description: "Could not connect to the backend server. Make sure it is running on port 8012.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const filtered = articles.filter((a) => {
    const matchCategory = selectedCategory === "All" || a.category === selectedCategory;
    const matchScope = selectedScope === "All" || a.scope === selectedScope;
    return matchCategory && matchScope;
  });

  const dynamicCategories = ["All", ...Array.from(new Set(articles.map(a => a.category).filter(Boolean)))];

  return (
    <div className="min-h-screen bg-background">
      <NewsNavbar />

      <main className="container mx-auto px-4 pt-24 pb-16">
        {/* Hero section */}
        <section className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">AI-Powered Summaries</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
              <span className="gradient-text">Smart News Digest</span>
            </h1>
            <p className="text-muted-foreground max-w-lg">
              Stay informed with concise, AI-generated summaries of the latest news. Browse by category, read key insights, or listen on the go.
            </p>
          </div>
          
          <Button 
            onClick={fetchNews} 
            disabled={loading}
            className="shrink-0 gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh News
          </Button>
        </section>

        {/* Trending bar */}
        <section className="mb-8 p-4 rounded-xl bg-secondary/40 border border-border/40 flex items-center gap-3">
          <TrendingUp className="w-4 h-4 text-primary shrink-0" />
          <span className="text-xs font-semibold text-primary uppercase tracking-wider shrink-0">Trending</span>
          <div className="overflow-hidden">
            <p className="text-sm text-muted-foreground truncate">
              {articles.slice(0, 3).map(a => a.title).join(" • ") || "Fetching latest trends..."}
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-8 space-y-4">
          <div>
            <span className="text-xs text-muted-foreground font-medium mb-2 block uppercase tracking-wider">Category</span>
            <CategoryTabs
              categories={dynamicCategories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>
          <div>
            <span className="text-xs text-muted-foreground font-medium mb-2 block uppercase tracking-wider">Scope</span>
            <CategoryTabs
              categories={scopes}
              selected={selectedScope}
              onSelect={setSelectedScope}
            />
          </div>
        </section>

        {/* Results count */}
        {!loading && (
          <div className="flex items-center gap-2 mb-6">
            <Newspaper className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {filtered.length} article{filtered.length !== 1 ? "s" : ""}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            </span>
          </div>
        )}

        {/* News grid */}
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
            : filtered.map((article) => <NewsCard key={article.id} article={article} />)
          }
        </section>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <Newspaper className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">No articles found in this category.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8 text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Newspaper className="w-4 h-4 text-primary" />
            <span className="font-semibold text-xs tracking-wider gradient-text">Smart News Digest</span>
          </div>
          <p>© 2026 Smart News Digest. AI-powered news at your fingertips.</p>
        </div>
      </footer>
    </div>
  );
};

export default NewsHome;
