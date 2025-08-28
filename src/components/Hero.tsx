import { Search, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroBg}
          alt="Hero background"
          fill
          priority
          className="object-cover"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/10 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
            Encuentra
            <span className="text-divine block mt-2">Luz en Su Palabra</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-2xl mx-auto">
            Un espacio para crecer en la fe, compartir reflexiones y caminar
            juntos en el amor de Cristo
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Input
                type="text"
                placeholder="Buscar artículos, temas, versículos..."
                className="pl-12 pr-4 py-3 text-lg bg-white/95 backdrop-blur border-white/20 focus:border-primary/50 focus:ring-primary/25"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="btn-hero text-lg px-8 py-3">
              Explorar Artículos
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-3 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur"
            >
              Únete a la Comunidad
            </Button>
          </div>

          {/* Stats */}

          {false && (
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  150+
                </div>
                <div className="text-sm text-white/80">Artículos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  1.2k
                </div>
                <div className="text-sm text-white/80">Lectores</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  24/7
                </div>
                <div className="text-sm text-white/80">Comunidad</div>
              </div>
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        {false && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
            <ArrowDown className="h-6 w-6 text-white/70" />
          </div>
        )}
      </div>
    </section>
  );
}
