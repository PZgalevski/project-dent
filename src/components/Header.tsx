import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-background border-b border-border sticky top-0 z-50 transition-all duration-300 ${scrolled ? "h-12" : "h-24"
        }`}
      style={{ overflow: "hidden" }}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-full transition-all duration-300">
        {/* Лого + текст */}
        <div
          className={`flex items-center gap-4 h-full transition-all duration-300`}
        >
          <img
            src={logo}
            alt="ТотоМакс Дент лого"
            className="transition-all duration-300"
            style={{
              height: scrolled ? "120px" : "200px",
              width: scrolled ? "150px" : "250px", // фиксирана широчина
            }}
          />
          <span className={`text-[#195DB0] select-none font-medium text-4xl`}>
            TOTOMAX DENT
          </span>
        </div>
      </div>

      {/* Навигация извън контейнера за да стигне до ръба */}
      <nav className="hidden md:flex absolute top-0 right-0 h-full">
        <div className="flex h-full overflow-hidden">
          <a
            href="#"
            className="flex items-center justify-center text-lg text-black font-light px-6 bg-blue-100 transition-colors h-full"
          >
            За нас
          </a>
          <a
            href="#services"
            className="flex items-center justify-center text-lg text-black font-light px-6 bg-blue-200 transition-colors h-full"
          >
            Услуги
          </a>
          <a
            href="#pricing"
            className="flex items-center justify-center text-lg text-black font-light px-6 bg-blue-300 transition-colors h-full"
          >
            Цени
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center text-lg text-black font-light px-6 bg-blue-400 transition-colors h-full"
          >
            Контакти
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;