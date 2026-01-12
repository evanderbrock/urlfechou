import { Logo } from "@/components/landing/logo";

export function Header() {
  return (
    <header className="w-full py-4 px-4 md:px-6">
      <div className="container mx-auto flex items-center">
        <Logo className="h-[30px] w-[120px]" />
      </div>
    </header>
  );
}
