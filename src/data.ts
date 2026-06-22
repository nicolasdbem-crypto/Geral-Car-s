import { Vehicle } from './types';

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'skyline-r34',
    name: 'SKYLINE GT-R R34',
    brand: 'Nissan',
    model: 'Skyline GT-R',
    year: 1999,
    price: 890000,
    transmission: 'Manual',
    type: 'JDM',
    category: 'Carro',
    engine: 'RB26DETT',
    specs: {
      power: '650 HP',
      torque: '720 NM',
      zeroToHundred: '3.2s',
      topSpeed: '315 km/h',
      weight: '1,540 kg',
      traction: 'ATTESA E-TS 4WD',
      zeroToTwoHundred: '9.8s'
    },
    description: 'Este exemplar icônico de 1999 foi meticulosamente reconstruído pela divisão GERAL Performance. Equipado com um motor RB26DETT forjado, turbocompressores duplos HKS e um sistema de exaustão de titânio customizado. Pintura original Bayside Blue preservada sob proteção cerâmica premium.',
    bullets: [
      'Pistões e bielas forjadas Wiseco',
      'Suspensão Coilover Öhlins regulável',
      'Rodas Rays Volk TE37 19"',
      'Freios Brembo GT 6 pistões',
      'ECU Haltech Elite 2500',
      'Interior original em couro alcantara'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPyaMgL2bO57p92vjZyA4eTS7nFf1PzZtx4D4hxKeoGjPWRzj_btO3Z0K2_chghPd3PcDf6BUOZYR8Ye2gup52lp63oBurPrgt6WDZ2rv3evltV4cEVG8MftBGBPJxk9r9TrPv7tAz8Q_NMn6tdxdkmzv0S4L6ZTnzcEB9OHLZX2W-YGRPxGppx1EJCeAU0EwvRkwsr26IE0YjokluGi8TLw1WePvPQNGAeJZIwhQwE4CuxCFghZbmtLl8LNY7faZHY38NhazfzAvT',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1OrvM6y89fXIjaFS4Xy4mcC2vyuMdICnYnYN8eCIIWYqBBj3vsua5rnZyYeaIQy1iDNlCKbuDbnuxEyXMJI6lzloKjInbKrY0sOWZmvD5BoH_g7GVdSvoojEYpl66JIwy2iNPRp_FRd0r1PROgtww-oLcvsq-7R1TBKHJhRGIaGSlRB1NpaDsoM-qpq8v3CGHmDWTfCOuAqXiE2W9OrUgAFZYghyWy6zLgUYCr93JerNC9CIoAnRHpX1R3v_oPqMMEa7_gM0vz3ji',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9CzQtfySrUjT51OaLk8itc6l2w_-HNF3N7oqZQiycmPflnh93O8dH8y5oQ5liGsYO_Ac14oNbAKsuLq7uTttLL-VyoXV5-45dZ10ky5PyPsNkaAXrt0D_tCNyS9Z1P1x4yfmEFCDsyNEwih8qBmYZYlNmmGpybFcuafTrqgoQbdZcvnC1JN8IHmO8HEmueJuPbfwNdoHS5aGSVqP4NXm68LTjnwH4zH6ejw3UA-SRHkMhs69lgxKtaCz0OlFy1puZdXMeU8UxnMQ-',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC01p_lvXZzNxTGP7OJvpBYOOq4ayku00fjrxsogONAIJ0EMVf4oU6QB7Raze_3N5XLSjs8invgcwhmXqH36Pu453hAF7xGwZudm2IPPs_5z_01vOSO1WCDL1xe_gx0Plsm3KHaT-X0DSIKOuedPc_wDA08S08SN1Y5WDRsE6YaqkOTsFQE0NGbnzS-L9klAN_wICIQkRVUhF37LMpRpnh0hq44cRbbzPwIxajetFaZTr5VRsLh36aiKpYBPwhVmXKvBkofaMtbKq93'
    ],
    tags: ['EM ALTA', 'TURBO', 'RB26DETT', '650HP'],
    isFeatured: true,
    statusBadge: 'EM ALTA',
    km: 84500,
    city: 'Curitiba'
  },
  {
    id: 'panigale-v4s',
    name: 'PANIGALE V4 S',
    brand: 'Ducati',
    model: 'Panigale V4',
    year: 2023,
    price: 165000,
    transmission: 'Manual',
    type: 'Superbike',
    category: 'Moto',
    engine: '1103cc',
    specs: {
      power: '210 HP',
      torque: '124 NM',
      zeroToHundred: '2.9s',
      topSpeed: '312 km/h',
      weight: '175 kg',
      traction: '6-Axis IMU TC',
      zeroToTwoHundred: '8.5s'
    },
    description: 'A Ducati Panigale V4 S é a essência italiana de pista. Este modelo 2023 inclui suspensões eletrônicas Öhlins Smart EC 2.0, rodas forjadas de alumínio marchesini e um pacote de eletrônica de última geração voltado para performance pura.',
    bullets: [
      'Motor Desmosedici Stradale V4 de 1103cc',
      'Suspensão Öhlins ativa eletrônica',
      'Freios Brembo Stylema premium',
      'Rodas forjadas Marchesini',
      'Controle de tração de 6 eixos DTC EVO 3',
      'Escapamento de titânio Akrapovic'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD2G-qng7umvlvclP0Z9uXnJNQ6qFRw12zQk23q8BwmP9umBhfmHaOMsmV9WUu-abDsY4QQAI32Yu9XHdu9Bl3lHSdiGDsog48QrTYqMsN2UmzdOTf7dNKR6eE9Pi51YGQ6b9dMzGrZX7nilNQg9cPY23KVGxvdrv0-e9Ee6mi0rrM5W9IyCNl9z1FkJ-zw69sUytt8F-aYiWy2mKkiRrJfhP8S0TaFid1dDyd1e92X4Y5VvRGWaVQudveAdhg2supntWL_zNLKawp',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDEvYXkV5fe4VEyG_YVPEpIS-2TBll3LoiVUwS6UejkCa0lUrQPTaJr-Bp4laK-RxNwUoxBd2Qx4i49byxrXGpKhZJ-7vQrdc4poXkvgAoarObfpvCd1kqOfblae0jcXpYEsNgRlYM0NL-Hzx1cdG09OfAlSF-09BjVVZGXR2SGuNPr6HWGflNkYwIwdhvPMS6Skc8xARMtSFtiYRNM8eqCZPBZBRCTI3y8ZRRUq7ZjNnnHfK-Y4fe3dSpGwf_4me86jzuJt2PqGrer'
    ],
    tags: ['NOVO', 'SUPERBIKE', 'ITALIAN', 'DESMO'],
    isFeatured: true,
    statusBadge: 'NOVO',
    km: 1200,
    city: 'São Paulo'
  },
  {
    id: 'lamb-huracan',
    name: 'LAMBO HURACAN STO',
    brand: 'Lamborghini',
    model: 'Huracan STO',
    year: 2022,
    price: 4200000,
    transmission: 'Automático',
    type: 'Exóticos',
    category: 'Carro',
    engine: '5.2L V10 N/A',
    specs: {
      power: '640 HP',
      torque: '565 NM',
      zeroToHundred: '3.0s',
      topSpeed: '310 km/h',
      weight: '1,339 kg',
      traction: 'RWD track-oriented',
      zeroToTwoHundred: '9.0s'
    },
    description: 'O Huracán STO (Super Trofeo Omologata) é a expressão máxima homologada para as estradas da Lamborghini Squadra Corse. Inspirado na herança das pistas, focado em agilidade aerodinâmica extrema e redução drástica de peso.',
    bullets: [
      'Carroceria composta inteira em fibra de carbono',
      'Asa traseira aerodinâmica ajustável de alta assistência',
      'Sistema de refrigeração de freios CCM-R F1 tech',
      'Interior minimalista de corrida em Alcântara',
      'Modos de condução STO, Trofeo e Pioggia'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyOJ-LXCIJCvHgeMapgFAVue68Lbwr82QcrsDiktWdHeYq0-aJAl-OmCsNMkfJpgHA2yNIHoooAvAdK2v3hUwnRTLF7C2g32MkB64AJS7FPW1w5PhMcoSmy81C8rOca8_Q-fqNEyiSHWvgYbGQ8sIcecOgjPnBH6APoz0WihiWcwvV1pRsnW8wT4YkR9pBVP-00tLrInritGaj3Swk5CZ-y-dWppu29qJMcFAx9s7etCwFkigh43_y-xNb3kY6gm1v0sSN1Gxi2b9d',
    gallery: [],
    tags: ['EXÓTICO', 'V10', 'RWD', 'STO'],
    isFeatured: true,
    statusBadge: 'DESTAQUE',
    km: 3100,
    city: 'Balneário'
  },
  {
    id: 'supra-mk4',
    name: 'TOYOTA SUPRA MK4',
    brand: 'Toyota',
    model: 'Supra Turbo',
    year: 1995,
    price: 550000,
    transmission: 'Manual',
    type: 'Tuning',
    category: 'Carro',
    engine: '2JZ-GTE',
    specs: {
      power: '1000 HP',
      torque: '1150 NM',
      zeroToHundred: '2.8s',
      topSpeed: '345 km/h',
      weight: '1,490 kg',
      traction: 'RWD limited-slip',
      zeroToTwoHundred: '8.1s'
    },
    description: 'Um verdadeiro gigante tuner com motor 2JZ-GTE de 1000 cavalos forjado completo. Equipado com turbocompressor de carcaça polida de tamanho gigante, suspensão regulável a ar e rodas forjadas sob medida. Pronto para dominar arrancadas.',
    bullets: [
      'Motor 2JZ-GTE forjado completo',
      'Turbocompressor single Garret G35-1050',
      'Transmissão reforçada Getrag de 6 velocidades',
      'Rodas importadas de três peças',
      'Injeção eletrônica programável FuelTech FT600'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC98ckW4Bklczz4rsplW7S1zNu_vsf5cZvBp7A7MPTOuCQDBvnyoSPsJQeUEsSNyEO9184h1mExNTvDcF0mG1XjX_xUKAwxvSD1WMJXA17srYz-Hyp0_4IXD1ymi6nJglI0dZtlAM-LD789U1xaMDCh0Si5ChuV318-9WQ_2x4GVjm-PIV3KSy6NUwNiIZ0zojh_MNHtEEvshzdbE82cOL7FbK6msoMiaO6mnAkeTZMb1yLd55dbjAV1gJMJrPUHhpYsUdA0E5U8XUo',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCUY_a1GQYQt1IW77gRQvbKNjU4lOnuTPQboeI0tEwFJeMSJ-MkZj-jUo2wJVci3DKqq1QGYuHjHn8ikxgwyw0aEUhSO5gHuhrsWn9nuswRja1mskSSFPJVpo1zOrpzBypz-FqbqWo8mX3R1vwBHNAOzYMwx5J_59NWvWho_6zgHJBQgMLNmkyJ5rUfoUQ2uzUYcpn4iI6AvvPUKVCHIHa3FGUmUxuxbWGEHCqbRtUoJM90JUX2W3lAR2bNOisT1Y7hGEUdwWkPbMve'
    ],
    tags: ['TUNING', '2JZGTE', '1000HP', 'TURBO'],
    isFeatured: false,
    statusBadge: 'LEGEND',
    km: 120000,
    city: 'Rio de Janeiro'
  },
  {
    id: 'yamaha-r1',
    name: 'YAMAHA YZF-R1',
    brand: 'Yamaha',
    model: 'YZF-R1',
    year: 2021,
    price: 98500,
    transmission: 'Manual',
    type: 'Superbike',
    category: 'Moto',
    engine: '998cc CP4',
    specs: {
      power: '200 HP',
      torque: '113 NM',
      zeroToHundred: '2.9s',
      topSpeed: '299 km/h',
      weight: '199 kg',
      traction: 'Crossplane traction system',
      zeroToTwoHundred: '8.9s'
    },
    description: 'A Yamaha R1 é conhecida por seu motor Crossplane CP4 com ronco idêntico às motos da MotoGP. Este modelo 2021 possui escapamento Akrapovic full de titânio e remapeamento de injeção eletrônica.',
    bullets: [
      'Motor de 4 cilindros com ordem de ignição cruzada',
      'Escapamento Akrapovic Evolution de titânio',
      'Pacote eletrônico derivado diretamente da YZR-M1 de corrida',
      'Controle de slide, anti-wheelie e freio motor ajustáveis'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDubjOlnsXaaD194OgNZX7lPYwu0A9aIRJuhTEo4NdOD8LnezM2lY7M-UryeY99z7hSfD2B08xmkKci0VbX9jn2-ZsckgmhGt2S8GeyYetCGORmPVvQrGlju_7-2giKvIXkRQRhUdRiZTVL0JJ_GaBDxbcFxvTVgnxtWBv4IwLL7w7G4jigpEidtcI59TaxRohc_oTVTHEybXQa7SxhohYgzf-11RuRg7Kwe6otCsChv16y2S38Jb5aaT1DjAoIpScFXXLuTIIDi7hw',
    gallery: [],
    tags: ['CP4', 'CROSSPLANE', 'R1', 'AKRAPOVIC'],
    isFeatured: false,
    statusBadge: 'HOT',
    km: 5600,
    city: 'Brasília'
  },
  {
    id: 'gtr-r35',
    name: 'NISSAN GT-R R35',
    brand: 'Nissan',
    model: 'GT-R R35',
    year: 2018,
    price: 820000,
    transmission: 'Automático',
    type: 'Tuning',
    category: 'Carro',
    engine: 'VR38DETT',
    specs: {
      power: '850 HP',
      torque: '980 NM',
      zeroToHundred: '2.5s',
      topSpeed: '325 km/h',
      weight: '1,720 kg',
      traction: 'ATTESA E-TS AWD',
      zeroToTwoHundred: '8.4s'
    },
    description: 'O destruidor de supercarros Godzilla equipado com o exclusivo Kit Liberty Walk Widebody completo. Envelopamento iridescente em tons camaleão que variam entre roxo escuro e verde-azulado. Suspensão a ar de alto desempenho e estágio 3 de mecânica.',
    bullets: [
      'Kit de alargamento original Liberty Walk',
      'Estágio 3 de preparação com turbinas roletadas',
      'Suspensão a ar ajustável eletronicamente AirLift Performance',
      'Ronco estrondoso com escapamento sem catalisadores esportivos'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwobiARcbG87pXeo7OnOJWhZ4sp8hfbPp1uFKiggPsa3FjN9DLmlA6zGOR6QaJNYLyQDYku7f6Ro7jCfpawjcZgG16iZPB3HNfkSK0hYtcz9nayIhKAXyn7l1QidjH7f9whWWafQ5-Eg5-0Domd5mwc4ESKkN_VzavOvmTeNOI4673a91HLSR1n1_aY1D7NJd5PzIsegsMhegBS8jrcFLSZ-U6Tiar800FgwjhKFPTmHHAl72DPk5GPzQbWSP9Tv5mCDHW0ahxHfl-',
    gallery: [],
    tags: ['GODZILLA', 'VR38DETT', 'STG3', 'LIBERTYWALK'],
    isFeatured: false,
    statusBadge: 'EXCEPCIONAL',
    km: 22000,
    city: 'Vitória'
  },
  {
    id: 'lancer-evo',
    name: 'MITSUBISHI LANCER EVO IX',
    brand: 'Mitsubishi',
    model: 'Lancer Evolution IX',
    year: 2006,
    price: 450000,
    transmission: 'Manual',
    type: 'Rally',
    category: 'Carro',
    engine: '4G63 MIVEC',
    specs: {
      power: '400 HP',
      torque: '510 NM',
      zeroToHundred: '4.1s',
      topSpeed: '275 km/h',
      weight: '1,410 kg',
      traction: 'Super All Wheel Control (S-AWC)',
      zeroToTwoHundred: '12.2s'
    },
    description: 'O ícone supremo do rally japonês de pista com motor 4G63 equipado com cabeçote MIVEC de alto fluxo. Na clássica cor branca com capô completo e asa em fibra de carbono real, rodas exclusivas e escape completo.',
    bullets: [
      'Clássico motor 4G63 MIVEC de 400 HP',
      'Capô e aerofólio completo em fibra de carbono',
      'Tração inteligente S-AWC selecionável para asfalto ou cascalho',
      'Interior de corrida original com bancos Recaro'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzEYgRi38JC5VTH_v0XmxeCrB0pSkuT0QeMZkOTdY5X6MF_MeWIoIgPsKTK0JUk1UdGfYRbWI6uRaTAReObSdM4BiQN2mxDWf8iV-itQkjQ3NdYPhTM3cCyLYqnBFQOE_FS92eD2k-QIXrLJZADVN5l4HAiZTQi3Olwl_l-x3NVnkAIoZ0MbJ5Tjvk6LhWGQ3gbo-D93HpdyuxxwKTlREDtRqzyTQTG4ovwS_BBRm4J6BdT-o-qixq43O2Xt_imr3oF7bw8Nk9X99F',
    gallery: [],
    tags: ['Rally', '4G63', 'Evo9', 'Turbo'],
    isFeatured: false,
    statusBadge: 'RALLY',
    km: 68000,
    city: 'Curitiba'
  }
];
