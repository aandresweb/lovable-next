import { ArticleCard } from "@/components/ArticleCard";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Sidebar } from "@/components/Sidebar";
import Image from "next/image";

const featuredArticles = [
  {
    title: "El Poder de la Oración en Tiempos Difíciles",
    excerpt:
      "Descubre cómo la oración puede transformar tu vida y fortalecer tu fe cuando enfrentas desafíos. Una guía práctica para desarrollar una vida de oración más profunda y significativa.",
    author: "Pastor Miguel Hernández",
    date: "15 de Enero, 2024",
    category: "Oración",
    readTime: "8 min de lectura",
    slug: "el-poder-de-la-oracion",
    likes: 47,
    comments: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=600&h=400&fit=crop",
  },
  {
    title: "Cómo Encontrar Paz en la Palabra de Dios",
    excerpt:
      "En un mundo lleno de ansiedad y preocupación, la Biblia nos ofrece verdadera paz. Aprende a meditar en las Escrituras y encontrar descanso para tu alma.",
    author: "Ana María González",
    date: "12 de Enero, 2024",
    category: "Biblia",
    readTime: "6 min de lectura",
    slug: "paz-en-la-palabra",
    likes: 32,
    comments: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop",
  },
  {
    title: "Vivir en Comunidad Cristiana: Unidos en Amor",
    excerpt:
      "La importancia de la comunión entre hermanos y cómo podemos edificarnos mutuamente en la fe. Reflexiones sobre el valor de la iglesia local.",
    author: "Dr. Carlos Ruiz",
    date: "8 de Enero, 2024",
    category: "Comunidad",
    readTime: "10 min de lectura",
    slug: "comunidad-cristiana",
    likes: 28,
    comments: 15,
    imageUrl:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=400&fit=crop",
  },
  {
    title: "La Gracia de Dios: Un Regalo Inmerecido",
    excerpt:
      "Explora el concepto bíblico de la gracia y cómo este regalo divino transforma completamente nuestra relación con Dios y con otros.",
    author: "Pastor Miguel Hernández",
    date: "5 de Enero, 2024",
    category: "Doctrina",
    readTime: "7 min de lectura",
    slug: "gracia-de-dios",
    likes: 41,
    comments: 9,
    imageUrl:
      "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&h=400&fit=crop",
  },
  {
    title: "Confianza en Tiempos de Incertidumbre",
    excerpt:
      "Cuando el futuro parece incierto, podemos encontrar seguridad en las promesas de Dios. Una reflexión sobre la fe en medio de las tormentas de la vida.",
    author: "Marta Sánchez",
    date: "2 de Enero, 2024",
    category: "Fe",
    readTime: "5 min de lectura",
    slug: "confianza-incertidumbre",
    likes: 35,
    comments: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
  },
  {
    title: "El Gozo del Señor: Nuestra Fortaleza",
    excerpt:
      "Descubre la diferencia entre felicidad temporal y el gozo eterno que viene de Dios. Cómo cultivar un corazón gozoso sin importar las circunstancias.",
    author: "Pastor Juan López",
    date: "29 de Diciembre, 2023",
    category: "Gozo",
    readTime: "9 min de lectura",
    slug: "gozo-del-senor",
    likes: 52,
    comments: 18,
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex gap-8">
          {/* Articles Section */}
          <section className="flex-1">
            <div className="mb-8">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Artículos Recientes
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Reflexiones, estudios bíblicos y enseñanzas para fortalecer tu
                caminar con Cristo
              </p>
            </div>

            <div className="grid gap-6">
              {featuredArticles.map((article, index) => (
                <ArticleCard key={index} {...article} />
              ))}
            </div>
          </section>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </main>
    </>
  );
}
