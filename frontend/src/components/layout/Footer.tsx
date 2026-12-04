import { NavLink } from "react-router";
import Brand from "./Brand";
import { MapPin } from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Brand />
            <p>Frescura que se disfruta. Hecho para compartir.</p>
            <p className="flex items-center gap-1">
              <MapPin size={13} aria-hidden="true" /> Caracas, Venezuela
            </p>
          </div>
          <div className="footer-links">
            <NavLink to="/catalog">Catálogo</NavLink>
            <NavLink to="/register">Crear cuenta</NavLink>
            <NavLink to="/announcements">Novedades</NavLink>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} YoguMarket. Todos los derechos reservados.
          </span>
          <span>Entorno de demostración · Productos y pedidos ficticios</span>
        </div>
      </div>
    </footer>
  );
}
