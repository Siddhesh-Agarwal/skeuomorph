import { surface } from "@/registry/lib/surface";

const materials = ["metal"] as const;

export default function Home() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-24">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-semibold tracking-tight">Skeuomorph</h1>
        <p className="text-lg">
          Token-only test page. Only metal in light mode exists so far; leather, glass, mixed and
          dark mode arrive after the token review.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium tracking-wider uppercase">Surfaces</h2>
        <div className={surface.control}>
          <p className="px-4 py-3">Control surface — brushed metal, raised.</p>
        </div>
        <div className={surface.container}>
          <p className="px-4 py-3">Container surface — flat, for large areas.</p>
        </div>
        <div className={surface.overlay}>
          <p className="px-4 py-3">Overlay surface — glass in mixed mode.</p>
        </div>
        <div className={surface.inset}>
          <p className="px-4 py-3">Inset surface — pressed or filled track.</p>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium tracking-wider uppercase">Text</h2>
        <div className={`${surface.container} flex flex-col gap-1 px-4 py-3`}>
          <p>Foreground on a container.</p>
          <p className={surface.muted}>Muted foreground on a container.</p>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium tracking-wider uppercase">Materials</h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {materials.map((material) => (
            <li className={`${surface.control} px-3 py-1`} key={material}>
              {material}
            </li>
          ))}
          <li className={`${surface.control} px-3 py-1 opacity-50`} aria-disabled="true">
            leather
          </li>
          <li className={`${surface.control} px-3 py-1 opacity-50`} aria-disabled="true">
            glass
          </li>
          <li className={`${surface.control} px-3 py-1 opacity-50`} aria-disabled="true">
            mixed
          </li>
        </ul>
      </section>
    </main>
  );
}
