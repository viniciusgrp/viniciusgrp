export default function EdusenseAbCadastroPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8 md:py-10">
      <div
        className="w-full max-w-[760px] overflow-hidden rounded-lg border border-border bg-surface shadow-lg"
        style={{
          height: "min(1140px, calc(100dvh - 5rem))",
        }}
      >
        <iframe
          src="https://edusense-build-v2.edusense.app/?api/register/register&embed=1#/!/cadastro"
          title="Cadastro"
          className="h-full w-full border-0"
        />
      </div>
    </main>
  );
}
