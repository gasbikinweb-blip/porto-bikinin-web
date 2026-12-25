import {
  AjakanSection,
  BuktiSection,
  KusenSection,
  PilihanSection,
} from '@/components/BerandaSections';
import { HeroPintu } from '@/components/HeroPintu';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/config';

export default function BerandaPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HomeAndConstructionBusiness',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          image: `${siteConfig.url}/og.jpg`,
          telephone: `+${siteConfig.waNumber}`,
          email: siteConfig.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Karangsono RT 04/RW 04, Manggung, Ngemplak',
            addressLocality: 'Boyolali',
            addressRegion: 'Jawa Tengah',
            postalCode: '57375',
            addressCountry: 'ID',
          },
          sameAs: [siteConfig.instagram, siteConfig.threads],
        }}
      />
      <HeroPintu />
      <BuktiSection />
      <PilihanSection />
      <KusenSection />
      <AjakanSection />
    </>
  );
}
