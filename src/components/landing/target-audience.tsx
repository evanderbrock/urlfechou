import { Card, CardContent } from "@/components/ui/card";
import { User, Briefcase, Store } from "lucide-react";

export function TargetAudience() {
  const audiences = [
    {
      icon: <User className="h-8 w-8 text-primary" />,
      name: "Freelancers",
      description: "Crie propostas rapidamente e foque no que você faz de melhor.",
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      name: "Prestadores de Serviço",
      description: "Profissionalize sua comunicação e feche mais contratos.",
    },
    {
      icon: <Store className="h-8 w-8 text-primary" />,
      name: "Pequenos Negócios",
      description: "Agilize seu processo de vendas sem custo e sem complicação.",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter font-headline">
            Para quem é o FECHOU?
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-lg">
            Se você vende seu serviço ou produto e negocia pelo WhatsApp, é para você.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {audiences.map((audience) => (
            <Card key={audience.name} className="p-8 text-center bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-0 flex flex-col items-center gap-4">
                <div className="bg-primary/10 p-4 rounded-full mb-2">
                  {audience.icon}
                </div>
                <h3 className="text-xl font-semibold font-headline">{audience.name}</h3>
                <p className="text-muted-foreground text-sm">{audience.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
