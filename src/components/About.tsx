import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Clock, Users } from "lucide-react";
import doctorPortrait from "@/assets/doctor-portrait.jpg";

const About = () => {
    return (
        <section id="about" className="py-20 bg-medical-gray">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        д-р Даниела Николова и д-р Снежана Николова
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Професионалисти с над 15 години опит в съвременната дентална медицина
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <Card className="p-6 bg-background border-primary/20">
                            <img
                                src={doctorPortrait}
                                alt="Д-р Даниела Николова"
                                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                            />
                            <div className="text-center">
                                <h3 className="text-2xl font-bold text-foreground mb-2">Д-р Даниела Николова</h3>
                                <Badge variant="secondary" className="mb-4">Дентална медицина</Badge>
                                <p className="text-muted-foreground">
                                    Специалист по обща дентална медицина и дентална рентгенология
                                </p>
                            </div>
                        </Card>
                    </div>


                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <Card className="p-6 text-center bg-background border-primary/20">
                                <GraduationCap className="h-8 w-8 text-primary mx-auto mb-3" />
                                <h4 className="font-semibold text-foreground mb-1">Образование</h4>
                                <p className="text-sm text-muted-foreground">МУ София, Специализация в.......</p>
                            </Card>

                            <Card className="p-6 text-center bg-background border-primary/20">
                                <Award className="h-8 w-8 text-primary mx-auto mb-3" />
                                <h4 className="font-semibold text-foreground mb-1">Сертификати</h4>
                                <p className="text-sm text-muted-foreground">BDS, Рентгенология</p>
                            </Card>

                            <Card className="p-6 text-center bg-background border-primary/20">
                                <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
                                <h4 className="font-semibold text-foreground mb-1">Опит</h4>
                                <p className="text-sm text-muted-foreground">15+ години практика</p>
                            </Card>

                            <Card className="p-6 text-center bg-background border-primary/20">
                                <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                                <h4 className="font-semibold text-foreground mb-1">Пациенти</h4>
                                <p className="text-sm text-muted-foreground">2000+ доволни пациенти</p>
                            </Card>
                        </div>

                        <Card className="p-6 bg-primary/10 border-primary/30">
                            <h4 className="font-semibold text-foreground mb-3">Специализации</h4>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>• Профилактика и лечение на кариес</li>
                                <li>• Ендодонтско лечение (лечение на корени)</li>
                                <li>• Естетична стоматология</li>
                                <li>• Рентгенова диагностика</li>
                                <li>• Пародонтално лечение</li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;