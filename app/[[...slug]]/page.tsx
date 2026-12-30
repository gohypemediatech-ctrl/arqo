import type { Metadata } from "next";
import { notFound } from "next/navigation";
import pages from "@/content/pages.json";
import SiteInteractions from "../site-interactions";
import { applyBranding } from "../branding";
import ArqoHome from "../arqo-home";

type CapturedPage = { title: string; description: string; html: string; css: string; lang: string };
const content = pages as Record<string, CapturedPage>;
type Props = { params: Promise<{ slug?: string[] }> };

export function generateStaticParams() {
  return Object.keys(content).map(route => ({ slug: route.split("/").filter(Boolean) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = "/" + (slug?.length ? slug.join("/") + "/" : "");
  if (route === "/") {
    return {
      title: "ARQO — More home. Less mortgage.",
      description: "ARQO designs and builds self-contained granny flats and studios across NSW and WA.",
    };
  }
  const page = content[route];
  return { title: page?.title.replaceAll("Capezzone Architecture", "ARQO"), description: page?.description };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const route = "/" + (slug?.length ? slug.join("/") + "/" : "");
  const page = content[route];
  if (!page) notFound();
  if (route === "/") {
    return <ArqoHome css={page.css} />;
  }
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: page.css }} />
      <div dangerouslySetInnerHTML={{ __html: applyBranding(page.html) }} />
      <SiteInteractions language={page.lang} route={route} />
    </>
  );
}
