import Link from "next/link";
import { 
  Terminal, 
  Play, 
  SquareCode, 
  Code, 
  Palette, 
  Database, 
  FileJson, 
  FileCode, 
  Cpu, 
  Coffee, 
  Zap, 
  Hammer, 
  Gem, 
  BookOpen, 
  Hash, 
  Feather, 
  Layers, 
  Brackets, 
  RefreshCw 
} from "lucide-react";

export function CodingToolsSection() {
  const tools = [
    { name: "Python Playground", icon: Terminal, link: "/python-compiler" },
    { name: "JavaScript Runner", icon: Play, link: "/javascript-compiler" },
    { name: "TypeScript Playground", icon: SquareCode, link: "/typescript-compiler" },
    { name: "HTML Beautifier", icon: Code, link: "/html" },
    { name: "CSS Formatter", icon: Palette, link: "/css" },
    { name: "SQL Formatter", icon: Database, link: "/sql" },
    { name: "JSON Formatter & Validator", icon: FileJson, link: "/json" },
    { name: "XML Parser & Formatter", icon: FileCode, link: "/xml" },
    { name: "C++ Playground", icon: Cpu, link: "/cpp-compiler" },
    { name: "Java Playground", icon: Coffee, link: "/java-compiler" },
    { name: "Go Playground", icon: Zap, link: "/go-compiler" },
    { name: "Rust Compiler", icon: Hammer, link: "/rust-compiler" },
    { name: "PHP Playground", icon: FileCode, link: "/php-compiler" },
    { name: "Ruby Playground", icon: Gem, link: "/ruby-compiler" },
    { name: "Markdown Editor", icon: BookOpen, link: "/markdown" },
    { name: "Bash Shell Runner", icon: Terminal, link: "/bash-compiler" },
    { name: "C# Playground", icon: Hash, link: "/csharp-compiler" },
    { name: "Swift Playground", icon: Feather, link: "/swift-compiler" },
    { name: "Kotlin Playground", icon: Layers, link: "/kotlin-compiler" },
    { name: "YAML Formatter", icon: Brackets, link: "/yaml" },
    { name: "JSON to YAML", icon: RefreshCw, link: "/json-to-yaml" },
    { name: "YAML to JSON", icon: RefreshCw, link: "/yaml-to-json" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Editor Hero Section */}
      {/* <section className="bg-editor-bg py-12 px-4 md:px-10 border-b border-editor-border">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Online Code Editor & Runner
            </h1>
            <p className="text-lg text-editor-muted max-w-2xl mx-auto">
              Write, compile, and run code in 20+ languages directly in your browser.
              No setup required.
            </p>
          </div>
          
          <CodeRunEditor height="700px" />
        </div>
      </section> */}

      {/* Tools Grid Section */}
      <section className="py-12 px-4 md:px-10 bg-gray-50 flex-1">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold text-center tracking-tight text-slate-900 mb-10">
            Explore Specific Coding Tooles
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={index}
                  href={tool.link}
                  className="group flex flex-col items-center justify-center p-5 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <div className="p-4 bg-gray-100 rounded-full group-hover:bg-primary-theme transition">
                    <Icon className="w-8 h-8 text-primary-theme group-hover:text-black animate-none group-hover:scale-110 duration-200" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-gray-700 text-center group-hover:text-primary-theme transition">
                    {tool.name}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CodingToolsSection;
