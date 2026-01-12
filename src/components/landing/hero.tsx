import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/logo";

export function Hero() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <Logo className="h-[45px] w-[180px]" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter font-headline max-w-4xl">
            Crie sua proposta em 2 minutos. Envie no WhatsApp e... Fechou.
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
