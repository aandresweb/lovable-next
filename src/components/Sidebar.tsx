import { Calendar, Star, Bookmark, MessageCircle, Mail, Users2, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const recentArticles = [
  {
    title: "El Poder de la Oración en Tiempos Difíciles",
    date: "Hace 2 días",
    category: "Oración",
    imageUrl: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=80&h=60&fit=crop"
  },
  {
    title: "Cómo Encontrar Paz en la Palabra de Dios",
    date: "Hace 5 días",
    category: "Biblia",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=80&h=60&fit=crop"
  },
  {
    title: "Vivir en Comunidad Cristiana",
    date: "Hace 1 semana",
    category: "Comunidad",
    imageUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=80&h=60&fit=crop"
  },
];

const popularTopics = [
  { name: "Oración", count: 24 },
  { name: "Biblia", count: 18 },
  { name: "Fe", count: 15 },
  { name: "Esperanza", count: 12 },
  { name: "Amor", count: 10 },
];

export function Sidebar() {
  return (
    <aside className="w-80 space-y-6">
      {/* Versículo del Día */}
      <Card className="article-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <BookOpen className="h-5 w-5 text-primary" />
            Versículo del Día
          </CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="text-article italic text-muted-foreground mb-3 leading-relaxed">
            "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, 
            pensamientos de paz, y no de mal, para daros el fin que esperáis."
          </blockquote>
          <cite className="text-sm font-medium text-primary">— Jeremías 29:11</cite>
        </CardContent>
      </Card>

      {/* Artículos Recientes */}
      <Card className="article-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Clock className="h-5 w-5 text-primary" />
            Artículos Recientes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentArticles.map((article, index) => (
            <div key={index} className="flex items-center gap-3 group cursor-pointer">
              <div className="w-16 h-12 rounded-md overflow-hidden flex-shrink-0">
                <img 
                  src={article.imageUrl} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium leading-relaxed group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h4>
                <div className="flex items-center justify-between mt-1">
                  <Badge variant="secondary" className="text-xs">
                    {article.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Temas Populares */}
      <Card className="article-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Star className="h-5 w-5 text-primary" />
            Temas Populares
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {popularTopics.map((topic, index) => (
              <Badge
                key={index}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {topic.name} ({topic.count})
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter */}
      <Card className="article-card bg-gradient-card border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Mail className="h-5 w-5 text-primary" />
            Boletín Semanal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            Recibe reflexiones e inspiración cristiana directamente en tu correo cada semana.
          </p>
          <Button className="w-full btn-hero">
            Suscribirse
          </Button>
        </CardContent>
      </Card>

      {/* Espacio Publicitario 1 */}
      <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="aspect-square bg-muted/50 rounded-lg flex items-center justify-center mb-4">
          <span className="text-muted-foreground text-sm">Espacio Publicitario</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Anunciate aquí
        </p>
      </Card>

      {/* Comunidad */}
      <Card className="article-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users2 className="h-5 w-5 text-primary" />
            Únete a la Comunidad
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
            <MessageCircle className="h-4 w-4 text-primary" />
            <div>
              <p className="text-sm font-medium">Foro de Discusión</p>
              <p className="text-xs text-muted-foreground">Comparte y aprende</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
            <Calendar className="h-4 w-4 text-primary" />
            <div>
              <p className="text-sm font-medium">Eventos</p>
              <p className="text-xs text-muted-foreground">Estudios bíblicos</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Espacio Publicitario 2 */}
      <Card className="p-6 text-center bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
        <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center mb-4">
          <span className="text-muted-foreground text-sm">Banner Publicitario</span>
        </div>
        <p className="text-xs text-muted-foreground">
          320x240 - Anunciate aquí
        </p>
      </Card>
    </aside>
  );
}

function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}