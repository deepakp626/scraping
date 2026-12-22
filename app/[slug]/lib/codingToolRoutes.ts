export type CodingToolRoute = {
  slug: string;
  languageId: string;
  name: string;
  action: string;
  description: string;
  legacySlug: string;
};

const COMPILER_LANGUAGE_NAMES: Record<string, string> = {
  python: "Python",
  javascript: "JavaScript",
  typescript: "TypeScript",
  cpp: "C++",
  java: "Java",
  go: "Go",
  rust: "Rust",
  php: "PHP",
  ruby: "Ruby",
  bash: "Bash",
  csharp: "C#",
  swift: "Swift",
  kotlin: "Kotlin",
  c: "C",
  assembly: "Assembly",
  basic: "BASIC",
  clojure: "Clojure",
  cobol: "COBOL",
  lisp: "Lisp",
  d: "D",
  elixir: "Elixir",
  erlang: "Erlang",
  fsharp: "F#",
  fortran: "Fortran",
  groovy: "Groovy",
  haskell: "Haskell",
  lua: "Lua",
  objectivec: "Objective-C",
  ocaml: "OCaml",
  octave: "Octave",
  pascal: "Pascal",
  perl: "Perl",
  plaintext: "Plain Text",
  prolog: "Prolog",
  r: "R",
  scala: "Scala",
  vbnet: "Visual Basic .NET",
};

const compilerRoutes: CodingToolRoute[] = Object.entries(
  COMPILER_LANGUAGE_NAMES,
).map(([languageId, name]) => ({
  slug: `${languageId}-compiler`,
  languageId,
  name,
  action: "Compiler",
  description: `Compile and run ${name} code online in your browser with CompilePilot.`,
  legacySlug: languageId,
}));

const actionRoutes: CodingToolRoute[] = [
  {
    slug: "html",
    languageId: "html",
    name: "HTML",
    action: "Beautifier",
    description:
      "Beautify and format HTML markup online with CompilePilot.",
    legacySlug: "html",
  },
  {
    slug: "css",
    languageId: "css",
    name: "CSS",
    action: "Formatter",
    description:
      "Format and clean CSS code online with CompilePilot.",
    legacySlug: "css",
  },
  {
    slug: "sql",
    languageId: "sql",
    name: "SQL",
    action: "Formatter",
    description:
      "Format SQL queries online with CompilePilot.",
    legacySlug: "sql",
  },
  {
    slug: "json",
    languageId: "json",
    name: "JSON",
    action: "Formatter",
    description:
      "Format and validate JSON data online with CompilePilot.",
    legacySlug: "json",
  },
  {
    slug: "xml",
    languageId: "xml",
    name: "XML",
    action: "Formatter",
    description:
      "Format and validate XML markup online with CompilePilot.",
    legacySlug: "xml",
  },
  {
    slug: "yaml",
    languageId: "yaml",
    name: "YAML",
    action: "Formatter",
    description:
      "Format and validate YAML data online with CompilePilot.",
    legacySlug: "yaml",
  },
  {
    slug: "markdown",
    languageId: "markdown",
    name: "Markdown",
    action: "Editor",
    description:
      "Write and edit Markdown content online with CompilePilot.",
    legacySlug: "markdown",
  },
  {
    slug: "json-to-yaml",
    languageId: "json",
    name: "JSON to YAML",
    action: "Converter",
    description:
      "Convert JSON data to YAML format online with CompilePilot.",
    legacySlug: "json-to-yaml",
  },
  {
    slug: "yaml-to-json",
    languageId: "yaml",
    name: "YAML to JSON",
    action: "Converter",
    description:
      "Convert YAML data to JSON format online with CompilePilot.",
    legacySlug: "yaml-to-json",
  },
];

export const CODING_TOOL_ROUTES: CodingToolRoute[] = [
  ...compilerRoutes,
  ...actionRoutes,
];

const CODING_TOOL_ROUTE_MAP = new Map(
  CODING_TOOL_ROUTES.map((route) => [route.slug, route]),
);

export function getCodingToolRoute(slug: string) {
  return CODING_TOOL_ROUTE_MAP.get(slug);
}

export const LEGACY_CODING_TOOL_REDIRECTS = CODING_TOOL_ROUTES.map(
  (route) => ({
    source: `/tools/coding-tools/${route.legacySlug}`,
    destination: `/${route.slug}`,
  }),
);
