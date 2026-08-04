import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { MaestroAvatar } from "../../components/mascot/MaestroAvatar";

export default function SplashPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-100">

      <MaestroAvatar size="lg" />

      <h1 className="text-5xl font-bold text-violet-600">
        🎵 Tonik
        </h1>
      <p>
        Aprenda música por graus
        </p>

      <Input
        label="Seu nome"
        placeholder="Digite seu nome"
      />

      <Button>
        Começar
      </Button>

    </main>
  );
}