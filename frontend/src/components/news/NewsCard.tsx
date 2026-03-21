import { Bookmark, BookmarkCheck, ExternalLink, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import AudioPlayer from "./AudioPlayer";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  date: string;
  category: string;
  scope?: string;
  imageUrl?: string;
  cluster?: number;
  url?: string;
  content?: string;
}

interface NewsCardProps {
  article: NewsArticle;
}

const NewsCard = ({ article }: NewsCardProps) => {
  const [saved, setSaved] = useState(() => {
    const savedArticles = JSON.parse(localStorage.getItem("saved_articles") || "[]");
    return savedArticles.some((a: NewsArticle) => a.id === article.id);
  });
  const [audioOpen, setAudioOpen] = useState(false);

  const toggleSave = () => {
    const savedArticles = JSON.parse(localStorage.getItem("saved_articles") || "[]");
    if (saved) {
      const newSaved = savedArticles.filter((a: NewsArticle) => a.id !== article.id);
      localStorage.setItem("saved_articles", JSON.stringify(newSaved));
      setSaved(false);
    } else {
      savedArticles.push(article);
      localStorage.setItem("saved_articles", JSON.stringify(savedArticles));
      setSaved(true);
    }
  };

  return (
    <article className="news-card overflow-hidden animate-slide-up bg-card flex flex-col h-full border border-border">
      {/* Optional image */}
      {article.imageUrl && (
        <div className="h-44 shrink-0 overflow-hidden relative">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      <div className="p-5 flex flex-col flex-1 space-y-3">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 rounded-full px-2.5 py-0.5">
            {article.category}
          </span>
          {article.scope && (
             <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-secondary-foreground bg-secondary border border-border rounded-full px-2.5 py-0.5">
               {article.scope}
             </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold leading-snug text-foreground line-clamp-2">
          {article.title}
        </h3>

        {/* Summary */}
        <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-4">
          {article.summary}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-auto pt-2">
          <span className="font-medium text-foreground/70">{article.source}</span>
          <span>•</span>
          <span>{article.date}</span>
        </div>

        {/* Audio player */}
        {audioOpen && (
          <div className="animate-fade-in pt-1">
            <AudioPlayer articleId={article.id} title={article.title} summary={article.summary} />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          {article.content ? (
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90">
                  Read More
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] max-h-[85vh] flex flex-col">
                <DialogHeader>
                  <DialogTitle className="text-xl leading-relaxed pr-6">{article.title}</DialogTitle>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 pb-2 border-b">
                    <span className="font-semibold text-primary">{article.category}</span>
                    <span>•</span>
                    <span className="font-medium text-foreground/70">{article.source}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-primary hover:underline flex items-center">
                      Source Link <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                </DialogHeader>
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4 text-sm leading-relaxed text-foreground/90 pb-6 whitespace-pre-line mt-4">
                    {article.content}
                  </div>
                </ScrollArea>
                <div className="pt-4 border-t mt-auto">
                  <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">Listen to Full Article</p>
                  <AudioPlayer articleId={`${article.id}_full`} title={article.title} summary={article.content} />
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            <Button size="sm" className="text-xs font-semibold bg-primary/50 text-primary-foreground cursor-not-allowed">
              Read More
            </Button>
          )}
          <button
            onClick={() => setAudioOpen(!audioOpen)}
            className="audio-btn"
          >
            <Volume2 className="w-3.5 h-3.5" />
            {audioOpen ? "Hide Audio" : "Play Audio"}
          </button>
          <button
            onClick={toggleSave}
            className="ml-auto p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-primary"
          >
            {saved ? (
              <BookmarkCheck className="w-4 h-4 text-primary" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;
