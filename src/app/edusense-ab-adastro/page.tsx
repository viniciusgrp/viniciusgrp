export default function EdusenseAbCadastroPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-surface shadow-lg">
        <iframe
          src="https://edusense-build-v2.edusense.app/?api/register/register&embed=1#/!/cadastro"
          title="Cadastro"
          className="w-full border-0"
          style={{ minHeight: 720 }}
        />
      </div>
    </main>
  );
}
