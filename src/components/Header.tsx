"use client";

import { BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Espacio vacío para centrar el logo */}
          <div className="flex-1"></div>

          {/* Logo Centrado */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="h-8 w-8 rounded-lg bg-gradient-celestial flex items-center justify-center shadow-gentle group-hover:shadow-celestial transition-all duration-300">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-divine">
              Luz Celestial
            </span>
          </Link>

          {/* Búsqueda */}
          <div className="flex-1 flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
