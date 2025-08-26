import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Heart, Facebook, Map } from "lucide-react"; // добавяме Facebook и Map
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#195db0] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Блок 1: Лого и описание */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src={logo}
                alt="ТотоМакс Дент лого"
                className="h-10 w-auto object-contain"
              />
              <h3 className="text-xl font-bold">TOTOMAX DENT</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Професионални дентални услуги с висококачествено и прецизно оборудване за рентгенови снимки.
              Грижим се за вашата усмивка с професионализъм и отговорност.
            </p>
          </div>

          {/* Блок 2: Бързи връзки */}
          <div>
            <h4 className="font-semibold mb-4">Бързи връзки</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="" className="hover:text-primary transition-colors">За нас</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Услуги</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Контакти</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Често задавани въпроси</a></li>
            </ul>
          </div>

          {/* Блок 3: Контакти и социални икони */}
          <div>
            <h4 className="font-semibold mb-4">Контакти</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>0888 400 727</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>totomaksdent@gmail.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>ул. Братя Миладинови 58<br />София 1000, България</span>
              </div>

              {/* Социални мини икони */}
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.facebook.com/твоята-страница"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://www.google.com/maps/place/ул.+Братя+Миладинови+58,+София+1000,+България"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                  title="Виж на картата"
                >
                  <Map className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Долен ред */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-1">
            © 2025 TOTOMAX DENT Направено с <Heart className="h-4 w-4 text-primary" /> за вашата усмивка.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;