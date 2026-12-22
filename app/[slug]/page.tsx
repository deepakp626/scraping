import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CodingToolClient from "./CodingToolClient";
import {
  CODING_TOOL_ROUTES,
  getCodingToolRoute,
} from "./lib/codingToolRoutes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CODING_TOOL_ROUTES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = getCodingToolRoute(slug);

  if (!route) {
    return {};
  }

  const title = `${route.name} ${route.action} Online | CompilePilot`;
  const url = `https://compilepilot.com/${route.slug}`;

  return {
    title,
    description: route.description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description: route.description,
      url,
      type: "website",
    },
  };
}

export default async function CodingToolPage({ params }: PageProps) {
  const { slug } = await params;
  const route = getCodingToolRoute(slug);

  if (!route) {
    notFound();
  }

  return (
    <CodingToolClient
      languageId={route.languageId}
      toolName={route.name}
      toolAction={route.action}
    />
  );
}

export const dynamicParams = false;
