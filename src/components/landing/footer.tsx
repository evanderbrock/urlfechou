
export function Footer() {
  return (
    <footer className="w-full pt-6 pb-8 bg-secondary/50 border-t">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center gap-2">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} FECHOU. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
