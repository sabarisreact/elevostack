import { ElevoStackAbout } from "@/components/elevostack/ElevoStackAbout";
import { ElevoStackCtaContact } from "@/components/elevostack/ElevoStackCtaContact";
import { ElevoStackFaq } from "@/components/elevostack/ElevoStackFaq";
import { ElevoStackHero } from "@/components/elevostack/ElevoStackHero";
import { ElevoStackServices } from "@/components/elevostack/ElevoStackServices";
import { ElevoStackShowcase } from "@/components/elevostack/ElevoStackShowcase";
import { ElevoStackWhyChooseUs } from "@/components/elevostack/ElevoStackWhyChooseUs";
import { getElevoStackJsonLd } from "@/lib/seo";

export default function HomePage() {
  const jsonLd = getElevoStackJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ElevoStackHero />
      <ElevoStackAbout />
      <ElevoStackServices />
      <ElevoStackShowcase />
      <ElevoStackWhyChooseUs />
      <ElevoStackFaq />
      <ElevoStackCtaContact />
    </>
  );
}
