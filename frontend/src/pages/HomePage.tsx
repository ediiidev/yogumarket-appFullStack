//import {ArrowRight,Leaf,Truck,PackageCheck,ShieldCheck,MapPin,Sparkles,Check} from "lucide-react";
import Button from "../components/ui/Button";
import hero from "../assets/yogurt-table.jpg";
import AnnouncementCard from "../features/announcements/components/AnnouncementCard";
//import { useShop } from "../features/shop/hooks/use-shop";
//import { ProductCard } from "../features/shop/products";

export default function HomePage() {
  //const { products } = useShop();
  return (
    <>
      <section className="hero">
        <img
          src={hero}
          alt="Yogures naturales y de fresa junto a un bowl con frutas frescas"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              {/*<Leaf size={14} />*/} Fresco, natural y hecho para ti
            </div>
            <h1>YoguMarket</h1>
            <h2>Lo natural sabe mejor.</h2>
            <p>
              Yogures cremosos, frutas de verdad y frescura en cada cucharada.
              Al detal o al mayor, directo a tu puerta.
            </p>
            <div className="hero-cta">
              <div className="hero-cta">
                <Button
                  size="lg"
                  onClick={() => {
                    window.location.href = "/register";
                  }}
                >
                  Crear mi cuenta
                </Button>
              </div>
            </div>
            <div className="hero-note">
              {/*<MapPin size={13} />*/} Entregas en Caracas{" "}
              <span className="mx-1">·</span> Frescura garantizada
            </div>
          </div>
        </div>
      </section>
      <section className="benefits">
        <div className="wrap">
          {[
            {
              //icon: Leaf,
              title: "Ingredientes naturales",
              text: "Sabor real, sin complicaciones",
            },
            {
              //icon: Truck,
              title: "Entrega en Caracas",
              text: "Tu yogur fresco hasta la puerta",
            },
            {
              //icon: PackageCheck,
              title: "Mejor precio al mayor",
              text: "Más unidades, más ahorro",
            },
            {
              //icon: ShieldCheck,
              title: "Compra con confianza",
              text: "Calidad en cada pedido",
            },
          ].map((b) => (
            <div className="benefit" key={b.title}>
              {/*<b.icon />*/}
              <div>
                <strong>{b.title}</strong>
                <span>{b.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              {/*<Sparkles size={13} />*/} Nuestros favoritos
            </div>
            <h2>Un sabor para cada día</h2>
            <p>Elige tu favorito. Nosotros ponemos la frescura.</p>
          </div>
          {/*<Button asChild variant="link">
            <Link to="/catalogo">
              Ver todo el catálogo <ArrowRight />
            </Link>
          </Button>*/}
        </div>
        <div className="product-grid">
          {/*{products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))} */}
        </div>
      </section>
      <section className="wholesale-band">
        <div className="wrap">
          <div>
            <span className="eyebrow">Para tu negocio o para compartir</span>
            <h2>Más unidades. Más razones para sonreír.</h2>
            <p>Precios especiales desde 12 unidades de un mismo producto.</p>
            <div className="flex gap-5 mt-4 text-xs text-primary">
              <span className="flex items-center gap-1">
                {/*<Check size={13} />*/} Precio por volumen
              </span>
              <span className="flex items-center gap-1">
                {/*<Check size={13} />*/} Frescura en cada lote
              </span>
            </div>
          </div>
          {/*<Button asChild size="lg">
            <Link to="/mayor">
              Descubrir precios al mayor <ArrowRight />
            </Link>
          </Button>*/}
        </div>
      </section>
      {/*SECCION DE ANUNCIOS - LOS TRES MÁS RECIENTES*/}
      <section className="section wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Lo nuevo en YoguMarket</div>
            <h2>Buenas noticias, buenos sabores</h2>
          </div>
          {/*<Button asChild variant="link">
            <Link to="/anuncios">Ver novedades <ArrowRight /></Link>
          </Button>*/}
        </div>
        <AnnouncementCard />
      </section>
    </>
  );
}
