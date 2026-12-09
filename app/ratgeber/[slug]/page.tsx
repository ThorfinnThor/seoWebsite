import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/seo/GuidePage";
import { createPageMetadata } from "@/lib/metadata";
import { getGuideDataInsight } from "@/lib/guide-data-insights";
import { getSeoGuide, SEO_GUIDES } from "@/lib/seo-guides";
import { SEO_GUIDE_REWRITES, SEO_GUIDE_REWRITES_UPDATED } from "@/lib/seo-guide-rewrites";
import { getSeoTopicForGuide } from "@/lib/seo-topics";

export function generateStaticParams() {
  return SEO_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const guide = getSeoGuide(slug);
    return guide ? createPageMetadata({ title: guide.title, description: guide.description, path: `/ratgeber/${guide.slug}/`, kind: "article" }) : {};
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getSeoGuide((await params).slug);
  if (!guide) notFound();
  const topic = getSeoTopicForGuide(guide);
  const path = `/ratgeber/${guide.slug}/`;
  const dataInsight = getGuideDataInsight(path);
  const rewrite = SEO_GUIDE_REWRITES[guide.slug] ? SEO_GUIDE_REWRITES_UPDATED : undefined;
  return <GuidePage {...guide} path={path} updated={rewrite?.label ?? guide.published?.label ?? dataInsight?.updatedLabel ?? "August 2026"} updatedAt={rewrite?.iso ?? guide.published?.iso ?? dataInsight?.updatedAt} publishedAt={guide.published?.iso} dataInsight={dataInsight} breadcrumbs={[{ label: "Start", href: "/" }, { label: "Ratgeber", href: "/ratgeber/" }, ...(topic ? [{ label: topic.name, href: `/ratgeber/thema/${topic.slug}/` }] : []), { label: guide.title }]} />;
}
