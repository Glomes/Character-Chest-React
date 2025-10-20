import { useState } from 'react';
import { TreasureChestIcon, ListIcon, XIcon } from '@phosphor-icons/react';

const HeaderNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 shadow-lg bg-black backdrop-blur-sm"
    >

      <div className="flex justify-between items-center p-4">

        <a href="#app" className="no-underline text-white"> 
          <h1 className="text-3xl sm:text-4xl flex text-white font-bold font-serif tracking-widest items-center">
            <span>ARMÁRIO DO MESTRE</span>
            <TreasureChestIcon size={32} color="#fafafa" className="ml-2" />
          </h1>
        </a>

        <button
          onClick={toggleMenu}
          className="lg:hidden text-white"
          aria-label="Abrir menu de navegação"
        >
          {isMenuOpen ? (
            <XIcon size={32} weight="bold" />
          ) : (
            <ListIcon size={32} weight="bold" />
          )}
        </button>

        <nav className="hidden text-xl md:text-2xl text-white lg:flex space-x-6">
          <a href="#sistemas" className="no-underline transition">Sistemas</a>
          <a href="#como-funciona" className="no-underline transition">Como Funciona</a>
          <a href="https://github.com/Glomes" className="no-underline transition">Criadores</a>
        </nav>

        <a
          href="#a  pp"
          className="hidden lg:block bg-red-700 font-bold text-white text-2xl px-6 py-3 rounded-lg hover:bg-red-600 transition"
        >
          Entre na Guilda
        </a>

      </div>

      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-black shadow-xl transition-all duration-300 ${isMenuOpen ? 'max-h-screen opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
      >
        <nav className="flex flex-col space-y-4 text-center text-white text-xl mb-4">
          <a href="#sistemas" className="hover:text-red-400" onClick={toggleMenu}>Sistemas</a>
          <a href="#como-funciona" className="hover:text-red-400" onClick={toggleMenu}>Como Funciona</a>
          <a href="https://github.com/Glomes" className="hover:text-red-400" onClick={toggleMenu}>Criadores</a>
        </nav>


        <div className="flex justify-center px-4 pb-4">
          <a
            href="#app"
            onClick={toggleMenu}
            className="w-full text-center bg-red-700 font-bold text-white text-xl px-4 py-3 rounded-lg hover:bg-red-600 transition"
          >
            Invocar um Personagem
          </a>
        </div>
      </div>

    </header>
  );
};

export default HeaderNav;