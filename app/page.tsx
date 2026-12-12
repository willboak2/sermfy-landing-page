import type { Metadata } from "next";
import {
  ChurchLogos,
  ClosingCta,
  CustomerStories,
  Ecosystem,
  ProductCatalogue,
  WhySermfy,
} from "@/components/site/HomeSections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Sermfy",
    title: "Sermfy: manage, stream, present and share",
    description:
      "Software for churches, ministries and organisations: Sermfy CMS, Sermfy Stream, Sermfy Presenter and Sermfy Go.",
    url: "/",
  },
};

/** The homepage opens on the products themselves, not a headline (owner brief 2026-12-04). */
export default function HomePage() {
  return (
    <>
      <ProductCatalogue />
      <Ecosystem />
      <WhySermfy />
      <CustomerStories />
      <ChurchLogos />
      <ClosingCta />
    </>
  );
}
