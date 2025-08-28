import { Heart, BookOpen, Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-slate-900 text-slate-100">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-3 group mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-celestial flex items-center justify-center shadow-gentle">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-display font-bold text-white">
                Luz Celestial
              </span>
            </Link>
            <p className="text-slate-300 text-lg leading-relaxed mb-4">
              Un espacio para crecer en la fe, compartir reflexiones y caminar juntos 
              en el amor de Cristo.
            </p>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Heart className="h-4 w-4 text-primary" />
              <span>Hecho con amor para la gloria de Dios</span>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="#" className="text-slate-300 hover:text-white transition-colors">
                  Artículos
                </Link>
              </li>
              <li>
                <Link to="#" className="text-slate-300 hover:text-white transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link to="#" className="text-slate-300 hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto y redes */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Síguenos</h3>
            <div className="space-y-3">
              <a 
                href="mailto:contacto@luzcelestial.com" 
                className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>contacto@luzcelestial.com</span>
              </a>
              <div className="flex space-x-3 pt-2">
                <a 
                  href="#" 
                  className="text-slate-300 hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-slate-300 hover:text-primary transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="text-slate-300 hover:text-primary transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border/40 text-center">
          <p className="text-sm text-slate-400">
            © 2024 Luz Celestial. Todos los derechos reservados. | 
            Compartiendo el amor de Cristo desde el corazón.
          </p>
        </div>
      </div>
    </footer>
  );
}