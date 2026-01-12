import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter font-headline">
            Pronto para fechar mais orçamentos?
          </h2>
          <p className="text-muted-foreground md:text-lg">
            Clique no botão abaixo e crie sua primeira proposta profissional agora mesmo. Sua próxima venda está a um clique de distância.
          </p>
          <div className="flex flex-col items-center space-y-2 pt-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              Criar proposta agora
            </Button>
            <p className="text-sm text-muted-foreground">
              Leva menos de 2 minutos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
