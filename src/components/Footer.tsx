/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const modalContent: Record<string, { title: string; content: React.ReactNode }> = {
    privacy: {
      title: "Privacy Policy",
      content: (
        <div className="space-y-4 text-on-surface-variant font-body-md text-sm md:text-base leading-relaxed">
          <p>At <strong>BettaArt Gallery</strong>, accessible from our live application, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by us and how we use it.</p>
          <h4 className="text-ivory-white font-semibold">Information Collection and Use</h4>
          <p>For a better experience, while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to email addresses for acquisition inquires. The information that we request will be retained by us and used as described in this privacy policy.</p>
          <h4 className="text-ivory-white font-semibold">Local Data Storage</h4>
          <p>Your local configuration, custom added specimens, and activity logs are persisted locally using secure sandbox database storage to ensure they persist between sessions without requiring cloud account synchronization.</p>
        </div>
      )
    },
    shipping: {
      title: "Shipping & Transit Information",
      content: (
        <div className="space-y-4 text-on-surface-variant font-body-md text-sm md:text-base leading-relaxed">
          <p>Transporting live specimens requires rigorous safety precautions to preserve their fin integrity and physiological well-being. We treat each shipment as a custom art transfer operation.</p>
          <h4 className="text-ivory-white font-semibold">Packaging & Thermal Control</h4>
          <p>Specimens are individually housed in breathing oxygen-infused double-walled bags, protected by insulated foam box layers. We include temperature-regulated packs (heat packs or ice packs) dynamically calculated based on transit route weather conditions.</p>
          <h4 className="text-ivory-white font-semibold">Live Arrival Guarantee (LAG)</h4>
          <p>We provide a 100% Live Arrival Guarantee. In the extremely rare event of a DOA (Dead on Arrival), clear photographic and video evidence in the unopened original bag must be submitted within 2 hours of documented courier delivery for a full refund or equivalent specimen replacement.</p>
        </div>
      )
    },
    terms: {
      title: "Terms of Service",
      content: (
        <div className="space-y-4 text-on-surface-variant font-body-md text-sm md:text-base leading-relaxed">
          <p>Welcome to BettaArt Gallery. By accessing our platform, you agree to comply with and be bound by the following terms and conditions of use, which govern BettaArt Gallery's relationship with you in relation to this website.</p>
          <h4 className="text-ivory-white font-semibold">Acquisition and Availability</h4>
          <p>All specimens listed in the collection are subject to prior sale. A specimen is only fully acquired upon completion of checkout verification and receipt of full payment credit. Archived/Sold specimens represent historical archives of curated lines.</p>
          <h4 className="text-ivory-white font-semibold">Ethics and Animal Care</h4>
          <p>We work exclusively with ethical breeders who maintain pristine water parameters and trace genetic lineage. Buyers agree to house specimens in stable environments (minimum 5-gallon cycled tank, heated to 75-80°F, filtration, and appropriate feeding).</p>
        </div>
      )
    },
    contact: {
      title: "Contact Curation Desk",
      content: (
        <div className="space-y-4 text-on-surface-variant font-body-md text-sm md:text-base leading-relaxed">
          <p>If you have any questions regarding the gallery line, genetic heritage of specimens, or custom acquisition routes, please reach out to our curation team.</p>
          <div className="bg-surface-slate/40 p-4 rounded-lg border border-surface-container-highest space-y-2">
            <p className="flex items-center gap-2"><span className="material-symbols-outlined text-electric-blue text-sm">mail</span> <strong>Email:</strong> support@bettaartgallery.com</p>
            <p className="flex items-center gap-2"><span className="material-symbols-outlined text-electric-blue text-sm">location_on</span> <strong>Curation Vault:</strong> Jakarta, Indonesia</p>
            <p className="flex items-center gap-2"><span className="material-symbols-outlined text-electric-blue text-sm">schedule</span> <strong>Hours:</strong> Mon - Fri, 09:00 AM - 06:00 PM (GMT+7)</p>
          </div>
          <p className="text-xs text-on-surface-variant/70 italic">Note: Inquiries are typically reviewed by a curator within 12 hours.</p>
        </div>
      )
    }
  };

  return (
    <>
      <footer className="w-full py-16 px-6 md:px-12 flex flex-col items-center gap-4 bg-deep-void border-t border-surface-container-highest mt-auto relative z-10">
        <div className="font-display-lg text-3xl text-ivory-white hover:opacity-90 transition-opacity mb-2">
          BettaArt Gallery
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-4">
          <button
            onClick={() => setActiveModal("privacy")}
            className="font-metadata text-sm text-on-surface-variant hover:text-electric-blue transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => setActiveModal("shipping")}
            className="font-metadata text-sm text-on-surface-variant hover:text-electric-blue transition-colors cursor-pointer"
          >
            Shipping Info
          </button>
          <button
            onClick={() => setActiveModal("terms")}
            className="font-metadata text-sm text-on-surface-variant hover:text-electric-blue transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
          <button
            onClick={() => setActiveModal("contact")}
            className="font-metadata text-sm text-on-surface-variant hover:text-electric-blue transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>

        <div className="font-metadata text-xs text-on-surface-variant/60 text-center">
          © {new Date().getFullYear()} BettaArt Gallery. Living art for the discerning collector.
        </div>
      </footer>

      {/* Reusable slide-in / fade-in dialog sheet */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div
            onClick={() => setActiveModal(null)}
            className="absolute inset-0 bg-deep-void/85 backdrop-blur-md cursor-pointer transition-opacity"
          ></div>

          {/* Modal Container */}
          <div className="relative w-full max-w-lg bg-surface-slate/95 border border-surface-container-highest rounded-2xl p-6 md:p-8 shadow-2xl z-10 overflow-hidden max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center border-b border-surface-container-highest pb-4 mb-4">
              <h3 className="font-headline-md text-xl md:text-2xl text-ivory-white">
                {modalContent[activeModal].title}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-on-surface-variant hover:text-ivory-white transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto pr-2 custom-scroll">
              {modalContent[activeModal].content}
            </div>

            <div className="mt-6 pt-4 border-t border-surface-container-highest flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="bg-ivory-white hover:bg-surface-container-highest hover:text-ivory-white text-deep-void px-5 py-2 rounded-lg font-label-caps text-xs tracking-wider transition-colors cursor-pointer"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
