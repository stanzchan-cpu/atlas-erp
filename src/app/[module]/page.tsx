import { notFound } from "next/navigation";
import ModuleWorkspace from "../components/ModuleWorkspace";
import Sidebar from "../components/Sidebar";

const availableModules = ["sales", "inventory", "purchasing", "customers", "accounting", "team", "settings"];

export function generateStaticParams() {
  return availableModules.map((module) => ({ module }));
}

export default async function ModulePage({ params }: PageProps<"/[module]">) {
  const { module } = await params;
  if (!availableModules.includes(module)) notFound();

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main">
        <ModuleWorkspace module={module} />
      </main>
    </div>
  );
}
