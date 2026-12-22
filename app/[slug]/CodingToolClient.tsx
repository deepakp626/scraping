"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { 
  Terminal, 
  Play, 
  SquareCode, 
  Code, 
  Cpu, 
  Coffee, 
  Zap, 
  Hammer, 
  Gem, 
  Hash, 
  Feather, 
  Layers, 
  Database,
  FileJson,
  FileCode,
  Palette,
  BookOpen,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  Lightbulb,
  CheckCircle2,
  Keyboard
} from "lucide-react";
import { MonacoCodeRunEditor } from "./monaco-components";
import { LANGUAGES, getLanguage } from "./lib/languages";

const LANGUAGE_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  python: Terminal,
  javascript: Play,
  typescript: SquareCode,
  html: Code,
  css: Palette,
  sql: Database,
  json: FileJson,
  xml: FileCode,
  cpp: Cpu,
  c: Cpu,
  java: Coffee,
  go: Zap,
  rust: Hammer,
  ruby: Gem,
  csharp: Hash,
  swift: Feather,
  kotlin: Layers,
  markdown: BookOpen,
};

type CodingToolClientProps = {
  languageId: string;
  toolName: string;
  toolAction: string;
};

export default function CodingToolClient({
  languageId,
  toolName,
  toolAction,
}: CodingToolClientProps) {
  const detectedLangId = languageId;
  const langConfig = useMemo(() => getLanguage(detectedLangId) || LANGUAGES.python, [detectedLangId]);
  const LangIcon = LANGUAGE_ICONS[detectedLangId] ?? Code;

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      {/* Compact Top Header Bar - Optimized for Instant Editor Visibility */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5 shrink-0">
        <div className="max-w-[98%] 2xl:max-w-[1600px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          
          {/* Left: Breadcrumbs + Title + Route Badge */}
          <div className="flex items-center gap-3 flex-wrap">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs"
              style={{ 
                backgroundColor: `${langConfig.color}15`, 
                border: `1px solid ${langConfig.color}35` 
              }}
            >
              <LangIcon 
                className="w-5 h-5" 
                style={{ color: langConfig.color }} 
              />
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {toolName} {toolAction} Online
                </h1>
                <span 
                  className="px-2 py-0.5 text-[11px] font-bold rounded-full uppercase tracking-wider"
                  style={{ 
                    backgroundColor: `${langConfig.color}20`, 
                    color: langConfig.color,
                    border: `1px solid ${langConfig.color}40`
                  }}
                >
                  Configured
                </span>
                {langConfig.info?.version && (
                  <span className="hidden md:inline-block px-2 py-0.5 text-[11px] bg-slate-100 text-slate-600 rounded-md font-mono border border-slate-200">
                    v{langConfig.info.version}
                  </span>
                )}
              </div>

              {/* Breadcrumbs */}
              <nav className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5" aria-label="Breadcrumb">
                <Link href="/tools" className="hover:text-primary-theme transition-colors">
                  Tools
                </Link>
                <span>/</span>
                <Link href="/tools/coding-tools" className="hover:text-primary-theme transition-colors">
                  Coding Tools
                </Link>
                <span>/</span>
                <span className="text-slate-800 font-medium">
                  {langConfig.name}
                </span>
              </nav>
            </div>
          </div>

          {/* Right: Hint + Return Button */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <div className="hidden lg:flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-primary-theme" />
              <span>Language switchable in editor toolbar</span>
            </div>

            <Link
              href="/tools/coding-tools"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-primary-theme hover:text-primary-theme transition shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Tools</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Focus Area: 80% Viewport Height Code Editor for Maximum User Experience */}
      <main className="w-full bg-white px-3 sm:px-6 lg:px-8 pt-3 pb-8 flex-1 flex flex-col">
        <div className="max-w-[98%] 2xl:max-w-[1600px] mx-auto w-full flex-1 flex flex-col space-y-4">

          {/* 
            Editor Box - Occupies ~80% Viewport Area (80vh)
            Guarantees immediate visibility of both code and output with zero unnecessary scrolling
          */}
          <div className="w-full rounded-xl shadow-xl border border-slate-200 overflow-hidden bg-slate-950 flex-1 min-h-[400px]">
            {/* <CodeRunEditor 
              defaultLang={detectedLangId} 
              height="80vh" 
            /> */}
            <MonacoCodeRunEditor 
              defaultLang={detectedLangId} 
              height="80vh"
              initialFullscreen={true}
            />
          </div>

          {/* Below-the-fold Documentation & Guides (SEO & Deep User Experience) */}
          <section className="pt-6 pb-2 grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
            {/* Pro Tip Card */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-primary-theme font-semibold text-xs mb-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Pro Tip for {toolName}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  {langConfig.info?.tip || "Write clean, modular code. Use the Output tab to inspect return values and errors."}
                </p>
              </div>

              {langConfig.info?.website && (
                <a
                  href={langConfig.info.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-theme hover:underline"
                >
                  <span>Official Documentation</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Execution Engine Card */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2.5">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Execution Features</span>
              </h2>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Instant in-browser execution & sandboxing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Captures stdout, stderr, execution time & memory</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Full Stdin support for interactive command-line inputs</span>
                </li>
              </ul>
            </div>

            {/* Keyboard Shortcuts Card */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2.5">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Keyboard className="w-4 h-4 text-primary-theme" />
                <span>Productivity Shortcuts</span>
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-500 block text-[11px]">Run Code</span>
                  <span className="font-mono font-semibold text-slate-800">Ctrl + Enter</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-500 block text-[11px]">Indent</span>
                  <span className="font-mono font-semibold text-slate-800">Tab</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-500 block text-[11px]">Unindent</span>
                  <span className="font-mono font-semibold text-slate-800">Shift + Tab</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-500 block text-[11px]">Find / Replace</span>
                  <span className="font-mono font-semibold text-slate-800">Ctrl + F</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
