/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FishSpecimen, FishType, FishStatus, ActivityLog } from "./types";

export const INITIAL_FISH_SPECIMENS: FishSpecimen[] = [
  {
    id: "BT-0492",
    slug: "crimson-nebula",
    name: "Crimson Nebula",
    type: FishType.Halfmoon,
    color: "Red / Blue",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 1800000,
    description: "An exceptional specimen exhibiting deep crimson saturation with electric blue metallic iridescence. Its perfect symmetry and active flaring posture make it a highly desirable centerpiece for any premium gallery.",
    temperamentAndHealth: "Highly active and displays vigorous flaring behavior. Demonstrates excellent finnage integrity with no signs of curling or damage. Currently acclimated to parameters: pH 6.8, Temp 78°F. Feed schedule consists of high-protein pellets and live cultures twice daily.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAf35tWzttCvtN-rWDHxH1JiSFrppNodZXD3ccV1rJo1PXgFzUZ2CHVfigjo2F4pWWuxV09miRHwYoqTrm_9kjuqIkrzoApe4GdUDt3-qwidTBjLiGookNAtwAYZHsBsmKhq6q0nwxZPD8o1azzgyeSnOm5Frk0VbHYO-eDXOi-_qC7irfmyooO2p5p9tteEgkorDHmqGUx2DZUFV14Z7kpqx1YHcA5DsvqMc6qJR57S-zr_2Cr7jAfLku93jItqW9bRCeeC3iHO5BV",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAf35tWzttCvtN-rWDHxH1JiSFrppNodZXD3ccV1rJo1PXgFzUZ2CHVfigjo2F4pWWuxV09miRHwYoqTrm_9kjuqIkrzoApe4GdUDt3-qwidTBjLiGookNAtwAYZHsBsmKhq6q0nwxZPD8o1azzgyeSnOm5Frk0VbHYO-eDXOi-_qC7irfmyooO2p5p9tteEgkorDHmqGUx2DZUFV14Z7kpqx1YHcA5DsvqMc6qJR57S-zr_2Cr7jAfLku93jItqW9bRCeeC3iHO5BV",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7E0iPB5oR0L9IKhZ8hFjjXsA2emz8a8AZEl_xj1xDgAahZAAhat_PWZRK27w3XeGvZFffboVhu8KMlG7pFh6ZH5Bn2WZYjYHoF9r0XoIQX0K8VrNYDtTDHUV79RtDHLnKHi9EFXKg_ob5QVUlDFrf15W_uE09BiknZ7rBsjZzaMmcUAJsk_XxspX0qsLo0sg3Omc8X0mM3MmsbP4nUcSjsT7hN5D2xP7S4KG7HFgbVDvWUwVRS_GBm8jT3STw6isNDoo2tbAO81P4",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAUy4kvd2jp0evQHc47Rf8Vv0dgzkZfYRjA9Qj1wG-QYGVaHw3WSHCTj_5al_v2jDgEvv-A28ElR7kRP37ozzw4dpSZNRwFNEcRFgUHSgtFrKg6wcw0Ljc0DIBxxfNZCyA7jpUxIhB_IYSxJ3t3reJRRSj6uwTq_xf4-nrBSwIgU3ek2bC8V3dBax0fLNM4aUNDmdhVCaBoTsk1MFJxw2oSc363WoZW7HLI2ban_uvfa4drAG-gcGfsyWxlRCXkLFWxrBz4rmd94-EQ"
    ],
    featured: true,
    createdAt: "2026-06-20T10:00:00Z"
  },
  {
    id: "BT-0211",
    slug: "obsidian-copper",
    name: "Obsidian Copper",
    type: FishType.Plakat,
    color: "Copper / Black",
    gender: "Male",
    age: "3.5 Months",
    status: FishStatus.Available,
    price: 2025000,
    description: "A striking Plakat Betta fish with deep copper and black dragon scale patterns, swimming in a minimalist dark aquatic gallery setting. High contrast lighting highlighting metallic scales.",
    temperamentAndHealth: "Extremely robust body shape and territorial. Highly energetic, reacts instantly to mirrors. Zero sign of scale abnormalities. Healthy gills, pristine color uniformity. Parameters: pH 7.0, Temp 77°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyJBWvRPSa27f-bCtt0VLcCia26B8EfAH0x80hAkBuu-nBkvuMTN3629PjA5_B-rK-_FyOdz2I_Tinhe0-4IW-yvvMNLIL_GCFsts52oIkVw3ifevKARAwzorliv0ZcucP4JY5aiuh0rU6jAMuSgLYjcE2isoREfTv26ypkr-I2pUGdmE6Yf3i1jeUrfs3270SRVadAp05l-pNCWkvEb-1cW1DZfnQc9HFoJ0u8Qk3mrB70KpzHCamYCODc6Fmz2GnicOLJiumS4v7",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyJBWvRPSa27f-bCtt0VLcCia26B8EfAH0x80hAkBuu-nBkvuMTN3629PjA5_B-rK-_FyOdz2I_Tinhe0-4IW-yvvMNLIL_GCFsts52oIkVw3ifevKARAwzorliv0ZcucP4JY5aiuh0rU6jAMuSgLYjcE2isoREfTv26ypkr-I2pUGdmE6Yf3i1jeUrfs3270SRVadAp05l-pNCWkvEb-1cW1DZfnQc9HFoJ0u8Qk3mrB70KpzHCamYCODc6Fmz2GnicOLJiumS4v7"
    ],
    featured: false,
    createdAt: "2026-06-21T11:30:00Z"
  },
  {
    id: "BT-0312",
    slug: "glacial-ray",
    name: "Glacial Ray",
    type: FishType.Crowntail,
    color: "Icy Blue / White",
    gender: "Male",
    age: "5 Months",
    status: FishStatus.Available,
    price: 2250000,
    description: "An ethereal Crowntail Betta fish with translucent white and icy blue fin rays, illuminated beautifully against a pitch black background in a premium gallery style.",
    temperamentAndHealth: "Gentle yet responsive. Prominent spike structure with perfect straight growth. Acclimated to standard freshwater parameters (pH 6.9, Temp 79°F). Fed on frozen bloodworms and daphnia.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtfP-z5NNZbTpaV6N8OkMhGUrBQO0ZZuYgProMxi92wPMHdEaNVyg-LOiHIp588XTKwZ15EkgseaWtcviBarcdq6eP5CH1rPm1Z3jspARMblXTTg7bPkr3kUi01qxfoao-Acw-gc15KgOpLz5uBorbWIlDkonZXF-urJdQVI-NwNpAhDlj2H7WTvZsYTKHmW4XvoUPJV9CtXi1MtYAXKLTra9DREWNFdR2jtAKQXzo_FAirVpWnb04Ddm6UijoEbNk0oIwGuxXNytR",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAtfP-z5NNZbTpaV6N8OkMhGUrBQO0ZZuYgProMxi92wPMHdEaNVyg-LOiHIp588XTKwZ15EkgseaWtcviBarcdq6eP5CH1rPm1Z3jspARMblXTTg7bPkr3kUi01qxfoao-Acw-gc15KgOpLz5uBorbWIlDkonZXF-urJdQVI-NwNpAhDlj2H7WTvZsYTKHmW4XvoUPJV9CtXi1MtYAXKLTra9DREWNFdR2jtAKQXzo_FAirVpWnb04Ddm6UijoEbNk0oIwGuxXNytR"
    ],
    featured: false,
    createdAt: "2026-06-22T09:15:00Z"
  },
  {
    id: "BT-0105",
    slug: "eclipse-gold",
    name: "Eclipse Gold",
    type: FishType.Halfmoon,
    color: "Mustard Gas (Blue / Yellow)",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 2625000,
    description: "A vivid Mustard Gas Halfmoon Betta displaying its wide fin spread, featuring dark blue body and bright yellow fins with black edging. Shot against dark void for dramatic cinematic effect.",
    temperamentAndHealth: "Highly expressive, flares aggressively at tank mates. Beautiful dark edge contrasts against pure yellow. Swims with royal fluidity. Parameters: pH 6.8, Temp 78°F. Prefers high-protein dry pellet diet.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOw_loTYxlvqRohXzrFMSLKm4fXNNsFP4HoxqpxdBSxiWaHEtv6aJD0BTieFqFANLSJgQIyXaPK1KMVX-xPkF7m4XxA7aELCG2qOEvP3OyVmid10hfwyizFCycNI-EWnzHlQd27F4AAzxlQQLStu0QJIPpMfYSufQ2MMK_zWoYd_NmchHy1d10-5tMJVCx_zrgYFVETj6tjdtLEu6uVJi1CHRL9kuH0kivKAueWESHXl-yTGps8cmDFkdLXfdsq28cNqA0IEHWA1C6",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCOw_loTYxlvqRohXzrFMSLKm4fXNNsFP4HoxqpxdBSxiWaHEtv6aJD0BTieFqFANLSJgQIyXaPK1KMVX-xPkF7m4XxA7aELCG2qOEvP3OyVmid10hfwyizFCycNI-EWnzHlQd27F4AAzxlQQLStu0QJIPpMfYSufQ2MMK_zWoYd_NmchHy1d10-5tMJVCx_zrgYFVETj6tjdtLEu6uVJi1CHRL9kuH0kivKAueWESHXl-yTGps8cmDFkdLXfdsq28cNqA0IEHWA1C6"
    ],
    featured: false,
    createdAt: "2026-06-23T14:45:00Z"
  },
  {
    id: "BT-0812",
    slug: "aurelius",
    name: "Aurelius (Ignis Koi)",
    type: FishType.Plakat,
    color: "Marbled Orange / White",
    gender: "Male",
    age: "3.5 Months",
    status: FishStatus.Available,
    price: 2175000,
    description: "A gorgeous Koi Plakat showcasing a complex marbling pattern of fiery orange, deep onyx, and pristine white. Each scale cluster is completely unique, bringing natural abstract art into your tank.",
    temperamentAndHealth: "Flares vigorously. Energetic swimmer that explores all levels of the aquarium. Excellent scale layout and healthy fin margins. Parameters: pH 7.2, Temp 77.5°F. Fed premium brine shrimp.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuA21tfY3zYu9-9o2fvvRWaoQHe0Mjg6pOGOYNOvL04dxfB8VCc-cpXeItTL8eeaqcp0_NhF61R6-nQF9xq_72zrS2sRlZYBCT0Ia5Om9YRaJoDWWkUT9P5Oi1mJ70_zbNykZr3pRgSevDC4-kM3UnGG8A501uwCDvURmlISMKr647qMPf2OyIBIPo05hTgHs_u47VyQwhvoBwIMaftCxT08SpbEUVRHFSkCmNcOU4jOj3FcdAKm6OKZ-b2n1_gX5uVaWUD58imYW5ya",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA21tfY3zYu9-9o2fvvRWaoQHe0Mjg6pOGOYNOvL04dxfB8VCc-cpXeItTL8eeaqcp0_NhF61R6-nQF9xq_72zrS2sRlZYBCT0Ia5Om9YRaJoDWWkUT9P5Oi1mJ70_zbNykZr3pRgSevDC4-kM3UnGG8A501uwCDvURmlISMKr647qMPf2OyIBIPo05hTgHs_u47VyQwhvoBwIMaftCxT08SpbEUVRHFSkCmNcOU4jOj3FcdAKm6OKZ-b2n1_gX5uVaWUD58imYW5ya"
    ],
    featured: true,
    createdAt: "2026-06-24T08:00:00Z"
  },
  {
    id: "BT-0504",
    slug: "cerulean-spike",
    name: "Cerulean Spike",
    type: FishType.Crowntail,
    color: "Electric Blue",
    gender: "Male",
    age: "4.5 Months",
    status: FishStatus.Available,
    price: 1800000,
    description: "An impressive Crowntail specimen displaying highly saturated metallic royal blue rays. Its spikes are perfectly aligned and flare symmetrically to create a stunning crown silhouette.",
    temperamentAndHealth: "Displays sharp visual reflexes and flaring posture. Excellent fin elongation with zero damage. Hardened scales with perfect shimmer. Water conditions: pH 7.0, Temp 78°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAw8QDwrhB3s4f8tSJKCetPxrzZcxYSsA5lW6V9HNXHWDdUoMriKXm5iCPDdph1OZnhKn3ZeHq6nowXfy3xi6kAY3bTBM1geKmcH1QSODpev_IOgmJ1eY3eYYo1kHeHMRFN45slZJJzSSWz-4j5gCZJpzSrM7GJ0hJvmU_bq9cF_n14UEXzkQbcZg0_GBGfNweXQacwmqwLir3gBClNlunb9afJOzpg990YUo6Dv-IvWJVTmp4aGcYaX2tfFjNqPLVSgNl92Tba_KHm",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAw8QDwrhB3s4f8tSJKCetPxrzZcxYSsA5lW6V9HNXHWDdUoMriKXm5iCPDdph1OZnhKn3ZeHq6nowXfy3xi6kAY3bTBM1geKmcH1QSODpev_IOgmJ1eY3eYYo1kHeHMRFN45slZJJzSSWz-4j5gCZJpzSrM7GJ0hJvmU_bq9cF_n14UEXzkQbcZg0_GBGfNweXQacwmqwLir3gBClNlunb9afJOzpg990YUo6Dv-IvWJVTmp4aGcYaX2tfFjNqPLVSgNl92Tba_KHm"
    ],
    featured: false,
    createdAt: "2026-06-24T09:20:00Z"
  },
  {
    id: "BT-0019",
    slug: "crimson-tide",
    name: "Crimson Tide",
    type: FishType.Halfmoon,
    color: "Super Red",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Sold,
    price: 2700000,
    description: "A striking macro studio shot of a deep red Halfmoon Betta fish, fins fully flared like a blooming rose, dramatic lighting over a pitch-black background. High contrast, sharp focus, capturing the velvety texture of the fins.",
    temperamentAndHealth: "Extremely active flaring posture when in premium state. Finnage boasts deep overlapping layers resembling rose petals. Pristine health. Now housed in our Private Vault Collection.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQqCzNmSuXWQ37CH-Rl3_nD9duNn3iNRyHW3RhzBzR1_WPVW0iicr08nA7MZqSjihD6r-koot9iE-7YH6rsktfDaaEMD56Cna4s9q68RDjPn1JV9crmKuCou_Zh0xAM9MVrFEFexIfAbL-LDCe6qyKD2aWCanNAfQEh6kJWmG3drPwYym4EnHWICfE7cT4FxGy4VpXmne-xMIM2oq9rl4C_4ZjpDhiZNPkkzXkWm4jzvbZ1Jwo-nnMSEPZa-zJAUng_pCQeiS5mTrW",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQqCzNmSuXWQ37CH-Rl3_nD9duNn3iNRyHW3RhzBzR1_WPVW0iicr08nA7MZqSjihD6r-koot9iE-7YH6rsktfDaaEMD56Cna4s9q68RDjPn1JV9crmKuCou_Zh0xAM9MVrFEFexIfAbL-LDCe6qyKD2aWCanNAfQEh6kJWmG3drPwYym4EnHWICfE7cT4FxGy4VpXmne-xMIM2oq9rl4C_4ZjpDhiZNPkkzXkWm4jzvbZ1Jwo-nnMSEPZa-zJAUng_pCQeiS5mTrW"
    ],
    featured: true,
    createdAt: "2026-06-20T12:00:00Z"
  },
  {
    id: "BT-0911",
    slug: "nebula-galaxy",
    name: "Nebula",
    type: FishType.KoiGalaxy,
    color: "Galaxy Koi",
    gender: "Male",
    age: "3.5 Months",
    status: FishStatus.Available,
    price: 3150000,
    description: "A mesmerizing macro photo of a Galaxy Koi Betta fish swimming. The fish features a brilliant constellation of iridescent blue, red, and white scales against a sleek dark body.",
    temperamentAndHealth: "Highly territorial, constantly patrols. Energetic feeding response. Pristine condition with immaculate star-like marbling. Acclimated to pH 6.8, water temp 78°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgQBC1ktvUGnUf7ywPKhm-Tm6iPm9cWs3n9BtoWWerqfXz1DFkTC1Jg9c2ksm3u8xrKWMsYWvg16VCXveYryj__FXpuDzHiR4DjYPkBFjoTpqwwtXAQPCZ_KaL5bB066zlzK0Q6zfr9cRtuNrPgwbx1zrqyXl0pB6sMQ7p0AS88qf_ovjaD_jcuUePu1P4X5dnfZtBgIwCe_tLHJVLmQkrf-uXMW_l8xWecqPT3cylIi9-oEXNmdDcgEbI8DeI1wxoVKZNT_PQoa18",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgQBC1ktvUGnUf7ywPKhm-Tm6iPm9cWs3n9BtoWWerqfXz1DFkTC1Jg9c2ksm3u8xrKWMsYWvg16VCXveYryj__FXpuDzHiR4DjYPkBFjoTpqwwtXAQPCZ_KaL5bB066zlzK0Q6zfr9cRtuNrPgwbx1zrqyXl0pB6sMQ7p0AS88qf_ovjaD_jcuUePu1P4X5dnfZtBgIwCe_tLHJVLmQkrf-uXMW_l8xWecqPT3cylIi9-oEXNmdDcgEbI8DeI1wxoVKZNT_PQoa18"
    ],
    featured: false,
    createdAt: "2026-06-24T10:00:00Z"
  },
  {
    id: "BT-0071",
    slug: "xeno-alien",
    name: "Xeno",
    type: FishType.Alien,
    color: "Metallic Green / Black",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 2475000,
    description: "A breathtaking studio portrait of an Alien Betta fish, showcasing its metallic green and black armor-like scales. The fish is illuminated by a sharp spotlight that highlights its futuristic texture.",
    temperamentAndHealth: "Fast, agile swimmer. Possesses a calm demeanor but flares in a wider radius. Intense glow under specific lighting angles. Perfectly healthy. Water parameters: pH 6.7, Temp 78.5°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-SYT1KH9LdGSYrd1scOcUS-Oc5HpU_9_sC3llPs53Bwi_sgDGyNIsD4CEj-E3yld0MZ5_rxtQszuvE0tPW8ryahNfL6QvPVd6tWPEg8c0B3860jQTTg79PLRQ2KJLHaMyt5TujheKoMDVSFzUtEaj_CWrwuFPK4wVj6dZNmPTUJQ9FvHvYdS-hcRTdIZE3aYwMD4dXigZfb1NuXO6VS7ipBTy3pr-r-c67armkhHkU6UcOp4ksvT2wFHr9b71sqmh-lBj4XTYUGxB",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-SYT1KH9LdGSYrd1scOcUS-Oc5HpU_9_sC3llPs53Bwi_sgDGyNIsD4CEj-E3yld0MZ5_rxtQszuvE0tPW8ryahNfL6QvPVd6tWPEg8c0B3860jQTTg79PLRQ2KJLHaMyt5TujheKoMDVSFzUtEaj_CWrwuFPK4wVj6dZNmPTUJQ9FvHvYdS-hcRTdIZE3aYwMD4dXigZfb1NuXO6VS7ipBTy3pr-r-c67armkhHkU6UcOp4ksvT2wFHr9b71sqmh-lBj4XTYUGxB"
    ],
    featured: false,
    createdAt: "2026-06-24T11:00:00Z"
  },
  {
    id: "BT-0881",
    slug: "silk-whisper",
    name: "Silk Whisper",
    type: FishType.DumboEar,
    color: "Lavender / White",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Sold,
    price: 1950000,
    description: "A detailed close-up of an elegant Dumbo Ear Betta fish. Its massive pectoral fins look like white silk undulating softly in the water. The body is a rich lavender color.",
    temperamentAndHealth: "Extremely gentle, passive swimmer. Requires low water flow due to its massive ear-like pectoral fins. Flawless white color on pectoral wings. Selected for private collection.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCH74uuSybaJ6cYXaXgnzkaRlQaiHmeOLIYdNw5ONu3Xf9jql1pxh7_ygXBstVOIQVIrc63nLun80XmQQjgmgZmlHbxlagfwzp-o94g0cNcOP5T4qViAdPP0xyu--OArM90BnRk4oKSuPxwfuXxK6KxCAuWAA2OJAc9XvVxdhGzhgVjMiVxUdgtQl5hnWn1PKp3QMKfm7SRpFWCut2dIEQy65LqPIA3PhbODgEFNJVx6xFnVVrvZwNSqlweeMp0IG3tOtQ98_bqZH5",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCH74uuSybaJ6cYXaXgnzkaRlQaiHmeOLIYdNw5ONu3Xf9jql1pxh7_ygXBstVOIQVIrc63nLun80XmQQjgmgZmlHbxlagfwzp-o94g0cNcOP5T4qViAdPP0xyu--OArM90BnRk4oKSuPxwfuXxK6KxCAuWAA2OJAc9XvVxdhGzhgVjMiVxUdgtQl5hnWn1PKp3QMKfm7SRpFWCut2dIEQy65LqPIA3PhbODgEFNJVx6xFnVVrvZwNSqlweeMp0IG3tOtQ98_bqZH5"
    ],
    featured: false,
    createdAt: "2026-06-20T14:00:00Z"
  },
  {
    id: "BA-089",
    slug: "cerulean-ghost",
    name: "Cerulean Ghost",
    type: FishType.Plakat,
    color: "Blue Rim HMPK",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 6750000,
    description: "A striking high-resolution macro photograph of a Halfmoon Plakat Betta fish. The fish exhibits a deep, luminous indigo body with stark, contrasting pure white rims along its expansive fins.",
    temperamentAndHealth: "Very active flaring posture, excellent finnage integrity. Accustomed to live brine shrimp twice daily. Water conditions: pH 6.8, Temp 78°F. A prime collector's item.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOiAostI7-w7NbdJEm2p2-DVQocoXnB-BcHqGdbhKmiq2ATEhMc_gFzWO4bR9DveocX7waLgs1eO3tvGcrOY8jdMRu9CA2Pe-SgQg-rAv_6fj_MXUs_MhAsC4yHM-kto23xvMBYiGhac1h7G6TN5_CeLABIuoME1mwHcD5R7riRaM04K8DeAV0fwfIXD57rXTMxVZr9DPX0Kb7koiCR7Djyp4s_3P_cGNDP_Swsxx2dSo0t-MIht6GR66jc8dvFJq5OsiOH7oVAG7S",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAOiAostI7-w7NbdJEm2p2-DVQocoXnB-BcHqGdbhKmiq2ATEhMc_gFzWO4bR9DveocX7waLgs1eO3tvGcrOY8jdMRu9CA2Pe-SgQg-rAv_6fj_MXUs_MhAsC4yHM-kto23xvMBYiGhac1h7G6TN5_CeLABIuoME1mwHcD5R7riRaM04K8DeAV0fwfIXD57rXTMxVZr9DPX0Kb7koiCR7Djyp4s_3P_cGNDP_Swsxx2dSo0t-MIht6GR66jc8dvFJq5OsiOH7oVAG7S"
    ],
    featured: true,
    createdAt: "2026-06-25T07:10:00Z"
  },
  {
    id: "BA-072",
    slug: "crimson-crown-admin",
    name: "Crimson Crown",
    type: FishType.Crowntail,
    color: "Red Crowntail",
    gender: "Male",
    age: "5 Months",
    status: FishStatus.Archived,
    price: 4800000,
    description: "A dramatic profile shot of a Crowntail Betta fish featuring rich, velvety crimson red coloration throughout its spiked, elaborate finnage. Moody, museum-quality atmosphere.",
    temperamentAndHealth: "Stunning active flaring structure. Elongated rays are fully intact and highly resilient. Preserved inside archive databases. Parameters: pH 6.9, Temp 77°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAm05GrPF6BNjsbLgTejSJnc-rM7WKmjkz3-7Cny8b8QLofz4tsC5DBYlJ1gG_Sa8WZKxeIydEYfnkHxA_uI-VBS4BE51tzx8rqjFxrPIjrA0iIVFwxzojHiQDMpROMJP5GZAYbRZWGIr_LLTF30HakejLuGikiWwsKmo64fDvN-NxQWS08vdVbchNaFx_wn78jG1G_Qv3QZWc-HqHrOKP04X_zIaIVIzBim3jMf9G9VmIDxhu6vg7jA9M7p2dTk9OIAteq8V29y3xt",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAm05GrPF6BNjsbLgTejSJnc-rM7WKmjkz3-7Cny8b8QLofz4tsC5DBYlJ1gG_Sa8WZKxeIydEYfnkHxA_uI-VBS4BE51tzx8rqjFxrPIjrA0iIVFwxzojHiQDMpROMJP5GZAYbRZWGIr_LLTF30HakejLuGikiWwsKmo64fDvN-NxQWS08vdVbchNaFx_wn78jG1G_Qv3QZWc-HqHrOKP04X_zIaIVIzBim3jMf9G9VmIDxhu6vg7jA9M7p2dTk9OIAteq8V29y3xt"
    ],
    featured: false,
    createdAt: "2026-06-25T07:20:00Z"
  },
  {
    id: "BA-091",
    slug: "nebula-flare-admin",
    name: "Nebula Flare",
    type: FishType.KoiGalaxy,
    color: "Galaxy Koi Plakat",
    gender: "Male",
    age: "3.5 Months",
    status: FishStatus.Available,
    price: 8250000,
    description: "A mesmerizing top-down view of a Galaxy Koi Betta fish swimming in an obsidian black tank. The fish's body is a canvas of chaotic, beautiful orange, black, and teal scales.",
    temperamentAndHealth: "Extremely reactive and aggressive flaring behavior. Perfectly healthy with no signs of illness. Acclimated to standard acidic conditions pH 6.5. Fed with freeze-dried daphnia.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjSiVpQ6N2dNPMbPye-cjiA2jKvawJyb6175btWb7CnXmVyOCFeNYe-djnSps4y3dUpmm-7VKlqp6aYR2_bXQb3lUO9TbZvMpfuL2B8QpGP_aCuU8b24O_WKH3B1NrdfdOiADm7lWQPeA14oaZ9F_s5TlSmCb7wSyiGZ-c0M-9VersMB9UHvOqDG2lrab-L5FwtsbHGOWUebZso0XS2iOrSPTMS6KIEEXlYVLH5YUyr6a748F3pKyENNGsEWZSJtTS9voTxYTA_5jf",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBjSiVpQ6N2dNPMbPye-cjiA2jKvawJyb6175btWb7CnXmVyOCFeNYe-djnSps4y3dUpmm-7VKlqp6aYR2_bXQb3lUO9TbZvMpfuL2B8QpGP_aCuU8b24O_WKH3B1NrdfdOiADm7lWQPeA14oaZ9F_s5TlSmCb7wSyiGZ-c0M-9VersMB9UHvOqDG2lrab-L5FwtsbHGOWUebZso0XS2iOrSPTMS6KIEEXlYVLH5YUyr6a748F3pKyENNGsEWZSJtTS9voTxYTA_5jf"
    ],
    featured: true,
    createdAt: "2026-06-25T07:30:00Z"
  },
  
  /* --- 10 ADDITIONAL PREMIUM FISH SPECIMENS (TOTAL 23 SPECIMENS) --- */
  {
    id: "BA-1001",
    slug: "supernova-koi-galaxy",
    name: "Supernova",
    type: FishType.KoiGalaxy,
    color: "Vibrant Orange / Metallic Blue / White",
    gender: "Male",
    age: "4.5 Months",
    status: FishStatus.Available,
    price: 3500000,
    description: "An absolute masterpiece of a Koi Galaxy Betta. Its body is splashed with bright sunset orange, coal black accents, and covered with a dazzling array of electric turquoise metallic galaxy scales.",
    temperamentAndHealth: "Extremely territorial with an aggressive, symmetric flare. Excellent finnage expansion. Lives comfortably in pH 6.8, water temp 78°F. Prefers mosquito larvae.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgQBC1ktvUGnUf7ywPKhm-Tm6iPm9cWs3n9BtoWWerqfXz1DFkTC1Jg9c2ksm3u8xrKWMsYWvg16VCXveYryj__FXpuDzHiR4DjYPkBFjoTpqwwtXAQPCZ_KaL5bB066zlzK0Q6zfr9cRtuNrPgwbx1zrqyXl0pB6sMQ7p0AS88qf_ovjaD_jcuUePu1P4X5dnfZtBgIwCe_tLHJVLmQkrf-uXMW_l8xWecqPT3cylIi9-oEXNmdDcgEbI8DeI1wxoVKZNT_PQoa18",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgQBC1ktvUGnUf7ywPKhm-Tm6iPm9cWs3n9BtoWWerqfXz1DFkTC1Jg9c2ksm3u8xrKWMsYWvg16VCXveYryj__FXpuDzHiR4DjYPkBFjoTpqwwtXAQPCZ_KaL5bB066zlzK0Q6zfr9cRtuNrPgwbx1zrqyXl0pB6sMQ7p0AS88qf_ovjaD_jcuUePu1P4X5dnfZtBgIwCe_tLHJVLmQkrf-uXMW_l8xWecqPT3cylIi9-oEXNmdDcgEbI8DeI1wxoVKZNT_PQoa18"
    ],
    featured: true,
    createdAt: "2026-06-25T08:00:00Z"
  },
  {
    id: "BA-1002",
    slug: "solaris-koi-galaxy",
    name: "Solaris",
    type: FishType.KoiGalaxy,
    color: "Gold / Yellow / Black",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 3200000,
    description: "A highly sought-after yellow-base Koi Galaxy, featuring brilliant sunshine scales interspersed with bold coal-black spots and subtle copper starburst iridescence.",
    temperamentAndHealth: "Highly alert, responds instantly to finger movements. Impeccable health with smooth, glossy scaling. Parameters: pH 7.0, Temp 77.5°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjSiVpQ6N2dNPMbPye-cjiA2jKvawJyb6175btWb7CnXmVyOCFeNYe-djnSps4y3dUpmm-7VKlqp6aYR2_bXQb3lUO9TbZvMpfuL2B8QpGP_aCuU8b24O_WKH3B1NrdfdOiADm7lWQPeA14oaZ9F_s5TlSmCb7wSyiGZ-c0M-9VersMB9UHvOqDG2lrab-L5FwtsbHGOWUebZso0XS2iOrSPTMS6KIEEXlYVLH5YUyr6a748F3pKyENNGsEWZSJtTS9voTxYTA_5jf",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBjSiVpQ6N2dNPMbPye-cjiA2jKvawJyb6175btWb7CnXmVyOCFeNYe-djnSps4y3dUpmm-7VKlqp6aYR2_bXQb3lUO9TbZvMpfuL2B8QpGP_aCuU8b24O_WKH3B1NrdfdOiADm7lWQPeA14oaZ9F_s5TlSmCb7wSyiGZ-c0M-9VersMB9UHvOqDG2lrab-L5FwtsbHGOWUebZso0XS2iOrSPTMS6KIEEXlYVLH5YUyr6a748F3pKyENNGsEWZSJtTS9voTxYTA_5jf"
    ],
    featured: false,
    createdAt: "2026-06-25T08:10:00Z"
  },
  {
    id: "BA-1003",
    slug: "orion-koi-galaxy",
    name: "Orion",
    type: FishType.KoiGalaxy,
    color: "Tricolor Marbled Galaxy",
    gender: "Male",
    age: "3.5 Months",
    status: FishStatus.Available,
    price: 2850000,
    description: "Exhibiting an intricate grid of candy red and alabaster white marbling, with stellar star-like metallic dots across its fins and back.",
    temperamentAndHealth: "Fast, energetic swimmer with highly robust territorial patterns. Completely clean gill operations, no stress lines. Water: pH 6.9, Temp 78°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuA21tfY3zYu9-9o2fvvRWaoQHe0Mjg6pOGOYNOvL04dxfB8VCc-cpXeItTL8eeaqcp0_NhF61R6-nQF9xq_72zrS2sRlZYBCT0Ia5Om9YRaJoDWWkUT9P5Oi1mJ70_zbNykZr3pRgSevDC4-kM3UnGG8A501uwCDvURmlISMKr647qMPf2OyIBIPo05hTgHs_u47VyQwhvoBwIMaftCxT08SpbEUVRHFSkCmNcOU4jOj3FcdAKm6OKZ-b2n1_gX5uVaWUD58imYW5ya",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA21tfY3zYu9-9o2fvvRWaoQHe0Mjg6pOGOYNOvL04dxfB8VCc-cpXeItTL8eeaqcp0_NhF61R6-nQF9xq_72zrS2sRlZYBCT0Ia5Om9YRaJoDWWkUT9P5Oi1mJ70_zbNykZr3pRgSevDC4-kM3UnGG8A501uwCDvURmlISMKr647qMPf2OyIBIPo05hTgHs_u47VyQwhvoBwIMaftCxT08SpbEUVRHFSkCmNcOU4jOj3FcdAKm6OKZ-b2n1_gX5uVaWUD58imYW5ya"
    ],
    featured: false,
    createdAt: "2026-06-25T08:20:00Z"
  },
  {
    id: "BA-1004",
    slug: "starlight-queen-koi-galaxy",
    name: "Starlight Queen",
    type: FishType.KoiGalaxy,
    color: "Pink / Lavender / Gold",
    gender: "Female",
    age: "4 Months",
    status: FishStatus.Available,
    price: 2100000,
    description: "An exquisite female Koi Galaxy Betta showcasing premium candy-pink base with glittering pearl galaxy spots. Calm temperament, highly active and healthy.",
    temperamentAndHealth: "Very social and curious, explores all corners of the container. Peaceful disposition. Pristine fin structures. Acclimated to pH 7.1, Temp 77.8°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCH74uuSybaJ6cYXaXgnzkaRlQaiHmeOLIYdNw5ONu3Xf9jql1pxh7_ygXBstVOIQVIrc63nLun80XmQQjgmgZmlHbxlagfwzp-o94g0cNcOP5T4qViAdPP0xyu--OArM90BnRk4oKSuPxwfuXxK6KxCAuWAA2OJAc9XvVxdhGzhgVjMiVxUdgtQl5hnWn1PKp3QMKfm7SRpFWCut2dIEQy65LqPIA3PhbODgEFNJVx6xFnVVrvZwNSqlweeMp0IG3tOtQ98_bqZH5",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCH74uuSybaJ6cYXaXgnzkaRlQaiHmeOLIYdNw5ONu3Xf9jql1pxh7_ygXBstVOIQVIrc63nLun80XmQQjgmgZmlHbxlagfwzp-o94g0cNcOP5T4qViAdPP0xyu--OArM90BnRk4oKSuPxwfuXxK6KxCAuWAA2OJAc9XvVxdhGzhgVjMiVxUdgtQl5hnWn1PKp3QMKfm7SRpFWCut2dIEQy65LqPIA3PhbODgEFNJVx6xFnVVrvZwNSqlweeMp0IG3tOtQ98_bqZH5"
    ],
    featured: false,
    createdAt: "2026-06-25T08:30:00Z"
  },
  {
    id: "BA-1005",
    slug: "aura-halfmoon",
    name: "Aura",
    type: FishType.Halfmoon,
    color: "Iridescent Cyan",
    gender: "Female",
    age: "4 Months",
    status: FishStatus.Available,
    price: 1600000,
    description: "A majestic female Halfmoon with symmetrical wide fan spread in high-contrast turquoise. Flaring beautifully with smooth, silky transitions.",
    temperamentAndHealth: "Active and flaring beautifully. Pristine scale lines. Fully acclimated to premium live foods and dry flakes. Parameters: pH 6.8, Temp 78°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAf35tWzttCvtN-rWDHxH1JiSFrppNodZXD3ccV1rJo1PXgFzUZ2CHVfigjo2F4pWWuxV09miRHwYoqTrm_9kjuqIkrzoApe4GdUDt3-qwidTBjLiGookNAtwAYZHsBsmKhq6q0nwxZPD8o1azzgyeSnOm5Frk0VbHYO-eDXOi-_qC7irfmyooO2p5p9tteEgkorDHmqGUx2DZUFV14Z7kpqx1YHcA5DsvqMc6qJR57S-zr_2Cr7jAfLku93jItqW9bRCeeC3iHO5BV",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAf35tWzttCvtN-rWDHxH1JiSFrppNodZXD3ccV1rJo1PXgFzUZ2CHVfigjo2F4pWWuxV09miRHwYoqTrm_9kjuqIkrzoApe4GdUDt3-qwidTBjLiGookNAtwAYZHsBsmKhq6q0nwxZPD8o1azzgyeSnOm5Frk0VbHYO-eDXOi-_qC7irfmyooO2p5p9tteEgkorDHmqGUx2DZUFV14Z7kpqx1YHcA5DsvqMc6qJR57S-zr_2Cr7jAfLku93jItqW9bRCeeC3iHO5BV"
    ],
    featured: false,
    createdAt: "2026-06-25T08:40:00Z"
  },
  {
    id: "BA-1006",
    slug: "ignis-plakat",
    name: "Ignis",
    type: FishType.Plakat,
    color: "Copper / Deep Onyx",
    gender: "Male",
    age: "3.5 Months",
    status: FishStatus.Available,
    price: 1950000,
    description: "Vigorous Plakat Betta with thick metallic dragon scales covering its body. Deep orange-red fin endings creating a fire-halo effect.",
    temperamentAndHealth: "Extremely robust body, energetic territory patrol. Shows flawless metallic coating. Parameters: pH 7.0, Temp 78°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyJBWvRPSa27f-bCtt0VLcCia26B8EfAH0x80hAkBuu-nBkvuMTN3629PjA5_B-rK-_FyOdz2I_Tinhe0-4IW-yvvMNLIL_GCFsts52oIkVw3ifevKARAwzorliv0ZcucP4JY5aiuh0rU6jAMuSgLYjcE2isoREfTv26ypkr-I2pUGdmE6Yf3i1jeUrfs3270SRVadAp05l-pNCWkvEb-1cW1DZfnQc9HFoJ0u8Qk3mrB70KpzHCamYCODc6Fmz2GnicOLJiumS4v7",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyJBWvRPSa27f-bCtt0VLcCia26B8EfAH0x80hAkBuu-nBkvuMTN3629PjA5_B-rK-_FyOdz2I_Tinhe0-4IW-yvvMNLIL_GCFsts52oIkVw3ifevKARAwzorliv0ZcucP4JY5aiuh0rU6jAMuSgLYjcE2isoREfTv26ypkr-I2pUGdmE6Yf3i1jeUrfs3270SRVadAp05l-pNCWkvEb-1cW1DZfnQc9HFoJ0u8Qk3mrB70KpzHCamYCODc6Fmz2GnicOLJiumS4v7"
    ],
    featured: false,
    createdAt: "2026-06-25T08:50:00Z"
  },
  {
    id: "BA-1007",
    slug: "frost-crown",
    name: "Frost Crown",
    type: FishType.Crowntail,
    color: "Icy Platinum / Violet",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 1800000,
    description: "Extremely sharp ray comb layout with magnificent white-blue tips. Fins spread symmetrically like frosted icy crystal lines.",
    temperamentAndHealth: "Responsive and active. Ray extensions are long and structurally symmetrical with zero deformities. pH 6.9, Temp 79°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtfP-z5NNZbTpaV6N8OkMhGUrBQO0ZZuYgProMxi92wPMHdEaNVyg-LOiHIp588XTKwZ15EkgseaWtcviBarcdq6eP5CH1rPm1Z3jspARMblXTTg7bPkr3kUi01qxfoao-Acw-gc15KgOpLz5uBorbWIlDkonZXF-urJdQVI-NwNpAhDlj2H7WTvZsYTKHmW4XvoUPJV9CtXi1MtYAXKLTra9DREWNFdR2jtAKQXzo_FAirVpWnb04Ddm6UijoEbNk0oIwGuxXNytR",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAtfP-z5NNZbTpaV6N8OkMhGUrBQO0ZZuYgProMxi92wPMHdEaNVyg-LOiHIp588XTKwZ15EkgseaWtcviBarcdq6eP5CH1rPm1Z3jspARMblXTTg7bPkr3kUi01qxfoao-Acw-gc15KgOpLz5uBorbWIlDkonZXF-urJdQVI-NwNpAhDlj2H7WTvZsYTKHmW4XvoUPJV9CtXi1MtYAXKLTra9DREWNFdR2jtAKQXzo_FAirVpWnb04Ddm6UijoEbNk0oIwGuxXNytR"
    ],
    featured: false,
    createdAt: "2026-06-25T09:00:00Z"
  },
  {
    id: "BA-1008",
    slug: "genesis-alien",
    name: "Genesis",
    type: FishType.Alien,
    color: "Emerald Steel Alien",
    gender: "Male",
    age: "4.5 Months",
    status: FishStatus.Available,
    price: 2600000,
    description: "A high-grade wild hybrid showcasing flawless armor-like steel scales and iridescent glowing mask patterns. Swims with royal composure.",
    temperamentAndHealth: "Very fast and agile. Demonstrates brilliant iridescent colorations that shift from green to deep cobalt. pH 6.7, Temp 78°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-SYT1KH9LdGSYrd1scOcUS-Oc5HpU_9_sC3llPs53Bwi_sgDGyNIsD4CEj-E3yld0MZ5_rxtQszuvE0tPW8ryahNfL6QvPVd6tWPEg8c0B3860jQTTg79PLRQ2KJLHaMyt5TujheKoMDVSFzUtEaj_CWrwuFPK4wVj6dZNmPTUJQ9FvHvYdS-hcRTdIZE3aYwMD4dXigZfb1NuXO6VS7ipBTy3pr-r-c67armkhHkU6UcOp4ksvT2wFHr9b71sqmh-lBj4XTYUGxB",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-SYT1KH9LdGSYrd1scOcUS-Oc5HpU_9_sC3llPs53Bwi_sgDGyNIsD4CEj-E3yld0MZ5_rxtQszuvE0tPW8ryahNfL6QvPVd6tWPEg8c0B3860jQTTg79PLRQ2KJLHaMyt5TujheKoMDVSFzUtEaj_CWrwuFPK4wVj6dZNmPTUJQ9FvHvYdS-hcRTdIZE3aYwMD4dXigZfb1NuXO6VS7ipBTy3pr-r-c67armkhHkU6UcOp4ksvT2wFHr9b71sqmh-lBj4XTYUGxB"
    ],
    featured: false,
    createdAt: "2026-06-25T09:10:00Z"
  },
  {
    id: "BA-1009",
    slug: "velvet-whisper",
    name: "Velvet Whisper",
    type: FishType.DumboEar,
    color: "Royal Lavender / Cream",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 1700000,
    description: "Peculiar elephant ear structure with heavy, layered, cloud-like white pectoral fins. Very gentle swimmer that likes calm environments.",
    temperamentAndHealth: "Extremely peaceful, slow swimmer. Requires light filtration output to prevent dragging its heavy beautiful ears. pH 6.8, Temp 78.5°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCH74uuSybaJ6cYXaXgnzkaRlQaiHmeOLIYdNw5ONu3Xf9jql1pxh7_ygXBstVOIQVIrc63nLun80XmQQjgmgZmlHbxlagfwzp-o94g0cNcOP5T4qViAdPP0xyu--OArM90BnRk4oKSuPxwfuXxK6KxCAuWAA2OJAc9XvVxdhGzhgVjMiVxUdgtQl5hnWn1PKp3QMKfm7SRpFWCut2dIEQy65LqPIA3PhbODgEFNJVx6xFnVVrvZwNSqlweeMp0IG3tOtQ98_bqZH5",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCH74uuSybaJ6cYXaXgnzkaRlQaiHmeOLIYdNw5ONu3Xf9jql1pxh7_ygXBstVOIQVIrc63nLun80XmQQjgmgZmlHbxlagfwzp-o94g0cNcOP5T4qViAdPP0xyu--OArM90BnRk4oKSuPxwfuXxK6KxCAuWAA2OJAc9XvVxdhGzhgVjMiVxUdgtQl5hnWn1PKp3QMKfm7SRpFWCut2dIEQy65LqPIA3PhbODgEFNJVx6xFnVVrvZwNSqlweeMp0IG3tOtQ98_bqZH5"
    ],
    featured: false,
    createdAt: "2026-06-25T09:20:00Z"
  },
  {
    id: "BA-1010",
    slug: "sapphire-halo",
    name: "Sapphire Halo",
    type: FishType.Plakat,
    color: "Blue Rim White",
    gender: "Male",
    age: "4 Months",
    status: FishStatus.Available,
    price: 4900000,
    description: "The pinnacle of Blue Rim breeding. A flawless opaque body with thick, deep sapphire border coloring along the edges of all fins. Collector choice.",
    temperamentAndHealth: "Vigorously active and flares frequently. Possesses perfect balance between body width and fin proportions. pH 6.9, Temp 78.2°F.",
    imageCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOiAostI7-w7NbdJEm2p2-DVQocoXnB-BcHqGdbhKmiq2ATEhMc_gFzWO4bR9DveocX7waLgs1eO3tvGcrOY8jdMRu9CA2Pe-SgQg-rAv_6fj_MXUs_MhAsC4yHM-kto23xvMBYiGhac1h7G6TN5_CeLABIuoME1mwHcD5R7riRaM04K8DeAV0fwfIXD57rXTMxVZr9DPX0Kb7koiCR7Djyp4s_3P_cGNDP_Swsxx2dSo0t-MIht6GR66jc8dvFJq5OsiOH7oVAG7S",
    galleryImages: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAOiAostI7-w7NbdJEm2p2-DVQocoXnB-BcHqGdbhKmiq2ATEhMc_gFzWO4bR9DveocX7waLgs1eO3tvGcrOY8jdMRu9CA2Pe-SgQg-rAv_6fj_MXUs_MhAsC4yHM-kto23xvMBYiGhac1h7G6TN5_CeLABIuoME1mwHcD5R7riRaM04K8DeAV0fwfIXD57rXTMxVZr9DPX0Kb7koiCR7Djyp4s_3P_cGNDP_Swsxx2dSo0t-MIht6GR66jc8dvFJq5OsiOH7oVAG7S"
    ],
    featured: true,
    createdAt: "2026-06-25T09:30:00Z"
  }
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: "act-1",
    title: "New Subject Added",
    description: "Galaxy Koi Plakat (#BA-091) drafted into inventory. Awaiting final photography.",
    time: "10:42 AM Today",
    icon: "add_circle"
  },
  {
    id: "act-2",
    title: "Acquisition Completed",
    description: "Subject #BA-072 transferred to collector vault. Transaction ID: TXN-8829.",
    time: "Yesterday, 4:15 PM",
    icon: "shopping_bag"
  },
  {
    id: "act-3",
    title: "Metadata Updated",
    description: "Revised strain description for #BA-044 to better reflect finnage quality.",
    time: "Oct 24, 2024",
    icon: "edit"
  }
];
