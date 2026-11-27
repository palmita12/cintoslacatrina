import { useState, useEffect } from "react";

const productos = [
  {
    id: 1,
    nombre: "Cinturón de Pita Fina",
    precio: 6500,
    descripcion:
      "Cinturón artesanal hecho a mano con piel natural y pita de maguey, tradición de Michoacán.",
    imagenes: [
      "/WhatsApp Image 2026-11-27 at 12.14.37 PM (1).jpeg",
      "/WhatsApp Image 2026-11-27 at 12.14.37 PM (2).jpeg",
      "/WhatsApp Image 2026-11-27 at 12.14.36 PM (1).jpeg",
    ],
  },
  {
    id: 2,
    nombre: "Cinturón Elegante Vaquero",
    precio: 6500,
    descripcion:
      "Cinturón negro con bordados florales, acabado premium artesanal.",
    imagenes: ["/CINTO ELEGANTE.jpg"],
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [carrito, setCarrito] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("carrito");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [imagenActiva, setImagenActiva] = useState({});

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  function toggleDarkMode() {
    setDarkMode(!darkMode);
    if (!darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }

  function agregarAlCarrito(producto) {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    alert(`Añadido al carrito:\n${producto.nombre}\nPrecio: $${producto.precio} MXN`);
  }

  function eliminarDelCarrito(id) {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  }

  function cambiarImagen(id, src) {
    setImagenActiva({ ...imagenActiva, [id]: src });
  }

  function toggleCartPanel() {
    const panel = document.getElementById("cart-panel");
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
      panel.focus();
    }
  }

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  return (
    <>
      <header className="fixed top-4 left-4 flex items-center gap-3 z-50">
        <img
          src="/CINTOS.jpg"
          alt="Logo Cintos La Catrina"
          className="w-16 rounded-lg border-2 border-dorado-envejecido shadow-cuero-glow"
        />
        <h1 className="text-3xl font-serif font-bold text-dorado-envejecido select-none">
          CINTOS LA CATRINA
        </h1>
      </header>

      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 bg-cuero text-blanco-hueso rounded-xl px-4 py-2 font-bold shadow-md z-50 hover:bg-cuero-dark transition"
        aria-label="Cambiar modo oscuro"
      >
        {darkMode ? "Modo día" : "Modo oscuro"}
      </button>

      <main className="pt-36 max-w-7xl mx-auto px-4">
        <nav
          className="flex justify-center gap-4 flex-wrap mb-10"
          aria-label="Menú principal"
        >
          {[
            "Inicio",
            "Cintos piteados",
            "Cintos de piel",
            "Hebillas",
            "Botas",
            "Sombreros",
            "Accesorios",
            "Nuestra historia",
            "Contacto",
          ].map((item) => (
            <button
              key={item}
              className="bg-cuero rounded-full py-2 px-6 shadow-md text-blanco-hueso font-semibold uppercase tracking-wider transition hover:bg-cuero-dark focus:outline-none focus:ring-4 focus:ring-dorado-envejecido"
              type="button"
            >
              {item}
            </button>
          ))}
        </nav>

        <h2 className="text-4xl font-bold mb-12 text-center text-cuero select-none">
          Colección de Cinturones Artesanales
        </h2>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {productos.map((prod) => (
            <article
              key={prod.id}
              className="bg-beige-arena rounded-2xl border-2 border-dorado-envejecido shadow-cuero-glow flex flex-col focus-within:ring-2 ring-cuero transition"
              tabIndex={0}
              aria-label={`${prod.nombre}, precio $${prod.precio} pesos`}
            >
              <img
                src={imagenActiva[prod.id] || prod.imagenes[0]}
                alt={`Imagen principal de ${prod.nombre}`}
                className="rounded-t-2xl border-b-4 border-dorado-envejecido object-cover cursor-pointer w-full h-64 select-none"
                onClick={() =>
                  cambiarImagen(
                    prod.id,
                    prod.imagenes[
                      (prod.imagenes.indexOf(imagenActiva[prod.id] || prod.imagenes[0]) +
                        1) %
                        prod.imagenes.length
                    ]
                  )
                }
              />
              <div className="flex justify-center gap-3 p-2 overflow-x-auto">
                {prod.imagenes.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Miniatura ${i + 1} de ${prod.nombre}`}
                    className="w-14 h-14 object-cover rounded-lg border-2 border-yellow-700 cursor-pointer select-none hover:border-cuero focus-visible:outline-cuero"
                    tabIndex={0}
                    onClick={() => cambiarImagen(prod.id, img)}
                  />
                ))}
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-negro-elegante">{prod.nombre}</h3>
                <p className="mt-1 italic mb-3 text-cuero-dark">{prod.descripcion}</p>
                <p className="text-lg font-extrabold text-cuero mb-4">${prod.precio} MXN</p>
                <div className="flex gap-4">
                  <button
                    onClick={() => agregarAlCarrito(prod)}
                    className="flex-1 bg-cuero rounded-full py-3 shadow-lg text-blanco-hueso font-bold uppercase tracking-wide transition hover:bg-cuero-dark focus:outline-none focus:ring-4 focus:ring-dorado-envejecido"
                  >
                    Agregar
                  </button>
                  <button
                    onClick={() =>
                      alert(
                        `Comprar ahora: ${prod.nombre}\nPrecio: ${prod.precio} pesos\nRedirigiendo a pasarela de pago (simulación).`
                      )
                    }
                    className="flex-1 border-2 border-cuero text-cuero rounded-full py-3 font-semibold uppercase tracking-wide transition hover:bg-cuero hover:text-blanco-hueso focus:outline-none focus:ring-4 focus:ring-dorado-envejecido"
                  >
                    Comprar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <button
        id="cart-btn"
        aria-label="Abrir carrito de compras"
        className="fixed bottom-8 right-8 bg-cuero rounded-full w-16 h-16 flex items-center justify-center shadow-xl cursor-pointer transition hover:bg-cuero-dark focus:outline-none focus:ring-4 focus:ring-dorado-envejecido z-50"
        onClick={toggleCartPanel}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="w-9 h-9 drop-shadow-md"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M52 12c-3-1-9-2-13-2-2 0-3 0-4 1-1 1-2 3-3 4-3 5 2 7 5 8 3 1 4-1 5-3 1-2 3-2 4-2 0 2-3 6-5 6-2 0-8-3-11-3-3 0-8 6-8 12 0 2 1 12 13 12 7 0 16-3 16-15 0-8-6-11-11-10 0 0 4-2 10-3z" />
        </svg>
      </button>

      <aside
        id="cart-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        tabIndex={-1}
        style={{ display: "none" }}
        className="fixed bottom-24 right-8 w-96 max-w-full max-h-[70vh] bg-beige-arena rounded-3xl border-2 border-dorado-envejecido shadow-cuero-glow p-6 font-serif font-bold text-cuero overflow-y-auto z-40"
      >
        <h2 className="text-center text-2xl mb-4">Carrito de Compra</h2>
        <ul
          id="cart-items"
          className="space-y-3"
          aria-live="polite"
          aria-relevant="additions removals"
        ></ul>
        <p
          id="cart-total"
          className="text-right text-xl font-extrabold mt-6"
        ></p>
        <button
          id="checkout-btn"
          className="mt-4 w-full bg-dorado-envejecido text-blanco-hueso font-extrabold py-3 rounded-full hover:bg-cuero-dark transition focus:outline-none focus:ring-4 focus:ring-cuero"
          aria-label="Pagar con PayPal"
          onClick={() => {
            alert(
              "Simulación de pago: será redirigido a la pasarela segura para completar su compra."
            );
          }}
        >
          Pagar con PayPal
        </button>
      </aside>

      <footer
        className="social max-w-7xl mx-auto text-center mt-16 mb-12 font-bold text-cuero flex justify-center gap-8"
        aria-label="Redes sociales"
      >
        <a
          href="https://api.whatsapp.com/send?phone=%2B524432067159"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          className="flex items-center gap-2 hover:text-cuero-dark focus:outline-cuero focus:outline-2 focus:outline-offset-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="#25d366"
            viewBox="0 0 24 24"
            width="28"
            height="28"
            className="drop-shadow-md"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M20.52 3.48A11.793 11.793 0 0012.01.5C6.28.5 1.58 5.2 1.58 10.93c0 1.95.6 3.75 1.63 5.28L.23 23l6.98-1.82c1.48.8 3.15 1.22 4.8 1.22 5.73 0 10.43-4.7 10.43-10.43 0-2.8-1.04-5.25-2.92-7.17zm-8.5 15c-1.43 0-2.81-.37-4.02-1.07l-.29-.17-4.15 1.08 1.11-4.02-.19-.3A7.217 7.217 0 014.8 9.4c0-3.96 3.22-7.18 7.18-7.18 1.91 0 3.7.75 5.05 2.11a7.126 7.126 0 012.02 5.07c0 3.95-3.22 7.17-7.17 7.17zm3.9-4.65c-.21-.1-1.25-.62-1.45-.69-.2-.08-.34-.1-.48.1-.14.18-.54.69-.66.83-.12.14-.24.16-.45.06-.21-.1-.88-.32-1.67-1.04-.62-.55-1.04-1.24-1.16-1.46-.12-.21-.01-.32.1-.42.1-.1.21-.25.31-.38.1-.12.14-.21.21-.35.07-.14.03-.26-.02-.37-.05-.12-.48-1.17-.66-1.6-.17-.42-.35-.36-.48-.36-.12 0-.26-.01-.4-.01-.14 0-.37.05-.56.26-.19.2-.72.7-.72 1.7 0 .99.74 1.95.84 2.08.1.14 1.45 2.22 3.52 3.11.49.21.87.33 1.17.42.49.14.94.12 1.29.07.39-.06 1.25-.51 1.42-1 .17-.48.17-.9.12-.99-.04-.08-.19-.13-.4-.23z" />
          </svg>
          WhatsApp
        </a>
      </footer>

      <script>
        function toggleCartPanel() {
          const panel = document.getElementById("cart-panel");
          if (panel.style.display === "block") {
            panel.style.display = "none";
          } else {
            panel.style.display = "block";
            panel.focus();
          }
        }
      </script>
    </>
  );
}
