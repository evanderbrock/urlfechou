import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FilePlus2, Send, ThumbsUp } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <FilePlus2 className="h-8 w-8 text-primary" />,
      title: "1. Crie",
      description: "Preencha as informações da sua proposta em nosso formulário intuitivo.",
    },
    {
      icon: <Send className="h-8 w-8 text-primary" />,
      title: "2. Envie",
      description: "Gere um link ou PDF e envie diretamente no WhatsApp do seu cliente.",
    },
    {
      icon: <ThumbsUp className="h-8 w-8 text-primary" />,
      title: "3. Feche",
      description: "Receba a aprovação e feche o negócio de forma rápida e profissional.",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter font-headline">
            Como funciona
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-lg">
            É simples, rápido e direto ao ponto.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {steps.map((step) => (
            <Card key={step.title} className="flex flex-col items-center text-center p-8 transition-transform transform hover:-translate-y-2">
              <CardHeader className="p-0 mb-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  {step.icon}
                </div>
              </CardHeader>
              <CardContent className="p-0 space-y-2">
                <CardTitle className="text-2xl font-semibold font-headline">{step.title}</CardTitle>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
