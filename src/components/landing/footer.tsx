import { Logo } from "@/components/landing/logo";

export function Footer() {
  return (
    <footer className="w-full pt-6 pb-8 bg-secondary/50 border-t">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center gap-2">
        <Logo className="h-[30px] w-[120px] opacity-80" />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} FECHOU. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
