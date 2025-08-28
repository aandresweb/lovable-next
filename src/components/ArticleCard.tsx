import { Calendar, User, ArrowRight, Heart, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  imageUrl?: string;
  slug: string;
  likes?: number;
  comments?: number;
}

export function ArticleCard({
  title,
  excerpt,
  author,
  date,
  category,
  readTime,
  imageUrl,
  slug,
  likes = 0,
  comments = 0,
}: ArticleCardProps) {
  return (
    <Card className="article-card group overflow-hidden">
      {imageUrl && (
        <div className="aspect-video overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className="text-xs font-medium">
            {category}
          </Badge>
          <span className="text-xs text-muted-foreground">{readTime}</span>
        </div>

        <Link href={`/articulo/${slug}`} className="group/title">
          <h3 className="text-xl font-bold leading-tight group-hover/title:text-primary transition-colors duration-200">
            {title}
          </h3>
        </Link>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-article text-muted-foreground line-clamp-3">
          {excerpt}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{date}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Heart className="h-3 w-3" />
                {likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                {comments}
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="group/btn hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              asChild
            >
              <Link href={`/articulo/${slug}`}>
                Leer más
                <ArrowRight className="h-3 w-3 ml-1 group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
