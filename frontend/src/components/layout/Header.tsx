import { useState } from "react";
import { NavLink } from "react-router";
import Brand from "./Brand";
import Button from "../ui/Button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="demo-bar">
        <div className="wrap">
          <span className="flex items-center gap-2">
            <span className="status-pill">DEMO</span>
            Datos ficticios · Sin transacciones reales
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap header-inner">
          <Brand />
          <nav
            id="main-navigation"
            aria-label="Navegación principal"
            className={`main-nav ${open ? "open" : ""}`}
          >
            <NavLink to="/" end onClick={() => setOpen(false)}>
              Inicio
            </NavLink>
            <NavLink to="/catalog" onClick={() => setOpen(false)}>
              Catálogo
            </NavLink>
            <NavLink to="/announcements" onClick={() => setOpen(false)}>
              Novedades
            </NavLink>
          </nav>
          <div className="header-actions">
            <NavLink
              to="/register"
              className="button button--outline button--default header-register"
            >
              Crear cuenta
            </NavLink>
            <Button
              variant="ghost"
              className="mobile-menu"
              aria-expanded={open}
              aria-controls="main-navigation"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
