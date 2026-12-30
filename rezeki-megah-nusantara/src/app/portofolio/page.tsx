import { ProductCatalog } from '@/components/ProductCatalog';
import { ProjectStories } from '@/components/ProjectStories';
import { SectionHeading } from '@/components/SectionHeading';
import { pekerjaan } from '@/data/products';
import { stories } from '@/data/stories';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Portofolio Rumah, Kafe, Klinik & Interior di Aceh',
  `${pekerjaan.length} pekerjaan desain dan bangun Rezeki Megah Nusantara di Aceh: rumah tinggal, kafe, klinik, kos, kamar, dapur, dan fasad.`,
  '/portofolio/',
);

export default function PortofolioPage() {
  return (
    <>
      <section
        aria-labelledby="judul-portofolio"
        className="mx-auto w-full max-w-7xl px-4 pt-[clamp(2rem,5vw,4rem)] pb-[clamp(3.5rem,8vw,6.5rem)] max-[219px]:px-2.5 sm:px-6"
      >
        <SectionHeading
          as="h1"
          id="judul-portofolio"
          title={`${pekerjaan.length} pekerjaan di Aceh`}
          description="Proyek utuh dan bagian ruangnya, mana yang paling mirip dengan rencana Anda. Banyak gambar berupa visual 3D dari tahap desain; hasil di lapangan ada di videonya."
        />
        <div className="mt-8">
          <ProductCatalog />
        </div>
      </section>
      <section
        id="video"
        aria-labelledby="judul-video"
        className="scroll-mt-20 bg-surface py-[clamp(3.5rem,8vw,6.5rem)]"
      >
        <div className="mx-auto max-w-7xl px-4 max-[219px]:px-2.5 sm:px-6">
          <SectionHeading
            id="judul-video"
            title={`${stories.length} video dari proyek dan lapangan`}
            description="Tekan video untuk layar penuh, atau tombol suara untuk mendengarnya."
          />
          <div className="mt-8">
            <ProjectStories />
          </div>
        </div>
      </section>
    </>
  );
}
