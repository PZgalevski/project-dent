import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Calendar,
  MessageCircle
} from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-medical-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Контакти и работно време
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6 bg-background border-primary/20">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Телефон за връзка
              </h3>
              <div className="space-y-2">
                <p className="text-lg font-semibold text-blue-600">0888 400 727</p>
                <p className="text-lg font-semibold text-blue-600">0878 351 566</p>
              </div>
            </Card>

            <Card className="p-6 bg-background border-primary/20">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Имейл
              </h3>
              <p className="text-blue-600 font-medium">totomaksdent@gmail.com</p>
              <p className="text-sm text-muted-foreground mt-1">Отговаряме в рамките на 24 часа</p>
            </Card>

            <Card className="p-6 bg-background border-primary/20">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Адрес
              </h3>
              <p className="text-foreground font-medium">ул. Братя Миладинови 58</p>
              <p className="text-muted-foreground">София 1000, България</p>
              <p className="text-sm text-muted-foreground mt-2">
                Близо до "Женски пазар"- София
              </p>
            </Card>
          </div>

          {/* Working Hours & Actions */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8 bg-background border-primary/20">
              <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Работно време
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Понеделник</span>
                    <span className="text-blue-600 font-medium">08:30 - 19:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Вторник</span>
                    <span className="text-blue-600 font-medium">08:30 - 19:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Сряда</span>
                    <span className="text-blue-600 font-medium">08:30 - 19:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Четвъртък</span>
                    <span className="text-blue-600 font-medium">08:30 - 19:00</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Петък</span>
                    <span className="text-blue-600 font-medium">08:30 - 19:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Събота</span>
                    <span className="text-muted-foreground">Затворено</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="text-foreground">Неделя</span>
                    <span className="text-muted-foreground">Затворено</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Тук добавяме Google Map iframe с адрес и пин */}
            <div className="mt-8 rounded-lg overflow-hidden border border-primary/20">
              <iframe
                title="Google Maps локация"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2932.06926045253!2d23.315853774882648!3d42.702254213415955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa8567f1a4f207%3A0x4b22edfa433c6afd!2z0KHQvtGE0LjRjyDRhtC10L3RgtGK0YAsINGD0LsuIOKAntCR0YDQsNGC0Y8g0JzQuNC70LDQtNC40L3QvtCy0LjigJwgNTgsIDEyMDIg0KHQvtGE0LjRjw!5e0!3m2!1sbg!2sbg!4v1755014534354!5m2!1sbg!2sbg"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;