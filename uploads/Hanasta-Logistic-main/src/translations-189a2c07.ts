export interface TranslationSet {
  // Navigation Menu
  navHome: string;
  navAbout: string;
  navServices: string;
  navArticles: string;
  navPartnership: string;
  navContact: string;

  // Hero Section
  heroTitle: string;
  heroSubtitle: string;
  heroCTA: string;
  heroCargoHint: string;

  // Services Section
  servicesTitle: string;
  servicesSubtitle: string;
  service1Title: string;
  service1Desc: string;
  service2Title: string;
  service2Desc: string;
  service3Title: string;
  service3Desc: string;

  // About Section
  aboutTitle: string;
  aboutIntro: string;
  aboutVisionTitle: string;
  aboutVisionDesc: string;
  aboutMissionTitle: string;
  aboutMissionDesc1: string;
  aboutMissionDesc2: string;
  aboutMissionDesc3: string;
  aboutWhyTitle: string;
  aboutWhySubtitle: string;
  aboutWhyDesc: string;

  // Articles Section
  articlesTitle: string;
  articlesSubtitle: string;
  articleMore: string;

  // Partnership Section
  partnershipTitle: string;
  partnershipSubtitle: string;
  partnershipDesc: string;
  partnershipCTA: string;

  // Contact / Tracking Section
  contactTitle: string;
  contactSubtitle: string;
  contactFormCargoTitle: string;
  contactWeightLabel: string;
  contactMinWeightAlert: string;
  contactOriginLabel: string;
  contactDestinationLabel: string;
  contactServiceTypeLabel: string;
  contactSubmitWhatsApp: string;
  contactTrackCargoTitle: string;
  contactTrackCargoDesc: string;
  contactTrackCTA: string;
  contactDirectLine: string;

  // Common UI / Dialogs
  loadingText: string;
}

export const translations: Record<'ID' | 'EN', TranslationSet> = {
  ID: {
    navHome: 'Beranda',
    navAbout: 'Tentang Kami',
    navServices: 'Layanan',
    navArticles: 'Artikel',
    navPartnership: 'Kemitraan',
    navContact: 'Hubungi Kami',

    heroTitle: 'Solusi Logistik Skala Besar Tanpa Batas',
    heroSubtitle: 'Mitra pengiriman B2B terdepan untuk eskalasi bisnis Anda ke seluruh Indonesia dan mancanegara. Kami menghadirkan efisiensi pengiriman, fleksibilitas harga pengiriman terbaik, dan penanganan kargo terpercaya demi kelancaran rantai pasok Anda.',
    heroCTA: 'Konsultasikan Pengiriman',
    heroCargoHint: 'Logistik Korporasi Skala Besar',

    servicesTitle: 'Layanan Logistik Premium',
    servicesSubtitle: 'Keunggulan operasional berstandar tinggi. Melayani kargo mulai 10 kg (Udara) dan 100 kg (Darat/Laut).',
    service1Title: 'Darat Laut dan Udara',
    service1Desc: 'Menjangkau dari Sabang sampai Merauke hingga pulau terluar secara prima.',
    service2Title: 'Jangkauan Global',
    service2Desc: 'Pengiriman internasional skala besar ke Asia, Eropa, dan sekitarnya dengan presisi.',
    service3Title: 'Layanan Eksklusif',
    service3Desc: 'Pelacakan personal dari tim kami sehingga memastikan kemanan tingkat tinggi dan menyesuaikan harga.',

    aboutTitle: 'Tentang Kami',
    aboutIntro: 'Di Hanasta Logistics, kami tidak sekadar memindahkan barang, tapi kami juga membangun jembatan bagi pertumbuhan bisnis Anda. Kami hadir dengan tekad untuk menyediakan layanan pengiriman secara menyeluruh, yang dijamin aman, cepat, dan murah, khusus untuk barang dalam jumlah besar.',
    aboutVisionTitle: 'Visi Kami',
    aboutVisionDesc: 'Menjadi mitra logistik terdepan dan terpercaya dengan menghadirkan pengiriman terpadu yang menjunjung tinggi kualitas.',
    aboutMissionTitle: 'Misi Kami',
    aboutMissionDesc1: 'Memberikan layanan pengiriman yang cepat aman dan dapat diandalkan oleh pelanggan untuk jangka panjang.',
    aboutMissionDesc2: 'Mengembangkan jaringan distribusi seluas mungkin hingga ke seluruh pelosok negeri secara merata dan tanpa masalah.',
    aboutMissionDesc3: 'Mengedepankan kepuasan serta membina hubungan serasi jangka panjang dengan rekan kerja serta semua pelanggan kami.',
    aboutWhyTitle: 'Mengapa Memilih Kami?',
    aboutWhySubtitle: 'Harmoni dan Kepercayaan',
    aboutWhyDesc: 'Bagi kami semua pelanggan adalah kawan yang akan kami layani dalam waktu lama. Kami menyediakan harga dan pelayaran yang bisa disesuaikan. Agen kami ramah, proses cepat, memastikan barang dapat dikirim langsung untuk menyesuaikan permintaan anda.',

    articlesTitle: 'Wawasan Logistik',
    articlesSubtitle: 'Informasi terbaru seputar rantai pasok dan manajemen pengiriman besar secara mendalam.',
    articleMore: 'Baca Selengkapnya',

    partnershipTitle: 'Tumbuh Bersama Kami',
    partnershipSubtitle: 'Kemitraan Perusahaan Tumbuh Harmoni',
    partnershipDesc: 'Kami membuka peluang kerja sama yang kuat untuk masa depan bagi semua agen dan perusahaan. Mari ciptakan sebuah aliansi cerdas dalam jasa pemindahan material dengan angka yang terjangkau secara wajar.',
    partnershipCTA: 'Gabung Menjadi Mitra',

    contactTitle: 'Hubungi Kami',
    contactSubtitle: 'Butuh harga pengiriman atau mau melihat di mana truk anda berada hari ini? Silakan kontak dengan pegawai eksklusif kami kapan pun Anda perlukan.',
    contactFormCargoTitle: 'Kalkulator Penawaran',
    contactWeightLabel: 'Estimasi Berat (Min. Udara 10kg, Darat/Laut 100kg)',
    contactMinWeightAlert: 'Kapasitas minimum: Udara 10kg, Darat atau Laut 100kg',
    contactOriginLabel: 'Kota Keberangkatan',
    contactDestinationLabel: 'Kota Tujuan',
    contactServiceTypeLabel: 'Model Transportasi',
    contactSubmitWhatsApp: 'Konsultasi Penawaran Kargo',
    contactTrackCargoTitle: 'Lacak Pengiriman Anda',
    contactTrackCargoDesc: 'Kami sangat mengargai kehadiran setiap barang pelanggan, untuk itu anda tidak perlu berhadapan dengan mesin balasan robot. Berikan identitas muatan anda kepada konsultan kami, dan percayakan pada tenaga profesional yang bekerja khusus.',
    contactTrackCTA: 'Hubungi Tim Pemantau Cargo',
    contactDirectLine: 'Saluran Kontak Panggilan',

    loadingText: 'Memuat halaman...',
  },
  EN: {
    navHome: 'Home',
    navAbout: 'About Us',
    navServices: 'Services',
    navArticles: 'Articles',
    navPartnership: 'Partnership',
    navContact: 'Contact Us',

    heroTitle: 'Large Scale Logistics Solutions Without Borders',
    heroSubtitle: 'The premier B2B logistics partner to scale your business across Indonesia and worldwide. We deliver shipping efficiency, top-tier pricing flexibility, and trusted cargo handling to secure your corporate supply chain.',
    heroCTA: 'Consult Our Shipment Specialists',
    heroCargoHint: 'Large-Scale Corporate Logistics',

    servicesTitle: 'Premium Logistics Operations',
    servicesSubtitle: 'High standard operational excellence. Serving cargo starting from 10 kg (Air) to 100 kg (Land/Sea).',
    service1Title: 'Land Sea and Air',
    service1Desc: 'Seamlessly reaching from Sabang to Merauke including the furthest remote outer islands.',
    service2Title: 'Global Reach',
    service2Desc: 'Large scale international logistics to Asia, Europe, and beyond with highly customized precision handling.',
    service3Title: 'Exclusive Services',
    service3Desc: 'Direct personal status tracking managed by our concierge team ensuring bespoke security and operational price flexibility.',

    aboutTitle: 'About Us',
    aboutIntro: 'At Hanasta Logistics, we do not merely move goods, we build bridges for your business strategic growth. We exist with an absolute commitment to provide smart integrated logistical systems, secure, fast, and highly cost efficient, specifically optimized for bulk heavy cargo.',
    aboutVisionTitle: 'Our Vision',
    aboutVisionDesc: 'To be the leading and most trusted logistics partner globally, delivering integrated end to end cargo solutions while strictly upholding quality and prestige.',
    aboutMissionTitle: 'Our Mission',
    aboutMissionDesc1: 'To deliver high speed secure and incredibly reliable cargo shipments for our clients out there.',
    aboutMissionDesc2: 'To cultivate and extend our distribution network across all accessible points through the massive global supply network.',
    aboutMissionDesc3: 'To prioritize long term corporate client satisfaction and harmonious collaborative relations.',
    aboutWhyTitle: 'Why Choose Us?',
    aboutWhySubtitle: 'Harmony and Trust',
    aboutWhyDesc: 'To us our clients are long term institutional companions. We offer unparalleled commercial flexibility in pricing and daily operations. Fast safe with widely distributed partner networks and optimized for corporate efficiency out of the ordinary.',

    articlesTitle: 'Logistics Intelligence',
    articlesSubtitle: 'Essential publications surrounding B2B supply chain mastery export compliance and heavy freight management.',
    articleMore: 'Read Article',

    partnershipTitle: 'Grow with Us',
    partnershipSubtitle: 'Corporate Strategic Alliance',
    partnershipDesc: 'We warmly welcome long term enterprise level B2B collaborative opportunities for large scale distributors as well as manufacturing plants. Let us establish a high gain transport ecosystem with exceptionally competitive logistics margins.',
    partnershipCTA: 'Join as a Strategic Partner',

    contactTitle: 'Get in Touch',
    contactSubtitle: 'Request an immediate custom quotation or monitor your active freight. Our personnel stand ready to guide you all the way.',
    contactFormCargoTitle: 'Cargo Quotation Builder',
    contactWeightLabel: 'Estimated Weight (Min. Air 10kg, Land/Sea 100kg)',
    contactMinWeightAlert: 'Minimum load requirement: Air 10kg, Land or Sea 100kg',
    contactOriginLabel: 'Origin Port or City',
    contactDestinationLabel: 'Destination Port or City',
    contactServiceTypeLabel: 'Preferred Mode of Transit',
    contactSubmitWhatsApp: 'Submit Quote to Personal Concierge',
    contactTrackCargoTitle: 'Track Active Shipments',
    contactTrackCargoDesc: 'We pride ourselves on offering real human client support without automated bots. Track your ongoing cargo securely. Share your Shipment ID or corporate credentials directly with our live team members.',
    contactTrackCTA: 'Contact Personal Concierge',
    contactDirectLine: 'Direct Contact Lines',

    loadingText: 'Loading premium portal...',
  },
};

export interface ArticleData {
  id: string;
  titleID: string;
  titleEN: string;
  descID: string;
  descEN: string;
  contentID: string;
  contentEN: string;
  readTimeID: string;
  readTimeEN: string;
  tag: string;
}

export const staticArticles: ArticleData[] = [
  {
    id: 'art-1',
    titleID: 'Panduan Efisien Kirim Kargo B2B Sesuai Standar',
    titleEN: 'Efficient Guide for Standard B2B Cargo Shipments',
    descID: 'Tips memangkas biaya operasional perusahaan Anda untuk jalur wilayah yang luas.',
    descEN: 'Tips on cutting your company operational costs for inter island bulk shipping out to sea.',
    contentID: 'Dalam manajemen pengiriman kargo dalam skala besar seperti layanan kami (minimal Udara 10kg, dan Darat/Laut 100kg), prosesnya sangat berbeda dari logistik paket biasa. Ada berbagai faktor yang dapat membengkakkan biaya hingga memperlambat waktu sampai tujuan. Pertama, penting untuk memilih jenis layanan yang tepat, seperti pengiriman LTL (Less Than Truckload) atau FTL (Full Truckload) bergantung seberapa banyak volume produk perusahaan Anda yang dikirim secara rutin bersamaan. Kedua, asuransi logistik yang menutupi banyak risiko ketika perjalanan, mengurangi paparan Anda dari asuransi konvensional di pasar. Kemudian, pertimbangkan konsolidasi muatan untuk tarif lebih murah, serta rencanakan pengiriman lebih maju dari tenggat waktu mendesak untuk harga paling rendah. Hanasta Logistics selalu siap merancang solusi operasional ini agar perusahaan pelanggan kami menghemat miliaran rupiah dalam anggaran rutin setahun.',
    contentEN: 'Managing large scale cargo logistics (min. Air 10kg, Land/Sea 100kg) is inherently different from standard parcel shipping. A multitude of variables can inflate costs or delay transit times. First, choosing the right service type, be it LTL (Less Than Truckload) or FTL (Full Truckload), depends heavily on the volume of goods your company dispatches routinely. Second, selecting comprehensive logistics insurance safeguards against transit risks, limiting exposure compared to conventional market insurance. Additionally, consider load consolidation for lower rates and plan shipments well ahead of urgent deadlines to secure the lowest pricing tiers. Hanasta Logistics continuously readies bespoke operational solutions to help corporate clients save millions in their annual recurring budgets.',
    readTimeID: 'Membaca 5 Menit',
    readTimeEN: '5 Mins Read',
    tag: 'B2B Logistics',
  },
  {
    id: 'art-2',
    titleID: 'Menembus Batas Strategi Distribusi ke Pulau Terluar',
    titleEN: 'Breaking Boundaries Distribution Strategies to Outermost Islands',
    descID: 'Bagaimana kami memastikan rute darat dan kepulauan selalu aman.',
    descEN: 'How we design highly resilient container routing models to remote points of the archipelago.',
    contentID: 'Indonesia yang sangat luas dan dipisahkan lautan panjang menjadi tantangan tersendiri untuk mencapai perataan logistik perusahaan tingkat makro. Hal ini membutuhkan ketelitian ekstra mengenai kondisi jalan yang buruk dan pelabuhan bongkar muat tradisional. Langkah pertama adalah pemetaan pelayaran harian secara lengkap dan cermat dengan berbagai pilihan transit dari pangkalan besar. Kemudian, membangun kemitraan erat bersama pelabuhan lokal adalah taktik kunci yang selalu dilakukan Hanasta Logistics. Kami mengkaji faktor cuaca harian dan penjadwalan tongkang sebelum memberangkatkan unit truk agar tidak terjadi pemborosan bahan bakar armada di saat menunggu. Pada akhirnya koordinasi yang matang, pelacak akurat, dan kepedulian terhadap staf lokal di pulau terluar merupakan strategi utama bagi jaringan pasok merata yang menjamin setiap muatan berlabuh aman tepat jadwal.',
    contentEN: 'Indonesia vast expanse, separated by extensive open waters, presents a unique challenge for macro level corporate logistics equalization. It demands extra vigilance regarding poor road infrastructure and traditional loading ports. The preliminary step involves comprehensive daily vessel mapping, featuring various transit options from major hubs. Establishing tight knit partnerships with local port authorities is a key tactical doctrine always upheld by Hanasta Logistics. We meticulously assess daily weather patterns and pontoon schedules prior to dispatching truck fleets to prevent fleet fuel waste during idle wait times. Ultimately, mature coordination, accurate tracing arrays, and care for local staff at outmost islands comprise our main strategy for an equitable supply network that guarantees every payload docks securely on schedule.',
    readTimeID: 'Membaca 4 Menit',
    readTimeEN: '4 Mins Read',
    tag: 'Domestic Logistics',
  },
  {
    id: 'art-3',
    titleID: 'Ekspor Skala Besar ke Luar Negeri Asia dan Eropa',
    titleEN: 'Large Scale Exports Overseas Asia and Europe',
    descID: 'Dokumen dan standar regulasi dan keamanan yang perlu Anda ketahui sebelum ekspor.',
    descEN: 'The crucial regulatory frameworks compliance checks and customs clearance protocols.',
    contentID: 'Melakukan ekspansi ke pasar luar adalah kemajuan signifikan namun juga menghadapi tantangan terkait bea cukai, dokumen ketat, serta standar penanganan produk bagi negara maju dan tetangga sekitar benua. Di tahap awal ekspor internasional, Anda wajib menguasai jenis lisensi, sertifikasi sanitasi untuk bahan tertentu, serta klasifikasi tarif HS Code produk secara rinci agar tidak terkendala pelabuhan ketika sampai di sana. Untuk wilayah Benua Eropa, keamanan lingkungan serta pengurangan jejak karbon adalah syarat penting transportasi dan pengemasan komoditas anda, sementara di pasar Benua Asia akan berkutat di area sertifikat asal barang. Melalui pendampingan menyeluruh, tenaga konsultan di Hanasta Logistics mempermudah kompleksitas administratif dan mempersiapkan setiap petikemas sesuai spesifikasi khusus negara destinasi akhir barang klien dengan sempurna.',
    contentEN: 'Expanding into overseas markets signifies progress but introduces robust challenges involving customs procedures, stringent documentation, and localized product handling standards in developed nations and neighboring continents. In the preliminary phases of international export, mastering the relevant licenses, sanitary certifications for specific raw materials, and detailed HS Code tariff classifications is imperative to prevent sudden port detentions upon arrival. For the European Continent territory, environmental safety regulations and reducing carbon footprints are critical requisites for transportation and your commodity packaging, whereas Asian markets generally revolve around certificates of product origin intricacies. Through comprehensive guided assistance, consulting personnel at Hanasta Logistics simplify this administrative complexity and prepare every shipping container to align flawlessly with the specific final destination country requirements for our clients.',
    readTimeID: 'Membaca 6 Menit',
    readTimeEN: '6 Mins Read',
    tag: 'Global Shipping',
  },
  {
    id: 'art-4',
    titleID: 'Optimalisasi Rantai Pasok Melalui Data dan Analitik',
    titleEN: 'Optimizing Supply Chain Through Data and Analytics',
    descID: 'Strategi pemanfaatan data untuk mengatur lalu lintas kapasitas logistik yang sempurna.',
    descEN: 'Strategies utilizing data to orchestrate perfect logistics capacity traffic.',
    contentID: 'Dalam dunia B2B, efisiensi selalu berhubungan langsung dengan data yang akurat. Dengan memantau pergerakan barang, kapasitas kargo masuk dan keluar, serta peramalan cuaca, perusahaan logistik modern mampu menekan jam tunda (idle time) pada gudang distribusi. Data tersebut akan membantu tim perencana menjadwalkan kendaraan secara optimal.',
    contentEN: 'In the B2B landscape, efficiency correlates directly with accurate data. By monitoring freight movements, inbound and outbound cargo capacities, and weather forecasting, modern logistics firms can significantly reduce idle time in distribution warehouses. This data empowers planning teams to schedule vehicles optimally.',
    readTimeID: 'Membaca 4 Menit',
    readTimeEN: '4 Mins Read',
    tag: 'Analytics'
  },
  {
    id: 'art-5',
    titleID: 'Pentingnya Asuransi Premium untuk Kargo Bernilai Tinggi',
    titleEN: 'The Importance of Premium Insurance for High-Value Cargo',
    descID: 'Mitigasi risiko kargo saat melintasi lautan luas atau jalur darat ekstrem.',
    descEN: 'Mitigating cargo risks when crossing vast oceans or extreme land routes.',
    contentID: 'Tidak ada pengiriman tanpa risiko, terutama pada moda transportasi lintas pulau dan negara yang menghabiskan waktu berminggu-minggu di jalan atau ruang palka kapal. Mengamankan kargo dengan asuransi all-risk adalah keputusan bisnis yang tidak bisa dilonggarkan. Selain menutupi kerusakan fisik, asuransi premium juga dapat menutupi resiko kerugian finansial akibat keterlambatan force majeure.',
    contentEN: 'No shipment is entirely without risk, especially in cross-island and international transport modes spanning weeks on the road or in ship holds. Securing cargo with proactive all-risk insurance is a non-negotiable business decision. Beyond covering physical damage, premium insurance may also offset financial losses ensuing from force majeure delays.',
    readTimeID: 'Membaca 3 Menit',
    readTimeEN: '3 Mins Read',
    tag: 'Risk Management'
  },
  {
    id: 'art-6',
    titleID: 'Perkembangan Radar dan Sensor Pantau Kargo',
    titleEN: 'Evolution of Radar and Cargo Monitoring Sensors',
    descID: 'Bagaimana teknologi terbaru menghilangkan blind-spot distribusi di pulau terpencil.',
    descEN: 'How the latest technologies eliminate distribution blind spots on remote islands.',
    contentID: 'Era baru logistik tidak sekedar berbekal GPS pasif. Kini, sensor real-time pada peti kemas mampu memantau kelembaban suhu internal kargo farmasi atau bahan kimia sensitif secara presisi, sekaligus memancarkan lokasi akurat via satelit LEO (Low Earth Orbit). Hal ini memberikan komando absolut bagi klien terhadap status barang mereka kapan pun.',
    contentEN: 'The new logistics era extends beyond passive GPS. Today, real-time sensors integrated into containers can precisely monitor the internal humidity and temperature of sensitive pharmaceutical or chemical cargo, simultaneously transmitting precise locations via LEO (Low Earth Orbit) satellites. This imparts absolute command to clients over their freight status at any given moment.',
    readTimeID: 'Membaca 5 Menit',
    readTimeEN: '5 Mins Read',
    tag: 'Technology'
  },
  {
    id: 'art-7',
    titleID: 'Fleksibilitas Logistik sebagai Kunci Reseliensi',
    titleEN: 'Logistics Flexibility as the Key to Resilience',
    descID: 'Merancang ulang rute di tengah gejolak pasar dan penutupan pelabuhan darurat.',
    descEN: 'Rerouting amidst market volatility and emergency port closures.',
    contentID: 'Ketika krisis pelabuhan terjadi—seperti penumpukan kargo besar-besaran (port congestion) atau pemogokan pekerja—agen logistik tradisional akan berhenti beroperasi. Sebaliknya, mitra penyedia layanan eksklusif seperti Hanasta akan mengalihkan kapal ke bandar sekunder dan memecah muatan ke armada-armada pelopor yang lebih kecil untuk memastikan rantai pasok perusahaan tetap berjalan stabil.',
    contentEN: 'When port crises manifest—such as massive cargo backlogs (port congestion) or labor strikes—traditional logistics agents often cease operations. In contrast, exclusive service partners like Hanasta seamlessly divert vessels to secondary harbors and distribute payloads across smaller vanguard fleets, guaranteeing the corporate supply chain remains steadfastly operational.',
    readTimeID: 'Membaca 4 Menit',
    readTimeEN: '4 Mins Read',
    tag: 'Strategy'
  }
];
