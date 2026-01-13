import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="w-full pt-20 md:pt-32 lg:pt-40 pb-10 md:pb-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter font-headline max-w-4xl">
            Crie seu orçamento em 2 minutos. Envie no WhatsApp e... Fechou.
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            Crie uma proposta profissional em 2 minutos e envie para o cliente sem complicação.
          </p>
          <div className="flex flex-col items-center space-y-2 pt-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              Criar proposta agora
            </Button>
            <p className="text-sm text-muted-foreground">
              Sem cadastro. Sem complicação.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
