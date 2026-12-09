const install = "pnpm dlx shadcn@latest add Siddhesh-Agarwal/skeuomorph/button";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Skeuomorph</h1>
      <p className="text-lg">
        shadcn/ui components reskinned in metal, leather and glass. The registry is empty until the
        material tokens land in Milestone 1 and the first components in Milestone 2.
      </p>
      <pre className="rounded-md border px-4 py-3 font-mono text-sm">
        <code>{install}</code>
      </pre>
    </main>
  );
}
