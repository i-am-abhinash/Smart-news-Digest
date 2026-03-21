import { useState, useEffect } from "react";
import NewsNavbar from "@/components/news/NewsNavbar";
import NewsCard, { type NewsArticle } from "@/components/news/NewsCard";
import { Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const SavedNews = () => {
  const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);

  useEffect(() => {
    const articles = JSON.parse(localStorage.getItem("saved_articles") || "[]");
    setSavedArticles(articles);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <NewsNavbar />
      <main className="container mx-auto px-4 pt-24 pb-16">
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <Bookmark className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Your Library</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-3">
            <span className="gradient-text">Saved Articles</span>
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Read your bookmarked articles offline anytime.
          </p>
        </section>

        {savedArticles.length === 0 ? (
          <div className="text-center py-20 flex flex-col items-center justify-center">
            <Bookmark className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground mb-6">You haven't saved any articles yet.</p>
            <Link to="/">
              <Button variant="outline">Browse News</Button>
            </Link>
          </div>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
};

export default SavedNews;
