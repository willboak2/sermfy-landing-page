import {
  ChurchLogos,
  ClosingCta,
  CustomerStories,
  Ecosystem,
  ProductCatalogue,
  WhySermfy,
} from "@/components/site/HomeSections";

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
