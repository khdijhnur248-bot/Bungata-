/* =====================================================================
   Bungata - Bunga Kita  |  Flower catalogue data (js/flowers.js)
   ---------------------------------------------------------------------
   All botanical names follow accepted usage. Cultural claims are kept
   honest: widely documented pan-Indonesian uses are stated as such;
   specific Makassar / South Sulawesi customs are flagged with
   verificationStatus where reliable local documentation could not be
   confirmed. Growing areas are RESEARCH REFERENCES, not confirmed
   natural habitats for every species (see each entry's habitatType).
   ===================================================================== */

window.BUNGATA_FLOWERS = [
  {
    id: "hibiscus",
    localName: "Bunga Eja",
    commonName: "Hibiscus / Chinese Hibiscus",
    indonesianName: "Kembang Sepatu",
    scientificName: "Hibiscus rosa-sinensis",
    family: "Malvaceae",
    image: "assets/images/hibiscus.jpg",
    imageAlt: "Close-up photograph of a red Hibiscus rosa-sinensis flower with a prominent central staminal column.",
    shortDesc:
      "A familiar trumpet-shaped bloom of Makassar's home gardens, loved for its large, vivid petals and long central staminal column.",
    colors: ["eja", "kuning", "pink", "orange"],
    fragrance: "none",
    culturalStatus: "ornamental",
    areas: ["Makassar", "Tamalate", "Panakkukang"],
    habitatType: "commonly-cultivated",
    featured: true,
    botanical: {
      description:
        "Hibiscus rosa-sinensis is an evergreen shrub or small tree in the mallow family, grown widely as an ornamental across the tropics. Each flower is large and trumpet-shaped, with five broad petals fused at the base and a long, prominent staminal column rising from the centre that carries the pollen. The leaves are glossy, broad and toothed.",
      characteristics: [
        "Large, showy, trumpet-shaped flowers.",
        "A long central staminal column that extends well beyond the petals.",
        "Broad, glossy green, slightly toothed leaves.",
        "A bushy, branching shrub that responds well to pruning."
      ],
      flowerColors:
        "Most commonly red, but cultivated forms also appear in yellow, pink, orange, white and blended colours.",
      fragrance:
        "Most cultivars have little to no noticeable scent; the flower is grown for colour rather than fragrance.",
      growingEnvironment:
        "Tropical and subtropical climates. It prefers full sun, warm temperatures and well-drained soil, and tolerates the heat and humidity of coastal Makassar well.",
      distribution:
        "The exact wild origin of Hibiscus rosa-sinensis is uncertain and it is often treated as a plant of hybrid origin in tropical Asia. It is now extensively cultivated throughout the tropics, including across Indonesia."
    },
    cultural: {
      significance:
        "In Indonesia the plant is a very common ornamental, known popularly as 'kembang sepatu'. Hibiscus rosa-sinensis is the national flower of neighbouring Malaysia (the 'bunga raya').",
      traditionalUse:
        "Widely planted in home and street gardens for decoration. Specific ceremonial or customary role within Makassar tradition: Further research required.",
      status: "General ornamental plant. No officially recognised Makassar customary status confirmed."
    },
    verification: {
      label: "Cultural role in Makassar",
      note: "Hibiscus is well documented as a popular ornamental across Indonesia, but a specific ceremonial or customary role in Makassar could not be verified from reliable sources."
    }
  },

  {
    id: "champaca",
    localName: "Bunga Campaga",
    commonName: "Yellow Champaca",
    indonesianName: "Cempaka",
    scientificName: "Magnolia champaca",
    family: "Magnoliaceae",
    image: "assets/images/champaca.jpg",
    imageAlt: "Photograph of Magnolia champaca flowers, golden-yellow with narrow elongated petals.",
    shortDesc:
      "A fragrant tropical tree whose golden-yellow blossoms are closely associated with South Sulawesi's ceremonial life and older gardens.",
    colors: ["kuning", "orange"],
    fragrance: "strong",
    culturalStatus: "association",
    areas: ["Gowa", "Maros", "Biringkanaya", "Manggala", "Malino"],
    habitatType: "commonly-cultivated",
    featured: true,
    botanical: {
      description:
        "Magnolia champaca (formerly Michelia champaca) is a tall tropical evergreen tree in the magnolia family. Its flowers are made up of narrow, elongated tepals and open to a warm yellow or golden-orange. The scent is powerful and sweet, carrying some distance on warm air.",
      characteristics: [
        "Yellow to golden-orange flowers with narrow, elongated petals (tepals).",
        "A strong, distinctive, sweet fragrance.",
        "A medium to large tropical evergreen tree with glossy leaves.",
        "Flowers open along the branches rather than in large clusters."
      ],
      flowerColors: "Yellow to golden-orange; an orange-flowered form also occurs.",
      fragrance:
        "Strong and distinctive, sweet and spicy; one of the most fragrant flowers of the region.",
      growingEnvironment:
        "Tropical lowland to lower montane climates. It grows in full sun to partial shade and prefers well-drained soil; it is often found in home and traditional-house gardens.",
      distribution:
        "Native to South and Southeast Asia (including parts of India and Indonesia) and widely cultivated across the tropics."
    },
    cultural: {
      significance:
        "Across much of Indonesia the fragrant flowers of cempaka are used in ceremonies, weddings and as offerings. In South Sulawesi the flower is widely associated with traditional ceremonies such as mappacci and wedding adornment, and is reported near older burial grounds, traditional houses and the Gowa-Maros border area.",
      traditionalUse:
        "Reported uses include fragrant flower offerings, scattering traditions and bridal adornment. The specific form and sequence of these uses in Makassar custom: Further research required; readers should distinguish documented South Sulawesi practice from broader Indonesian tradition.",
      status:
        "Cultural association widely reported; not confirmed as an officially recognised customary flower without further documentation."
    },
    verification: {
      label: "Specific Makassar ceremonial role",
      note: "Champaca's general ceremonial and fragrance uses across Indonesia are well documented. Its precise role in Makassar mappacci and related customs needs primary-source verification before being stated as confirmed custom."
    }
  },

  {
    id: "jasmine",
    localName: "Bunga Pute",
    commonName: "Arabian Jasmine",
    indonesianName: "Melati",
    scientificName: "Jasminum sambac",
    family: "Oleaceae",
    image: "assets/images/jasmine.jpg",
    imageAlt: "Photograph of Jasminum sambac, small white waxy jasmine flowers with overlapping petals.",
    shortDesc:
      "Indonesia's national flower: small, intensely fragrant white blossoms tended in residential gardens across Makassar.",
    colors: ["pute"],
    fragrance: "strong",
    culturalStatus: "documented",
    areas: ["Mariso", "Mamajang", "Rappocini", "Makassar"],
    habitatType: "commonly-cultivated",
    featured: true,
    botanical: {
      description:
        "Jasminum sambac is a small evergreen shrub or climber in the olive family. Its flowers are small, waxy and white, opening at night and lasting into the morning. Depending on the variety they may be single, semi-double or fully double, with overlapping petals.",
      characteristics: [
        "Small, waxy, pure-white flowers.",
        "Usually five or more overlapping petals, depending on the variety (single to double forms).",
        "A strong, sweet fragrance, strongest in the evening.",
        "Small, glossy green leaves on a sprawling or climbing shrub."
      ],
      flowerColors: "White.",
      fragrance:
        "Strong, sweet and heady, intensifying in the evening; one of the most celebrated floral scents in the tropics.",
      growingEnvironment:
        "Tropical climates. It thrives in full sun to partial shade with regular moisture and well-drained soil, and is commonly grown in residential gardens.",
      distribution:
        "The wild origin is debated; it is widely treated as native to southern Asia and is extensively cultivated across the tropics, including throughout Indonesia."
    },
    cultural: {
      significance:
        "Melati (Jasminum sambac) is Indonesia's national flower, designated 'puspa bangsa' (flower of the nation). It is used throughout the country in weddings, ceremonies, garlands, hair adornment and offerings.",
      traditionalUse:
        "Documented pan-Indonesian use in bridal adornment, prayer offerings and decorative garlands. In Makassar it is grown in residential gardens and used as part of broader Indonesian ceremonial tradition; distinctively Makassar-specific customs: Further research required.",
      status:
        "Documented traditional use (national flower of Indonesia). Not separately classified as a specifically Makassar customary flower."
    },
    verification: {
      label: "Distinct Makassar-specific customs",
      note: "Jasmine's national-flower status and pan-Indonesian ceremonial uses are well documented. Any specifically Makassar-local customs beyond the shared Indonesian tradition require further primary-source research."
    }
  },

  {
    id: "ylang-ylang",
    localName: "Bunga Kenanga",
    commonName: "Ylang-Ylang",
    indonesianName: "Kenanga",
    scientificName: "Cananga odorata",
    family: "Annonaceae",
    image: "assets/images/ylang-ylang.jpg",
    imageAlt: "Photograph of Cananga odorata (ylang-ylang) flowers with long narrow drooping greenish-yellow petals.",
    shortDesc:
      "A tall tropical tree whose drooping, greenish-yellow petals carry one of the most prized floral scents in the world.",
    colors: ["green", "kuning"],
    fragrance: "strong",
    culturalStatus: "association",
    areas: ["Manggala", "Tamalanrea", "Gowa"],
    habitatType: "commonly-cultivated",
    featured: false,
    botanical: {
      description:
        "Cananga odorata is a fast-growing tropical evergreen tree in the custard-apple family. Its flowers hang in drooping clusters, each with six long, narrow, twisting petals that change from greenish to yellow as they mature. The scent is intense, sweet and exotic.",
      characteristics: [
        "Long, narrow, drooping petals that curl and twist.",
        "Greenish-yellow flowers maturing to yellow.",
        "A distinctive, intense sweet fragrance prized in perfumery.",
        "A medium to large tropical tree with a spreading canopy."
      ],
      flowerColors: "Greenish-yellow, maturing to yellow.",
      fragrance:
        "Strong and distinctive, sweet and rich; ylang-ylang essential oil is one of the most important natural perfumery materials.",
      growingEnvironment:
        "Tropical lowland climates. It grows in full sun and well-drained soil and can become a substantial tree.",
      distribution:
        "Native to Southeast Asia (including Malaysia, Indonesia and the Philippines) and widely cultivated across the tropics."
    },
    cultural: {
      significance:
        "Across Indonesia, kenanga flowers are used in ceremonies, weddings and traditional decoration, and the tree is valued for its fragrance. Ylang-ylang oil is an important perfumery and aromatherapy material worldwide.",
      traditionalUse:
        "Reported uses include fragrant flower arrangements and ceremonial decoration, drawing on the flower's strong scent. Specific Makassar ceremonial customs: Further research required.",
      status:
        "Cultural association through fragrance; not confirmed as an officially recognised Makassar customary flower without further documentation."
    },
    verification: {
      label: "Specific Makassar ceremonial use",
      note: "Ylang-ylang's fragrance and general Indonesian ceremonial uses are well documented. Specific Makassar customary uses need primary-source verification."
    }
  },

  {
    id: "black-orchid",
    localName: "Anggrek Hitam",
    commonName: "Black Orchid",
    indonesianName: "Anggrek Hitam",
    scientificName: "Coelogyne pandurata",
    family: "Orchidaceae",
    image: "assets/images/black-orchid.jpg",
    imageAlt: "Photograph of Coelogyne pandurata, the black orchid, with green petals and a dark-marked lip.",
    shortDesc:
      "A rare, protected epiphytic orchid named for the dark markings on its lip &mdash; a conservation icon rather than a garden flower.",
    colors: ["green", "other"],
    fragrance: "mild",
    culturalStatus: "unverified",
    areas: ["Maros", "Malino", "Gowa"],
    habitatType: "conservation-collection",
    featured: true,
    botanical: {
      description:
        "Coelogyne pandurata is an epiphytic orchid that grows on trees in humid forest. Its flowers are borne on pendant racemes; the petals and sepals are greenish, while the lip carries the distinctive dark-to-blackish markings that give the plant its common name.",
      characteristics: [
        "Greenish flower petals and sepals.",
        "A distinctive lip marked with dark, nearly black blotches and lines.",
        "An epiphytic orchid growth habit, clinging to tree trunks in humid forest.",
        "Flowers carried on hanging (pendant) inflorescences."
      ],
      flowerColors: "Green petals with a dark-marked lip (the source of the 'black orchid' name).",
      fragrance: "Mild; not strongly scented compared with fragrant ornamental flowers.",
      growingEnvironment:
        "Humid, shaded tropical forest with high atmospheric humidity. It needs the stable moisture and shade of intact or well-protected forest to thrive.",
      distribution:
        "Coelogyne pandurata is native primarily to Borneo, Sumatra and the Malay Peninsula (and is reported from parts of the Philippines). Its status as a native wild species in Sulawesi requires verification; specimens seen in South Sulawesi are most likely to be in botanical or conservation collections rather than confirmed wild populations."
    },
    cultural: {
      significance:
        "Known popularly as 'anggrek hitam' (black orchid), the species is treated as a protected plant in Indonesia because collection from the wild and habitat loss have reduced populations.",
      traditionalUse:
        "No specific Makassar or South Sulawesi customary tradition involving this species could be verified. Cultural meaning in South Sulawesi: Further research required.",
      status:
        "Not yet verified as a specifically Makassar customary flower. Conservation interest, not a ceremonial plant."
    },
    verification: {
      label: "Native status in Sulawesi",
      note:
        "Do not confuse Coelogyne pandurata with other 'black orchid' species. Its confirmed native range is primarily Borneo, Sumatra and the Malay Peninsula. Reports from the Maros-Pangkep karst, Malino highlands or Bantimurung should be treated as unverified unless supported by a scientific survey; distinguish wild habitat from conservation / botanical-garden collections."
    }
  },

  {
    id: "palmyra-palm",
    localName: "Bunga Lontara / Siwalan",
    commonName: "Palmyra Palm / Asian Palmyra",
    indonesianName: "Lontar / Siwalan",
    scientificName: "Borassus flabellifer",
    family: "Arecaceae",
    image: "assets/images/palmyra-palm.jpg",
    imageAlt: "Photograph of Borassus flabellifer, the Palmyra palm, with a tall sturdy trunk and large fan-shaped leaves.",
    shortDesc:
      "A tall, sturdy fan-leaf palm of the coast &mdash; a livelihood tree rather than an ornamental, deeply tied to regional identity.",
    colors: ["green", "other"],
    fragrance: "mild",
    culturalStatus: "documented",
    areas: ["Tallo", "Ujung Tanah", "Galesong", "Takalar"],
    habitatType: "natural-habitat",
    featured: false,
    botanical: {
      description:
        "Borassus flabellifer is a large, single-trunked fan palm. It carries a crown of large, stiff, palmate (fan-shaped) leaves divided into segments. The species is dioecious: male and female flowers are borne on separate trees, in branched inflorescences among the leaves.",
      characteristics: [
        "Large, fan-shaped (palmate) leaves divided into many segments.",
        "A tall, straight, sturdy trunk.",
        "Distinctive branched inflorescences (mayang) carrying many small flowers.",
        "Dioecious: male and female flowers occur on separate trees."
      ],
      flowerColors: "Greenish to cream-coloured small flowers in branched clusters.",
      fragrance:
        "Mild; the flowers themselves are not notably fragrant. The tapped sap, however, is the culturally important product.",
      growingEnvironment:
        "Tropical lowland climates, especially seasonally dry coastal areas. It is drought-tolerant and thrives on well-drained coastal and lowland soils.",
      distribution:
        "Native to South Asia and Southeast Asia and widely cultivated and naturalised across the region, including in coastal Indonesia."
    },
    cultural: {
      significance:
        "The Palmyra palm is a livelihood tree rather than an ornamental flowering plant. Its branched inflorescences are tapped for sweet sap (nira), which is boiled into palm sugar (gula aren) and, in South Sulawesi, fermented into the traditional palm wine known as ballo, particularly associated with coastal communities around Galesong and Takalar.",
      traditionalUse:
        "Documented regional livelihood uses: palm sugar production, fresh sap, and the traditional drink ballo. Separately, the lontar palm leaf is the historical writing material of South Sulawesi: the Bugis and Makassarese script is called the Lontara script, and historical manuscripts were inscribed on dried lontar leaves. The palm's cultural significance concerns livelihoods and regional identity, not ornamental flowers.",
      status:
        "Documented traditional use (livelihoods, palm sugar, ballo, and as the namesake of the Lontara script). Present here as botanical heritage rather than an ornamental flower."
    },
    verification: {
      label: "Botanical flowers vs cultural significance",
      note:
        "The palm itself is well documented in regional livelihoods and identity. This entry keeps the botanical information about its flowers separate from the cultural significance of the palm as a whole, as requested."
    }
  }
];

/* ---- Filter option definitions (rendered as chips in the UI) ---- */
window.BUNGATA_FILTERS = {
  colors: [
    { id: "eja",    label: "Eja (Red)",    swatch: "#FF6B6B" },
    { id: "pute",   label: "Pute (White)", swatch: "#FFFFFF" },
    { id: "kuning", label: "Kuning (Yellow)", swatch: "#FFD93D" },
    { id: "pink",   label: "Pink",         swatch: "#FF9AA2" },
    { id: "orange", label: "Orange",       swatch: "#FF8C42" },
    { id: "green",  label: "Green",        swatch: "#52B788" },
    { id: "other",  label: "Other / Dark", swatch: "#5C6770" }
  ],
  fragrance: [
    { id: "strong",   label: "Strong fragrance" },
    { id: "moderate", label: "Moderate fragrance" },
    { id: "mild",     label: "Mild fragrance" },
    { id: "none",     label: "Little / no fragrance" }
  ],
  cultural: [
    { id: "documented",  label: "Documented traditional use" },
    { id: "association", label: "Cultural association" },
    { id: "ornamental",  label: "General ornamental plant" },
    { id: "unverified",  label: "Not yet verified" }
  ],
  areas: [
    "Makassar", "Tamalate", "Panakkukang", "Biringkanaya", "Manggala",
    "Tamalanrea", "Mariso", "Mamajang", "Rappocini", "Tallo",
    "Ujung Tanah", "Gowa", "Maros", "Malino", "Takalar", "Galesong"
  ]
};

/* ---- Mapping for human-readable badge labels ---- */
window.BUNGATA_LABELS = {
  fragrance: {
    strong: "Strong fragrance",
    moderate: "Moderate fragrance",
    mild: "Mild fragrance",
    none: "Little / no fragrance"
  },
  culturalStatus: {
    documented:  { label: "Documented traditional use", cls: "status-verified" },
    association: { label: "Cultural association",        cls: "status-association" },
    ornamental:  { label: "General ornamental",          cls: "status-ornamental" },
    unverified:  { label: "Not yet verified",            cls: "status-unverified" }
  },
  habitatType: {
    "natural-habitat": "Natural habitat / regional distribution",
    "commonly-cultivated": "Commonly cultivated / residential gardens",
    "conservation-collection": "Conservation / botanical collection"
  },
  colorName: {
    eja: "Eja (Red)", pute: "Pute (White)", kuning: "Kuning (Yellow)",
    pink: "Pink", orange: "Orange", green: "Green", other: "Other / Dark"
  }
};
