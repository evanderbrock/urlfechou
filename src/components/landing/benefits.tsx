import { CheckCircle2 } from "lucide-react";

export function Benefits() {
  const benefits = [
    "Propostas profissionais e limpas, geradas em PDF.",
    "Envio rápido e fácil do link da proposta por WhatsApp.",
    "Acompanhamento para saber se o cliente abriu a proposta.",
    "Sem marcas d'água ou logos de terceiros.",
    "Totalmente gratuito e sem necessidade de cadastro.",
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 md:grid-cols-2 items-center max-w-5xl mx-auto">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter font-headline">
              O que você recebe
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Uma ferramenta simples com um resultado profissional que impressiona seus clientes e agiliza suas vendas.
            </p>
          </div>
          <div className="space-y-4">
            <ul className="grid gap-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
