/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FishSpecimen, FishStatus, formatRupiah } from "../types";

interface HomeViewProps {
  specimens: FishSpecimen[];
  onSelectFish: (slug: string) => void;
  onTabChange: (tab: string) => void;
  onSelectCategory: (category: string) => void;
}

export default function HomeView({ specimens, onSelectFish, onTabChange, onSelectCategory }: HomeViewProps) {
  // Get featured specimens
  const featuredSpecimens = specimens.filter((f) => f.featured).slice(0, 3);

  const collections = [
    {
      name: "Halfmoon",
      tagline: "Flowing Elegance",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZElEaXyaIMUbemF-IpnCzE93mbtRQt66ndBJFyFdSDMpXL86r3Gztsg1JiuBhV41qDoh0QXDEBGJoq_xG4bP4dtjpBEZ73oM449PYSFzdKRam_hBAyd2a0nRyfqdM3G2ANe4xlGu8oRwxsy9ikJIzOchglmFZTuduK7FM2VqwxaI1p2LGIEOHeO6o3WcVSEdcLCJAOTFbK5EzSpXT9v-SkTSG7qzBWxxAD3mQo-SzY_B6cucqxpu-gMu-bJjSa1TxvSaPjxUGYNWD"
    },
    {
      name: "Plakat",
      tagline: "Bold & Robust",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBazjgxqW4HPpEQWiisTvyOacoEzkfth4rDU8D_ia7reohN5UapGe-zCghRsgRibVyKxpKQDRhc66W-AHb1WP0r7aDUz0v9k8YPu_6KIK2CbYMC4pAhS9f5LZWWJGB7EsUajiKOxsNr4DlmIshycD_dcunQjdLsDeoIHtASiiR6GePKI3xI4U3ZPKsm44qL2Eaz7pYuuqHWYbxq4FEHTWrdDOasG2ASIKe3CemQen_OOrVOYFwtIOKVi-vspgSejcX6L5P34iQGB9rL"
    },
    {
      name: "Crowntail",
      tagline: "Intricate Spikes",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvmKliMp7S4K-zsVofzJxhLHUuVFMkiq9Ae-JjKHhJQCkDoiIhldOksr87yd6J9ep-NmVQcmUZuVHtAGsPj8uWa71T2V7TbMmKjS9I3QVlOM8MjjcLr3vBECFeQ3Wy3c7QswazDmWqy2hi8AWzUaFb800GWiNb6WEf6I3rWEiZ8zi6gx513rPBz4Xf1bp1jhc6P2DVWlxOT_lflJAlVeihDFnQFfrn0_ogz1ZtH65ktVg9OJ_TAmxU6-DJURoN3qk3cTYybOWyC8AZ"
    },
    {
      name: "Alien",
      tagline: "Wild Genetics",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKArp7P_W2izmdz6Bmp-RK47w10XvNSxzBUG2VN7pXCrJJiS9WrJJD3cIDI_LJ5UvBa1mxHNCVGlY7YvsyBJ3AO2lOk833Dc5nx1L78fgEvtCe6WkL7tr5qPBec9pFVbVLLiV9g78MvMFwReS105whOleXkXL2si9icnaw6ql-wH7w5PHnVb6mN9eqDRdnMG_Eei38tX4IwfOu3jTzemXOg5Di9PSmB9WBpDh4tSG_yAAg6r2bKFYrU6Du0NFOA08_d5GZyhiLSEu7"
    },
    {
      name: "Koi Galaxy",
      tagline: "Stellar Iridescence",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgQBC1ktvUGnUf7ywPKhm-Tm6iPm9cWs3n9BtoWWerqfXz1DFkTC1Jg9c2ksm3u8xrKWMsYWvg16VCXveYryj__FXpuDzHiR4DjYPkBFjoTpqwwtXAQPCZ_KaL5bB066zlzK0Q6zfr9cRtuNrPgwbx1zrqyXl0pB6sMQ7p0AS88qf_ovjaD_jcuUePu1P4X5dnfZtBgIwCe_tLHJVLmQkrf-uXMW_l8xWecqPT3cylIi9-oEXNmdDcgEbI8DeI1wxoVKZNT_PQoa18"
    }
  ];

  const handleCollectionClick = (name: string) => {
    onSelectCategory(name);
    onTabChange("gallery");
  };

  return (
    <div className="w-full">
      {/* Cinematic Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[550px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Layered Shadows */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAf35tWzttCvtN-rWDHxH1JiSFrppNodZXD3ccV1rJo1PXgFzUZ2CHVfigjo2F4pWWuxV09miRHwYoqTrm_9kjuqIkrzoApe4GdUDt3-qwidTBjLiGookNAtwAYZHsBsmKhq6q0nwxZPD8o1azzgyeSnOm5Frk0VbHYO-eDXOi-_qC7irfmyooO2p5p9tteEgkorDHmqGUx2DZUFV14Z7kpqx1YHcA5DsvqMc6qJR57S-zr_2Cr7jAfLku93jItqW9bRCeeC3iHO5BV"
            alt="Cinematic background Betta photography"
            className="w-full h-full object-cover scale-102 transform filter brightness-60"
          />
          {/* Radial & Linear Overlays to blend with Deep Void background */}
          <div className="absolute inset-0 bg-gradient-to-t from-deep-void via-deep-void/50 to-transparent"></div>
          <div className="absolute inset-0 bg-radial-gradient from-transparent to-deep-void/90"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 md:px-12 max-w-4xl mx-auto flex flex-col items-center gap-6 mt-8">
          <h1 className="font-display-lg text-4xl sm:text-5xl md:text-7xl text-ivory-white drop-shadow-2xl font-medium tracking-tight">
            Living Art for Your Home
          </h1>
          <p className="font-body-lg text-lg md:text-xl text-on-surface-variant max-w-2xl drop-shadow-lg leading-relaxed">
            Curated, museum-quality Betta specimens for the discerning collector. Experience the intersection of nature and high-end design.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <button
              onClick={() => onTabChange("gallery")}
              className="bg-ivory-white hover:bg-surface-slate hover:text-ivory-white text-deep-void font-label-caps text-xs tracking-widest uppercase px-8 py-4 rounded-lg transition-all duration-300 shadow-xl cursor-pointer active:scale-95"
            >
              Explore Gallery
            </button>
            <button
              onClick={() => {
                onSelectCategory("all");
                onTabChange("gallery");
                setTimeout(() => {
                  document.getElementById("gallery-header")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="border border-surface-container-highest hover:border-electric-blue hover:text-electric-blue text-ivory-white font-label-caps text-xs tracking-widest uppercase px-8 py-4 rounded-lg bg-surface-slate/25 backdrop-blur-sm transition-all duration-300 cursor-pointer active:scale-95"
            >
              View New Arrivals
            </button>
          </div>
        </div>
      </section>

      {/* Featured Specimens Section */}
      <section className="py-20 px-6 md:px-12 max-w-container-max mx-auto relative">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-surface-container-highest pb-4 gap-4">
          <div>
            <h2 className="font-headline-lg text-3xl md:text-4xl text-ivory-white">
              Featured Specimens
            </h2>
            <p className="font-body-md text-on-surface-variant mt-2 text-sm md:text-base">
              Exceptional pieces currently available for acquisition.
            </p>
          </div>
          <button
            onClick={() => onTabChange("gallery")}
            className="flex items-center gap-2 text-electric-blue hover:text-secondary-fixed transition-colors font-label-caps text-xs tracking-wider uppercase cursor-pointer"
          >
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSpecimens.map((fish) => (
            <div
              key={fish.id}
              onClick={() => onSelectFish(fish.slug)}
              className="group relative bg-surface-slate/40 rounded-xl overflow-hidden border border-surface-container-highest hover:border-electric-blue hover:scale-102 transition-all duration-500 cursor-pointer flex flex-col h-[380px] sm:h-[420px]"
            >
              {/* Image box */}
              <div className="w-full h-full absolute inset-0 z-0">
                <img
                  src={fish.imageCover}
                  alt={fish.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-void via-deep-void/80 to-transparent"></div>
              </div>

              {/* Tag and details Overlay */}
              <div className="absolute top-4 right-4 z-10">
                {fish.status === FishStatus.Available ? (
                  <span className="inline-flex items-center px-3 py-1 bg-deep-void/60 backdrop-blur-md rounded border border-electric-blue/30 text-electric-blue font-label-caps text-[10px] tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-blue shadow-[0_0_8px_rgba(14,165,233,0.8)] mr-1.5"></span>
                    Available
                  </span>
                ) : (
                  <span className="inline-flex items-center px-3 py-1 bg-deep-void/80 backdrop-blur-md rounded border border-surface-container-highest text-on-surface-variant font-label-caps text-[10px] tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant/50 mr-1.5"></span>
                    {fish.status}
                  </span>
                )}
              </div>

              {/* Title & strain details */}
              <div className="absolute bottom-0 left-0 w-full p-6 z-10 flex justify-between items-end">
                <div>
                  <div className="font-label-caps text-[11px] text-electric-blue tracking-widest mb-1.5 uppercase font-semibold">
                    {fish.type}
                  </div>
                  <h3 className="font-headline-md text-2xl text-ivory-white mb-1 group-hover:text-electric-blue transition-colors">
                    {fish.name}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant">
                    {fish.color}
                  </p>
                </div>
                <div className="font-label-caps text-sm text-ivory-white bg-deep-void/60 backdrop-blur-sm border border-surface-container-highest px-3 py-1.5 rounded">
                  {fish.status === FishStatus.Sold ? "Private Vault" : formatRupiah(fish.price)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explore by Category / Curated Collections Section */}
      <section
        id="curated-collections-section"
        className="py-20 px-6 md:px-12 bg-surface-container-low/30 border-t border-b border-surface-container-highest/60"
      >
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-3xl md:text-4xl text-ivory-white mb-2 text-center">
            Curated Collections
          </h2>
          <p className="font-body-md text-on-surface-variant text-center max-w-lg mx-auto mb-12">
            Explore our architectural classifications of biological marvels, categorized by distinct strain dynamics.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {collections.map((cat) => (
              <div
                key={cat.name}
                onClick={() => handleCollectionClick(cat.name)}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-surface-container-highest hover:border-electric-blue hover:scale-102 transition-all duration-500 cursor-pointer"
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  style={{ backgroundImage: `url('${cat.image}')` }}
                ></div>
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-void via-deep-void/50 to-transparent"></div>

                {/* Text details */}
                <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full">
                  <h3 className="font-headline-md text-xl md:text-2xl text-ivory-white mb-1">
                    {cat.name}
                  </h3>
                  <p className="font-body-md text-xs md:text-sm text-on-surface-variant opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {cat.tagline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
