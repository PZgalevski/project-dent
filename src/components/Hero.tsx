import { Card } from "@/components/ui/card";
import { Phone, Shield, Star, Monitor } from "lucide-react";
import heroImage from "@/assets/dental-clinic-hero.jpg";
import { Box } from "@mui/material";

const XRayBeams = () => {
  return (
    <Box
      sx={{
        position: "absolute",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: "100%",
        height: "300px",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      {[...Array(5)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            width: "600px",
            height: "2px",
            background:
              "linear-gradient(to left, rgba(255,255,255,0.6), transparent)",
            top: `${i * 40}px`,
            right: "-100px",
            animation: "xrayBeamMove 3s linear infinite",
            animationDelay: `${i * 0.4}s`,
            borderRadius: "1px",
          }}
        />
      ))}
    </Box>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Фоново изображение */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern dental clinic"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/70" />
      </div>

      {/* Съдържание */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex justify-center items-center min-h-[400px]">
          <Box
            sx={{
              border: "6px solid #3b82f6", // син цвят от хедъра
              borderRadius: "9999px",
              width: { xs: 300, md: 600 },
              height: { xs: 300, md: 400 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              mx: "auto",
              backgroundColor: "rgba(255, 255, 255, 0.7)",
              backdropFilter: "blur(6px)",
              padding: 2,
              transition: "transform 0.4s ease-in-out, box-shadow 0.4s ease-in-out",
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0 0 20px 5px rgba(59, 130, 246, 0.6)",
              },
            }}
          >
            <div className="space-y-2 text-center relative z-10 max-w-xl">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight transition duration-300">
                Дентални
                <span className="block" style={{ color: "#3b82f6" }}>
                  рентгенови услуги
                </span>
              </h1>
              <p className="text-lg text-muted-foreground transition duration-300">
                Модерна рентгенова лаборатория в София с висококачествено и прецизно оборудване за рентгенови снимки..
              </p>
            </div>
          </Box>
        </div>

        {/* Картите */}
        <div className="grid grid-cols-3 gap-4 pt-6">
          <Card className="p-4 text-center bg-blue-100 border-primary/20">
            <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-medical-text">
              Безопасност
            </p>
          </Card>
          <Card className="p-4 text-center bg-blue-100 border-primary/20">
            <Star className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-medical-text">
              Бързина
            </p>
          </Card>
          <Card className="p-4 text-center bg-blue-100 border-primary/20">
            <Monitor className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-medical-text">
              Качествени услуги
            </p>
          </Card>
        </div>
      </div>

      {/* Beam animation keyframes */}
      <style>{`
        @keyframes xrayBeamMove {
          0% {
            transform: translateX(100%);
            opacity: 0;
          }
          50% {
            opacity: 0.6;
          }
          100% {
            transform: translateX(-200%);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;