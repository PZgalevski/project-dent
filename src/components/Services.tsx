import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import th1 from "@/assets/th1.jpg";
import th2 from "@/assets/th2.jpg";
import th3 from "@/assets/th3.jpg";
import cab2 from "@/assets/cab2.jpg";
import cab3 from "@/assets/cab3.jpg";
import cab6 from "@/assets/cab6.jpg";
import cab8 from "@/assets/cab8.jpg";
import teethIcon from "@/assets/teeth.png";

const Services = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const conversionRate = 1.95583;

  // ESC listener за затваряне на lightbox
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const services = [
    {
      title: "Сегментна рентгенография",
      price: "10 лв.",
      features: ["Диагностика на кариеси", "Оценка на пулпа и коренови канали", "Контрол след лечение"]
    },
    {
      title: "Детска сегментна рентгенография",
      price: "10 лв.",
      features: ["Диагностика на кариеси", "Оценка на пулпа и коренови канали", "Контрол след лечение"]
    },
    {
      title: "Bitewing/Кариес диагностика - L/R",
      price: "10 лв.",
      features: ["Дълбочина на кариеса", "Съпътстващи усложнения", "Вторичен кариес (рецидив)"]
    },
    {
      title: "Дигитална ортопантомография",
      price: "35 лв.",
      features: ["Състояние на корените и костта", "Общи зони на разрушаване", "Големи кариозни дефекти"]
    },
    {
      title: "Максиларни синуси",
      price: "35 лв.",
      features: ["Бърза помощ при зъбобол", "Бърза диагностика", "Незабавно лечение"]
    },
    {
      title: "ТМС",
      price: "35 лв.",
      features: ["Лечение на гингивит", "Пародонтитно лечение", "Поддържаща терапия"]
    }
  ];

  const getEuroPrice = (priceStr) => {
    const match = priceStr.match(/\d+(\.\d+)?/);
    if (!match) return null;
    const bgn = parseFloat(match[0]);
    const eur = (bgn / conversionRate).toFixed(2);
    return `${eur} €`;
  };

  const xrayImages = [th1, th2, th3];
  const galleryImages = [cab2, cab3, cab6, cab8];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* За нас */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#3b82f6' }}>
            За нас
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            В ТотоМакс Дент вярваме, че точната диагноза е ключът към успешното лечение. От 2011 г. насам помагаме на пациенти и стоматолози с висококачествени панорамни и секторни изследвания. Нашата модерна дигитална апаратура осигурява прецизни резултати при минимално лъчево натоварване, а екипът ни се грижи всяка стъпка да бъде бърза, спокойна и комфортна.
          </p>

          {/* Малка галерия с 4 снимки */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((imgSrc, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-lg border border-gray-200 shadow-sm transition-transform duration-200 transform hover:scale-105 cursor-pointer"
                onClick={() => setSelectedImage(imgSrc)}
              >
                <img
                  src={imgSrc}
                  alt={`Кабинет ${index + 1}`}
                  className="w-full h-32 object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Специален акцент за рентгеновите услуги с 3 снимки */}
        <Card className="mb-12 p-8 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Цифрова рентгенова диагностика
              </h3>
              <p className="text-muted-foreground mb-6">
                Цифровата рентгенова диагностика е съвременен метод за образна диагностика, при който вместо класическа рентгенова филмова плака се използва цифров сензор или детектор. Така полученото изображение се пренася директно в компютър, където може да бъде обработено, съхранено и споделено.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">Мигновени резултати</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">Минимално лъчение</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">Висока точност</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">Цифрово архивиране</span>
                </div>
              </div>
            </div>

            {/* Галерия с 3 снимки */}
            <div className="grid grid-cols-3 gap-4">
              {xrayImages.map((imgSrc, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-lg border border-gray-200 shadow-sm transition-transform duration-200 transform hover:scale-105 active:scale-110 cursor-pointer"
                  onClick={() => setSelectedImage(imgSrc)} // същия lightbox
                >
                  <img
                    src={imgSrc}
                    alt={`Рентгеново оборудване ${index + 1}`}
                    className="w-full h-32 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Услуги */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const euroPrice = getEuroPrice(service.price);
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 hover:border-blue-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <img
                      src={teethIcon}
                      alt="Teeth Icon"
                      className="h-6 w-auto object-contain mx-auto"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{service.title}</h3>
                    <Badge variant="outline" className="text-xs flex flex-col">
                      <span>{service.price}</span>
                      {euroPrice && <span className="text-primary mt-1">{euroPrice}</span>}
                    </Badge>
                  </div>
                </div>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Lightbox модал */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Изображение"
            className="max-w-3xl max-h-[80vh] rounded-lg shadow-lg"
          />
        </div>
      )}
    </section>
  );
};

export default Services;