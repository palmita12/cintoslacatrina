import React from 'react';

const menuItems = [
  'Inicio',
  'Cintos piteados',
  'Cintos de piel',
  'Hebillas',
  'Botas',
  'Sombreros',
  'Accesorios',
  'Nuestra historia',
  'Contacto',
];

export default function Header() {
  return (
    <header className="fixed top-4 left-4 right-4 flex items-center justify-between z-50 bg-transparent select-none">
      {/* Logo y texto */}
      <div className="flex items-center gap-3">
        <img
          src="/CINTOS.jpg"
          alt="Logo Cintos La Catrina"
          className="w-16 rounded-lg border-2 border-dorado-envejecido shadow-cuero-glow"
        />
        <h1 className="text-3xl font-serif font-bold text-dorado-envejecido tracking-widest drop-shadow-md">
          CINTOS LA CATRINA
        </h1>
      </div>

      {/* Menú Vaquero */}
      <nav aria-label="Menú principal">
        <ul className="hidden md:flex gap-6 font-serif text-cuero font-semibold uppercase tracking-wide">
          {menuItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                className="relative
                  rounded-3xl
                  border-2 border-cuero
                  bg-cuero-light
                  px-5 py-2
                  text-sm text-blanco-hueso
                  shadow-md
                  transition
                  before:absolute before:-top-10 before:left-1/2 before:-translate-x-1/2 before:w-[70px] before:h-[70px]
                  before:bg-cuero-dark before:blur-lg before:opacity-0 before:rounded-full
                  hover:before:opacity-50
                  focus:before:opacity-50
                  focus:outline-none
                  hover:bg-cuero-dark"
                onFocus={(e) => e.currentTarget.classList.add('focus-visible')}
                onBlur={(e) => e.currentTarget.classList.remove('focus-visible')}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        {/* Menú móvil: si quieres te ayudo luego con menú hamburguesa */}
      </nav>
    </header>
  );
}
