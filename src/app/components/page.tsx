import { ClientComponents } from "./client-components";
import { CodeBlockDemo } from "./code-block-demo";

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Components</h1>
        <ClientComponents />
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">CodeBlock</h2>
          <p className="text-gray-400 mb-6">
            Server component for syntax highlighting with Shiki (vesper theme).
          </p>
          <CodeBlockDemo />
        </section>
      </div>
    </main>
  );
}
