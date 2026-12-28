// Plataformas técnicas ampliadas y clasificador automático para el 100% del catálogo (3.785 motos)
// Complementa PLATAFORMAS_BASE y FICHAS_POR_ID de fichas_tecnicas.js sin sobreescribir fichas auditadas (C1-C3).

(function () {
  const EXTRA_PLATAFORMAS = {
    CICLOMOTOR_50_70: {
      nombre: "Ciclomotor / Mini 50–90 cc (2T / 4T)",
      segmento: "Ciclomotor / 50-90cc",
      rodado: {
        cubierta_del: "2.25-17 o 2.50-16 / 2.25-16 TT (verificar rodado exacto)",
        cubierta_tras: "2.50-17 o 2.75-16 TT",
        llanta_del: "16\" o 17\" rayos / chapa",
        llanta_tras: "16\" o 17\" rayos / chapa",
        montaje: "Uso con cámara (TT)"
      },
      motor: {
        arquitectura: "Monocilíndrico 2T (mezcla) o 4T horizontal 50–90 cc",
        cilindrada_real: "49 – 85 cc",
        cilindro_diametro: "40 – 47 mm (50–70 cc) / 50 mm (90 cc)",
        perno_piston: "10 mm / 12 mm / 13 mm",
        altura_cilindro: "Específica por motor (Juki / Zanella / Minarelli / C70-C90)",
        refrigeracion: "Aire natural",
        alimentacion: "Carburador 14–18 mm"
      },
      frenos: {
        delantero: "Tambor 95–110 mm",
        trasero: "Tambor 95–110 mm"
      },
      transmision: {
        paso: "415 / 420 / 428",
        relacion: "Piñón 11T–14T / Corona 36T–46T",
        anclaje_corona: "4 bulones o chaveta según maza",
        eje_pinon: "Eje fino ciclomotor",
        embrague: "Automático centrífugo (2T) o semiautomático (4T)"
      },
      electricos: {
        encendido: "CDI 2T/4T o encendido a platino (modelos antiguos)",
        estator: "Volante magnético 2 o 4 bobinas",
        bateria: "Sin batería (6V/12V alterna) o 12V 4Ah",
        bujia: "BP6HS / C7HSA"
      },
      opticas: {
        faro_del: "Óptica delantera propia del modelo (lámpara 12V 25/25W o 6V)",
        faro_tras: "Faro trasero propio del modelo",
        exclusiones: "Verificar siempre voltaje (6V vs 12V) y ficha."
      },
      filtros_cables: {
        filtro_aire: "Malla metálica o espuma en carburador",
        filtro_aceite: "No aplica (2T) / Malla interna (4T)",
        cables: "Acelerador, freno delantero, freno trasero, descompresor (en 2T)"
      }
    },

    SCOOTER_50_150: {
      nombre: "Scooter Urbano 50–150 cc (Automático CVT)",
      segmento: "Scooter / Maxiscooter",
      rodado: {
        cubierta_del: "3.50-10 o 90/90-12 / 120/70-12 TL (verificar rodado 10\", 12\" o 14\")",
        cubierta_tras: "3.50-10 o 100/90-10 / 130/70-12 TL",
        llanta_del: "10\", 12\" o 14\" Aleación / Acero",
        llanta_tras: "10\", 12\" o 14\" Aleación / Acero",
        montaje: "Uso sin cámara (TL)"
      },
      motor: {
        arquitectura: "Monocilíndrico horizontal 4T GY6 (125/150) o 2T (50 cc) con variador CVT",
        cilindrada_real: "50 / 125 / 150 cc",
        cilindro_diametro: "52,4 mm (GY6 125) / 57,4 mm (GY6 150) / 40 mm (50 2T)",
        perno_piston: "15 mm (GY6 125/150) / 10–12 mm (50 cc)",
        altura_cilindro: "Específica GY6 / Honda / Yamaha / Kymco",
        refrigeracion: "Aire forzado por turbina (o líquida en PCX/NMAX)",
        alimentacion: "Carburador diafragma PD24J (GY6) o Inyección FI (PCX/NMAX/Vespa)"
      },
      frenos: {
        delantero: "Disco 190–220 mm (o tambor en 50 cc)",
        trasero: "Tambor 110–130 mm (o disco en 150 Full)"
      },
      transmision: {
        paso: "Correa dentada CVT (ej. 743-20-30 / 835-20-30 / 842-20-30 según largo de cárter)",
        relacion: "Variador delantero + 6 rodillos (18x14 mm en GY6) + embrague centrífugo",
        anclaje_corona: "No aplica (CVT)",
        eje_pinon: "No aplica (CVT)",
        embrague: "Automático centrífugo seco con campana"
      },
      electricos: {
        encendido: "CDI GY6 6 pines (4+2) CA/CC o ECU (FI)",
        estator: "8 bobinas (GY6) / trifásico (FI)",
        bateria: "12V 6Ah / 7Ah (YTX7A-BS)",
        bujia: "C7HSA / CR7HSA / CR7E"
      },
      opticas: {
        faro_del: "Óptica delantera integrada al manubrio o escudo frontal (propia por modelo)",
        faro_tras: "Faro trasero propio del modelo",
        exclusiones: "En scooters las ópticas y cachas son exclusivas por carrocería."
      },
      filtros_cables: {
        filtro_aire: "Cartucho de papel/espuma en caja filtrera lateral sobre tapa CVT",
        filtro_aceite: "Dedal metálico bajo tapón de drenaje",
        cables: "Acelerador largo (1,80–2,00 m) y freno trasero largo"
      }
    },

    CALLE_200_250: {
      nombre: "Calle / Street 200–250 cc (Monocilíndrica / Bicilíndrica)",
      segmento: "Calle 200-250",
      rodado: {
        cubierta_del: "90/90-17 o 100/80-17 TL (80/100-18 en calle clásica)",
        cubierta_tras: "110/80-17 o 130/70-17 TL (100/90-18 en calle clásica)",
        llanta_del: "17\" o 18\" Aleación",
        llanta_tras: "17\" o 18\" Aleación",
        montaje: "Uso sin cámara (TL)"
      },
      motor: {
        arquitectura: "Monocilíndrico 4T OHC/DOHC (o varillero 200 chino)",
        cilindrada_real: "196 – 249 cc",
        cilindro_diametro: "63,5–65,5 mm (200) / 70–73 mm (250)",
        perno_piston: "15 mm (200 chino) / 16–17 mm (250)",
        altura_cilindro: "Específica por motor (verificar cadenero vs varillero)",
        refrigeracion: "Aire / Aire + radiador de aceite / Líquida",
        alimentacion: "Carburador PZ30 / BS29 o Inyección electrónica FI"
      },
      frenos: {
        delantero: "Disco 260–280 mm (ABS en modelos 2018+)",
        trasero: "Disco 220–240 mm o Tambor 130 mm"
      },
      transmision: {
        paso: "428H (200) o 520 / 520H (250)",
        relacion: "Piñón 14T–16T / Corona 38T–45T",
        anclaje_corona: "4 o 6 bulones según maza",
        eje_pinon: "20 mm (428) o eje grueso (520)",
        embrague: "Manual multidisco 5–6 discos en baño de aceite"
      },
      electricos: {
        encendido: "CDI CC (carburada) o ECU (inyección FI)",
        estator: "8–12–18 bobinas según modelo",
        bateria: "12V 7Ah / 9Ah (YTX7L-BS / YTX9-BS)",
        bujia: "D8EA / CR8E / CPR8EA-9"
      },
      opticas: {
        faro_del: "Óptica delantera propia del modelo (H4 halógena o LED en 2020+)",
        faro_tras: "Faro trasero propio del modelo",
        exclusiones: "Verificar año de restyling (halógeno vs LED)."
      },
      filtros_cables: {
        filtro_aire: "Cartucho de papel o espuma específico",
        filtro_aceite: "Cartucho de papel o malla + centrífugo",
        cables: "Embrague, acelerador y velocímetro (o sensor electrónico)"
      }
    },

    NAKED_MEDIA_250_500: {
      nombre: "Naked Media Cilindrada 250–500 cc",
      segmento: "Naked 250-500",
      rodado: {
        cubierta_del: "110/70-17 (o 110/70R17) TL",
        cubierta_tras: "140/70-17 o 150/60R17 / 160/60R17 TL",
        llanta_del: "17 x 3.00 / 3.50 Aleación",
        llanta_tras: "17 x 4.00 / 4.50 Aleación",
        montaje: "Uso sin cámara (TL)"
      },
      motor: {
        arquitectura: "Monocilíndrico o Bicilíndrico paralelo 4T DOHC 4 válvulas por cilindro",
        cilindrada_real: "250 – 500 cc",
        cilindro_diametro: "62–89 mm según configuración (1 o 2 cilindros)",
        perno_piston: "Específico OEM",
        altura_cilindro: "Específica OEM",
        refrigeracion: "Líquida con electroventilador (aire/aceite en CB250/FZ25)",
        alimentacion: "Inyección electrónica EFI"
      },
      frenos: {
        delantero: "Disco 290–320 mm (simple o doble) con ABS",
        trasero: "Disco 220–240 mm con ABS"
      },
      transmision: {
        paso: "520 O-ring / X-ring (428H en algunos 250)",
        relacion: "Específica por modelo (ej. 14/43, 15/45)",
        anclaje_corona: "5 o 6 bulones",
        eje_pinon: "Específico OEM",
        embrague: "Manual multidisco (asistido/antirrebote en modelos 2018+)"
      },
      electricos: {
        encendido: "ECU electrónica (NO lleva CDI)",
        estator: "Trifásico",
        bateria: "12V 7Ah – 10Ah AGM (YTX7L-BS / YTX9-BS / YTZ10S)",
        bujia: "CR8E / CR9E / LKAR8A-9 / Iridium"
      },
      opticas: {
        faro_del: "Óptica delantera naked propia del modelo (LED en 2018+)",
        faro_tras: "Faro trasero LED propio del modelo",
        exclusiones: "Matrices exclusivas por modelo y generación."
      },
      filtros_cables: {
        filtro_aire: "Cartucho de papel específico OEM",
        filtro_aceite: "Cartucho de papel o metálico roscado (ej. HF112 / HF204 / HF155)",
        cables: "Embrague, acelerador doble (o Ride-by-Wire)"
      }
    },

    NAKED_ALTA_600_1200: {
      nombre: "Naked Alta Cilindrada 600–1300 cc",
      segmento: "Naked 600+",
      rodado: {
        cubierta_del: "120/70ZR17 (58W) Radial TL",
        cubierta_tras: "180/55ZR17 (73W) o 190/50ZR17 / 190/55ZR17 Radial TL",
        llanta_del: "17 x 3.50 Aleación",
        llanta_tras: "17 x 5.50 / 6.00 Aleación",
        montaje: "Uso sin cámara (TL) — Radial ZR"
      },
      motor: {
        arquitectura: "Bicilíndrico / Tricilíndrico / Tetracilíndrico 4T DOHC 4 válvulas por cilindro",
        cilindrada_real: "600 – 1300 cc",
        cilindro_diametro: "Específico OEM multicilindro",
        perno_piston: "Específico OEM",
        altura_cilindro: "Bloque integrado OEM",
        refrigeracion: "Líquida",
        alimentacion: "Inyección electrónica multipunto (Ride-by-Wire en modernos)"
      },
      frenos: {
        delantero: "Doble disco 300–320 mm pinzas radiales 4 pistones + ABS",
        trasero: "Disco 240–265 mm + ABS"
      },
      transmision: {
        paso: "525 / 530 X-ring reforzada (o cardán en modelos específicos)",
        relacion: "Específica OEM (ej. 16/43, 16/45)",
        anclaje_corona: "5 o 6 bulones",
        eje_pinon: "Específico OEM",
        embrague: "Multidisco asistido y antirrebote (cable o hidráulico)"
      },
      electricos: {
        encendido: "ECU electrónica con mapas de potencia",
        estator: "Trifásico alta potencia",
        bateria: "12V 9Ah – 12Ah AGM (YTZ10S / YTX12-BS / YTX14-BS)",
        bujia: "Iridium (CR9EIA-9 / LMAR9E-J según marca)"
      },
      opticas: {
        faro_del: "Óptica delantera exclusiva OEM (Full LED en generaciones recientes)",
        faro_tras: "Faro trasero LED OEM",
        exclusiones: "Piezas exclusivas por año/generación."
      },
      filtros_cables: {
        filtro_aire: "Elemento de papel OEM / lavable tipo K&N",
        filtro_aceite: "Filtro metálico roscado (HF204 / HF303 / HF138 según marca)",
        cables: "Embrague (cable o bomba hidráulica) y acelerador"
      }
    },

    ENDURO_2T_COMPETICION: {
      nombre: "Motocross / Enduro 2 Tiempos (65–300 cc 2T)",
      segmento: "Motocross / Enduro 2T",
      rodado: {
        cubierta_del: "80/100-21 (o 90/90-21) Off-Road TT (17\"/19\" en 65–85 cc)",
        cubierta_tras: "100/90-19 (Cross) o 110/100-18 / 140/80-18 (Enduro) TT",
        llanta_del: "21 x 1.60 Aluminio rayos (14\"/17\"/19\" en 65–85 cc)",
        llanta_tras: "19 x 1.85/2.15 (Cross) o 18 x 2.15 (Enduro) Aluminio rayos",
        montaje: "Uso con cámara reforzada (TT) o Mousse"
      },
      motor: {
        arquitectura: "Monocilíndrico 2 Tiempos con láminas (flapper) y válvula de escape",
        cilindrada_real: "65 / 85 / 125 / 200 / 250 / 300 cc",
        cilindro_diametro: "54 mm (125) / 66,4 mm (250) / 72 mm (300) — cilindro Nikasil",
        perno_piston: "15 mm (125) / 18 mm (250–300) con jaula de agujas",
        altura_cilindro: "Específica OEM (medida pistón A/B/C según desgaste Nikasil)",
        refrigeracion: "Líquida (doble radiador)",
        alimentacion: "Carburador Keihin PWK / Mikuni TMX o Inyección TPI/TBI (KTM/Husqvarna 2018+)"
      },
      frenos: {
        delantero: "Disco 260–270 mm (Brembo / Nissin)",
        trasero: "Disco 220–240 mm"
      },
      transmision: {
        paso: "520 (420/428 en 65–85 cc)",
        relacion: "Enduro: 13/50 x 114–118L | Cross: 13/48–51",
        anclaje_corona: "6 bulones (avellanados en KTM/Husqvarna)",
        eje_pinon: "Específico OEM",
        embrague: "Manual multidisco (hidráulico Brembo/Magura en europeas, cable en japonesas)"
      },
      electricos: {
        encendido: "CDI digital de competición (o ECU en TPI/TBI)",
        estator: "Encendido directo (Enduro suma bobina de luces)",
        bateria: "Sin batería (Cross) / Litio 12V en Enduro con arranque eléctrico",
        bujia: "BR8EG / BR8ES / BR9EG"
      },
      opticas: {
        faro_del: "Portanúmero (Cross) o Máscara Enduro con óptica halógena/LED",
        faro_tras: "Sin faro (Cross) o Colín LED Enduro",
        exclusiones: "En 2T el pistón se pide por letra (A/B/C) y año exacto."
      },
      filtros_cables: {
        filtro_aire: "Espuma aceitada lavable (Twin Air / específico por año)",
        filtro_aceite: "No lleva filtro de aceite de motor (aceite de caja independiente)",
        cables: "Acelerador 2T y embrague (o latiguillo hidráulico)"
      }
    },

    ENDURO_4T_COMPETICION: {
      nombre: "Motocross / Enduro 4 Tiempos (250–500 cc 4T)",
      segmento: "Motocross / Enduro 4T",
      rodado: {
        cubierta_del: "80/100-21 o 90/90-21 Off-Road TT",
        cubierta_tras: "110/90-19 (Cross) o 120/90-18 / 140/80-18 (Enduro) TT",
        llanta_del: "21 x 1.60 Aluminio rayos",
        llanta_tras: "19 x 2.15 (Cross) o 18 x 2.15 (Enduro) Aluminio rayos",
        montaje: "Uso con cámara reforzada (TT) o Mousse"
      },
      motor: {
        arquitectura: "Monocilíndrico 4T DOHC / Unicam 4 válvulas de titanio",
        cilindrada_real: "250 / 350 / 450 / 500 cc",
        cilindro_diametro: "77–79 mm (250F) / 88 mm (350F) / 95–97 mm (450F)",
        perno_piston: "16 mm (250F) / 19 mm (450F)",
        altura_cilindro: "Cilindro Nikasil OEM específico por año",
        refrigeracion: "Líquida",
        alimentacion: "Inyección electrónica EFI (carburador Keihin FCR en anteriores a 2010)"
      },
      frenos: {
        delantero: "Disco 260–270 mm",
        trasero: "Disco 220–240 mm"
      },
      transmision: {
        paso: "520 reforzada / O-ring",
        relacion: "Piñón 13T–14T / Corona 48T–52T",
        anclaje_corona: "6 bulones",
        eje_pinon: "Específico OEM",
        embrague: "Manual multidisco (cable o hidráulico)"
      },
      electricos: {
        encendido: "ECU de inyección / CDI competición",
        estator: "Trifásico alta salida (Enduro) / compacto (Cross)",
        bateria: "Litio 12V (arranque eléctrico) o sin batería (patada)",
        bujia: "Iridium CR8EIX / CR9EIA-9"
      },
      opticas: {
        faro_del: "Portanúmero (Cross) o Máscara Enduro",
        faro_tras: "Colín LED (Enduro)",
        exclusiones: "Verificar año exacto para pastillas, filtros de aceite y cadena de distribución."
      },
      filtros_cables: {
        filtro_aire: "Espuma aceitada lavable",
        filtro_aceite: "Cartucho de papel pequeño (ej. HF116 / HF140 / HF652)",
        cables: "Acelerador doble (ida y vuelta) y embrague"
      }
    },

    MAXITRAIL_800_1300: {
      nombre: "Maxitrail / Adventure Alta Cilindrada (800–1300 cc)",
      segmento: "Trail / Adventure",
      rodado: {
        cubierta_del: "90/90-21 (off-road) o 110/80R19 / 120/70R19 (touring) TL",
        cubierta_tras: "150/70R17 / 150/70R18 / 170/60R17 Radial TL",
        llanta_del: "21\" o 19\" Rayos tubeless / Aleación",
        llanta_tras: "17\" o 18\" Rayos tubeless / Aleación",
        montaje: "Uso sin cámara (TL) — Radial"
      },
      motor: {
        arquitectura: "Bicilíndrico (paralelo, en V o bóxer) o Tricilíndrico 4T DOHC",
        cilindrada_real: "750 – 1300 cc",
        cilindro_diametro: "Específico OEM",
        perno_piston: "Específico OEM",
        altura_cilindro: "Específica OEM",
        refrigeracion: "Líquida (o aire/aceite en GS antiguas)",
        alimentacion: "Inyección electrónica Ride-by-Wire"
      },
      frenos: {
        delantero: "Doble disco 305–320 mm pinzas 4 pistones + ABS en curva",
        trasero: "Disco 256–285 mm + ABS desconectable"
      },
      transmision: {
        paso: "525 X-ring (o Cardán en BMW GS / Triumph 1200 / Super Ténéré)",
        relacion: "Específica OEM (o transmisión final por cardán)",
        anclaje_corona: "5 o 6 bulones (si lleva cadena)",
        eje_pinon: "Específico OEM",
        embrague: "Multidisco asistido/antirrebote (hidráulico o cable)"
      },
      electricos: {
        encendido: "ECU electrónica con IMU",
        estator: "Alternador trifásico alta potencia",
        bateria: "12V 11Ah – 14Ah AGM / Litio (YTX14-BS / YTZ14S)",
        bujia: "Iridium OEM"
      },
      opticas: {
        faro_del: "Doble óptica o proyector Full LED OEM",
        faro_tras: "LED OEM",
        exclusiones: "Piezas exclusivas por año y generación."
      },
      filtros_cables: {
        filtro_aire: "Cartucho de papel OEM",
        filtro_aceite: "Filtro metálico roscado (ej. HF160 / HF164 / HF204)",
        cables: "Ride-by-Wire (sin cable de acelerador en modelos modernos)"
      }
    },

    CUSTOM_CHOPPER_150_250: {
      nombre: "Custom / Chopper 125–350 cc (Patagonian / GN / Avenger / HD)",
      segmento: "Custom / Chopper",
      rodado: {
        cubierta_del: "2.75-18 o 90/90-18 / 3.00-18 TT/TL (110/90-16 en algunas 250)",
        cubierta_tras: "110/90-16 o 120/90-16 / 130/90-15 TT/TL",
        llanta_del: "18\" o 17\" Rayos / Aleación",
        llanta_tras: "15\" o 16\" Rayos / Aleación",
        montaje: "TT (rayos) / TL (aleación)"
      },
      motor: {
        arquitectura: "Monocilíndrico 125/150/200 (CG/GN) o Bicilíndrico paralelo 250 cc 4T",
        cilindrada_real: "125 – 320 cc",
        cilindro_diametro: "57–62 mm (150) / 53–55 mm x2 (bicilíndrica 250)",
        perno_piston: "14–15 mm",
        altura_cilindro: "Específica por motor (verificar 1 vs 2 cilindros)",
        refrigeracion: "Aire natural (o líquida en 250/350 bicilíndricas)",
        alimentacion: "Carburador (o doble carburador / FI en recientes)"
      },
      frenos: {
        delantero: "Disco 240–280 mm (doble disco en algunas 250)",
        trasero: "Tambor 130 mm (o disco 220 mm en 250/350)"
      },
      transmision: {
        paso: "428H (125–150) / 520 o 530 (250–350)",
        relacion: "125/150: 14–15 / 38–43 | 250: 14 / 32–36",
        anclaje_corona: "4 o 6 bulones",
        eje_pinon: "17–20 mm",
        embrague: "Manual multidisco en baño de aceite"
      },
      electricos: {
        encendido: "CDI 6 pines (150) / doble CDI o TCI (bicilíndrica 250)",
        estator: "8–12 bobinas",
        bateria: "12V 7Ah / 9Ah (YB7A-A / YB9-B / YTX9-BS)",
        bujia: "D8EA / CR7HSA / CR8E"
      },
      opticas: {
        faro_del: "Faro delantero redondo cromado tipo Custom (lámpara H4)",
        faro_tras: "Faro trasero tipo Custom sobre guardabarros",
        exclusiones: "NO confundir anclajes de faro redondo Custom con CG 150 calle."
      },
      filtros_cables: {
        filtro_aire: "Cartucho lateral bajo cacha cromada",
        filtro_aceite: "Malla interna o cartucho de papel (GN 125: HF131)",
        cables: "Cables más largos por manubrio alto tipo Chopper"
      }
    },

    CUSTOM_CRUISER_400_1800: {
      nombre: "Custom / Cruiser Alta Cilindrada (400–1800 cc)",
      segmento: "Custom / Chopper",
      rodado: {
        cubierta_del: "100/90-19 o 130/90-16 / 90/90-21 TL/TT",
        cubierta_tras: "150/80-16 o 170/80-15 / 180/65B16 / 200/55R17 TL",
        llanta_del: "16\", 19\" o 21\" Rayos / Aleación",
        llanta_tras: "15\", 16\" o 17\" Rayos / Aleación",
        montaje: "TL o TT según llanta"
      },
      motor: {
        arquitectura: "Bicilíndrico en V (V-Twin) o Bicilíndrico paralelo 4T",
        cilindrada_real: "400 – 1800 cc",
        cilindro_diametro: "Específico OEM",
        perno_piston: "Específico OEM",
        altura_cilindro: "Específica OEM",
        refrigeracion: "Aire / Aire-aceite / Líquida",
        alimentacion: "Inyección electrónica EFI (carburador en clásicas)"
      },
      frenos: {
        delantero: "Disco simple o doble 300–320 mm",
        trasero: "Disco 260–290 mm (tambor en clásicas)"
      },
      transmision: {
        paso: "Correa dentada, Cardán o Cadena 525/530 (según marca)",
        relacion: "Específica OEM",
        anclaje_corona: "Polea / Cardán / Corona OEM",
        eje_pinon: "Específico OEM",
        embrague: "Manual multidisco reforzado"
      },
      electricos: {
        encendido: "ECU electrónica / TCI",
        estator: "Alternador trifásico",
        bateria: "12V 12Ah – 20Ah AGM (YTX14-BS / YTX20L-BS)",
        bujia: "Específica OEM"
      },
      opticas: {
        faro_del: "Faro redondo 5.75\" o 7\" (halógeno H4 o LED)",
        faro_tras: "Faro trasero sobre guardabarros",
        exclusiones: "Verificar diámetro de faro (5.75\" vs 7\")."
      },
      filtros_cables: {
        filtro_aire: "Cartucho lateral tipo Cruiser",
        filtro_aceite: "Filtro metálico roscado cromado/negro OEM",
        cables: "Cables largos según altura de manubrio"
      }
    },

    DEPORTIVA_250_400: {
      nombre: "Deportiva / Carenada 200–400 cc (Ninja / R3 / CBR / RC / RS)",
      segmento: "Deportiva / Pista",
      rodado: {
        cubierta_del: "110/70-17 (o 110/70R17) TL",
        cubierta_tras: "140/70-17 o 150/60R17 TL",
        llanta_del: "17 x 3.00 Aleación",
        llanta_tras: "17 x 4.00 Aleación",
        montaje: "Uso sin cámara (TL)"
      },
      motor: {
        arquitectura: "Bicilíndrico paralelo o Monocilíndrico 4T DOHC 4 válvulas/cil.",
        cilindrada_real: "200 – 400 cc",
        cilindro_diametro: "62–70 mm (bicilíndrica) / 72–89 mm (monocilíndrica)",
        perno_piston: "Específico OEM",
        altura_cilindro: "Específica OEM",
        refrigeracion: "Líquida",
        alimentacion: "Inyección electrónica EFI (carburador en Ninja 250R 2008–2012)"
      },
      frenos: {
        delantero: "Disco 290–320 mm + ABS",
        trasero: "Disco 220–240 mm + ABS"
      },
      transmision: {
        paso: "520 O-ring / X-ring",
        relacion: "Ej. Ninja 300: 14/42 | R3: 14/43 | Ninja 400: 14/41",
        anclaje_corona: "5 o 6 bulones",
        eje_pinon: "Específico OEM",
        embrague: "Manual multidisco (antirrebote en modelos recientes)"
      },
      electricos: {
        encendido: "ECU electrónica",
        estator: "Trifásico",
        bateria: "12V 7Ah – 9Ah (YTX9-BS / YTZ8V)",
        bujia: "CR8E / CR9E / LMAR8G"
      },
      opticas: {
        faro_del: "Doble óptica carenada exclusiva del modelo",
        faro_tras: "Faro trasero deportivo LED integrado al colín",
        exclusiones: "Ópticas y carenados exclusivos por año/generación."
      },
      filtros_cables: {
        filtro_aire: "Cartucho bajo tanque específico OEM",
        filtro_aceite: "Filtro metálico roscado (HF303 / HF204) o cartucho",
        cables: "Acelerador doble y embrague"
      }
    },

    DEPORTIVA_600_1100: {
      nombre: "Superdeportiva / Pista 600–1100 cc (R6/R1/CBR/ZX/GSX-R/Panigale)",
      segmento: "Deportiva / Pista",
      rodado: {
        cubierta_del: "120/70ZR17 (58W) Radial TL",
        cubierta_tras: "180/55ZR17 (600 cc) / 190/55ZR17 o 200/55ZR17 (1000 cc) Radial TL",
        llanta_del: "17 x 3.50 Aleación / Forjada",
        llanta_tras: "17 x 5.50 (600) / 17 x 6.00 (1000)",
        montaje: "Uso sin cámara (TL) — Radial ZR"
      },
      motor: {
        arquitectura: "4 cilindros en línea / V4 / V2 4T DOHC 16 válvulas",
        cilindrada_real: "599 – 1103 cc",
        cilindro_diametro: "Específico OEM",
        perno_piston: "Específico OEM",
        altura_cilindro: "Bloque integrado OEM",
        refrigeracion: "Líquida",
        alimentacion: "Inyección electrónica doble inyector por cilindro"
      },
      frenos: {
        delantero: "Doble disco flotante 310–330 mm pinzas radiales Brembo/Tokico/Nissin",
        trasero: "Disco 220–245 mm"
      },
      transmision: {
        paso: "525 / 530 X-ring (520 en kits de pista)",
        relacion: "Específica OEM (ej. 16/43, 16/45)",
        anclaje_corona: "5 o 6 bulones",
        eje_pinon: "Específico OEM",
        embrague: "Multidisco antirrebote (Slipper Clutch)"
      },
      electricos: {
        encendido: "ECU electrónica de alto rendimiento",
        estator: "Trifásico",
        bateria: "12V 9Ah – 10Ah AGM / Litio (YTZ10S)",
        bujia: "Iridium (CR9EIA-9 / CR10EK)"
      },
      opticas: {
        faro_del: "Doble óptica aerodinámica carenada OEM",
        faro_tras: "Faro trasero LED OEM",
        exclusiones: "Cambia en cada generación (ej. 2008-2011 vs 2012-2016 vs 2017+)."
      },
      filtros_cables: {
        filtro_aire: "Cartucho de alto flujo en airbox",
        filtro_aceite: "Filtro metálico roscado (HF204 / HF138 / HF303)",
        cables: "Ride-by-Wire o doble cable acelerador + embrague"
      }
    },

    ATV_CUATRICICLO_50_250: {
      nombre: "Cuatriciclo / ATV 50–250 cc",
      segmento: "ATV / Cuatriciclo",
      rodado: {
        cubierta_del: "19x7-8 o 21x7-10 (16x8-7 en 110 cc) TL",
        cubierta_tras: "18x9.5-8 o 20x10-9 / 20x11-9 TL",
        llanta_del: "7\", 8\" o 10\" Acero / Aluminio 4 agujeros",
        llanta_tras: "7\", 8\" o 9\" Acero / Aluminio 4 agujeros",
        montaje: "Uso sin cámara (TL) baja presión (4–7 PSI)"
      },
      motor: {
        arquitectura: "Monocilíndrico 4T (110 horizontal / 200-250 vertical) o 2T (Blaster 200)",
        cilindrada_real: "50 – 250 cc",
        cilindro_diametro: "52,4 mm (110) / 63,5–67 mm (200–250)",
        perno_piston: "13 mm (110) / 15–16 mm (200–250)",
        altura_cilindro: "Específica por motor",
        refrigeracion: "Aire natural / forzado",
        alimentacion: "Carburador"
      },
      frenos: {
        delantero: "Doble tambor o doble disco hidráulico",
        trasero: "Disco hidráulico en eje trasero"
      },
      transmision: {
        paso: "428H (110–150) / 520H (200–250)",
        relacion: "Con marcha atrás (en la mayoría de 4T)",
        anclaje_corona: "Porta-corona de eje trasero 4 bulones",
        eje_pinon: "17–20 mm",
        embrague: "Semiautomático / Automático CVT / Manual (deportivos)"
      },
      electricos: {
        encendido: "CDI CA/CC",
        estator: "6–8 bobinas",
        bateria: "12V 5Ah / 7Ah / 9Ah (YTX7L-BS / YTX9-BS)",
        bujia: "C7HSA / D8EA / BR8ES"
      },
      opticas: {
        faro_del: "Doble óptica frontal integrada al carenado",
        faro_tras: "Faro trasero LED/halógeno central",
        exclusiones: "Verificar siempre medida de llanta en pulgadas (7\", 8\", 9\" o 10\")."
      },
      filtros_cables: {
        filtro_aire: "Espuma aceitada lavable",
        filtro_aceite: "Malla interna o cartucho",
        cables: "Acelerador de gatillo (pulgar) y freno de estacionamiento"
      }
    },

    ATV_CUATRICICLO_300_1000: {
      nombre: "Cuatriciclo / ATV / UTV 300–1000 cc (Polaris / Raptor / Grizzly / TRX)",
      segmento: "ATV / Cuatriciclo",
      rodado: {
        cubierta_del: "21x7-10 (Deportivo) o 25x8-12 / 26x9-12 (4x4 Parrillero) TL",
        cubierta_tras: "20x10-9 / 20x11-9 (Deportivo) o 25x10-12 / 26x11-12 (4x4) TL",
        llanta_del: "10\" (Deportivo) o 12\" / 14\" (4x4)",
        llanta_tras: "9\" (Deportivo) o 12\" / 14\" (4x4)",
        montaje: "Uso sin cámara (TL) 4–6 telas"
      },
      motor: {
        arquitectura: "Monocilíndrico o Bicilíndrico 4T (o 2T bicilíndrico Banshee 350)",
        cilindrada_real: "300 – 1000 cc",
        cilindro_diametro: "Específico OEM",
        perno_piston: "Específico OEM",
        altura_cilindro: "Específica OEM",
        refrigeracion: "Líquida con electroventilador (aire/aceite en 350 clásicos)",
        alimentacion: "Inyección electrónica EFI (carburador en anteriores a 2008)"
      },
      frenos: {
        delantero: "Doble disco hidráulico",
        trasero: "Disco hidráulico en eje / cardán"
      },
      transmision: {
        paso: "Cadena 520 O-ring (Deportivos: Raptor/Banshee) o Correa CVT + Cardán 4x4 (Polaris/Grizzly)",
        relacion: "Deportivos: 14/38–40 | 4x4: Alta / Baja / Reversa",
        anclaje_corona: "4–6 bulones (cadena) o diferencial (4x4)",
        eje_pinon: "Específico OEM",
        embrague: "Manual multidisco (Deportivos) o Automático CVT (4x4)"
      },
      electricos: {
        encendido: "ECU electrónica (EFI) o CDI",
        estator: "Trifásico alta potencia",
        bateria: "12V 12Ah – 20Ah AGM (YTX14-BS / YTX20L-BS)",
        bujia: "CR8E / BKR6E / BR8ES (Banshee)"
      },
      opticas: {
        faro_del: "Doble óptica frontal + faro en manubrio (en 4x4)",
        faro_tras: "Faro trasero LED/halógeno",
        exclusiones: "Separar siempre ATV Deportivo (cadena, rodado 10\"/9\") de 4x4 Parrillero (CVT/cardán, rodado 12\"/14\")."
      },
      filtros_cables: {
        filtro_aire: "Espuma lavable o cartucho papel de trabajo pesado",
        filtro_aceite: "Filtro metálico roscado o cartucho OEM",
        cables: "Acelerador de gatillo, embrague (deportivos), freno estacionamiento"
      }
    },

    MOTO_ELECTRICA: {
      nombre: "Moto / Scooter Eléctrico",
      segmento: "Eléctrica",
      rodado: {
        cubierta_del: "90/90-10 o 90/90-12 / 110/70-12 TL",
        cubierta_tras: "90/90-10 o 90/90-12 / 120/70-12 TL (motor en maza)",
        llanta_del: "10\" o 12\" Aleación",
        llanta_tras: "10\" o 12\" con motor Hub integrado",
        montaje: "Uso sin cámara (TL)"
      },
      motor: {
        arquitectura: "Motor eléctrico Brushless (Hub en rueda trasera o central)",
        cilindrada_real: "Eléctrica (1.000 W – 5.000 W)",
        cilindro_diametro: "No aplica (sin motor a combustión)",
        perno_piston: "No aplica",
        altura_cilindro: "No aplica",
        refrigeracion: "Aire",
        alimentacion: "Batería Litio extraíble o Plomo-Gel (48V / 60V / 72V)"
      },
      frenos: {
        delantero: "Disco hidráulico 180–220 mm",
        trasero: "Disco o tambor + freno regenerativo"
      },
      transmision: {
        paso: "Transmisión directa en maza (o correa/cadena en motor central)",
        relacion: "Directa eléctrica",
        anclaje_corona: "No aplica",
        eje_pinon: "No aplica",
        embrague: "No aplica"
      },
      electricos: {
        encendido: "Controladora electrónica (Controller) + conversor DC-DC 12V",
        estator: "Motor Brushless trifásico con sensores Hall",
        bateria: "Pack 48V / 60V / 72V (20Ah–40Ah)",
        bujia: "No aplica"
      },
      opticas: {
        faro_del: "Óptica delantera Full LED 12V",
        faro_tras: "Faro trasero LED 12V",
        exclusiones: "Verificar voltaje del sistema de luces (12V vía conversor DC-DC)."
      },
      filtros_cables: {
        filtro_aire: "No aplica",
        filtro_aceite: "No aplica",
        cables: "Puño acelerador electrónico (sensor Hall), cables de freno con sensor de corte"
      }
    }
  };

  // Fusionar en PLATAFORMAS_BASE global
  window.PLATAFORMAS_BASE = Object.assign({}, window.PLATAFORMAS_BASE || {}, EXTRA_PLATAFORMAS);

  /**
   * Clasificador técnico inteligente para cualquier moto del Excel que no tenga
   * una ficha manual auditada en FICHAS_POR_ID.
   * Devuelve { plataforma, segmento, overrides } respetando marca, modelo, cc y tipo de motor.
   */
  window.clasificarMoto = function clasificarMoto(m) {
    const marca = (m.marca || "").toUpperCase();
    const modelo = (m.modelo || "").toUpperCase();
    const version = (m.version || "").toUpperCase();
    const txt = `${marca} ${modelo} ${version}`;
    const cc = Number(m.cc) || 0;
    const motor = (m.motor || "4T").toUpperCase();

    let platKey = "CALLE_150_CG_VARILLERO";

    // 1. Eléctricas
    if (motor === "E" || /\b(ELECTRIC|SUNRA|SUPER SOCO|NIU|E-SCOOTER)\b/.test(txt)) {
      platKey = "MOTO_ELECTRICA";
    }
    // 2. ATV / Cuatriciclos / UTV
    else if (
      marca === "POLARIS" || marca === "CAN-AM" || marca === "CANAM" || marca === "ARCTIC CAT" || marca === "CFMOTO" && /\b(CFORCE|ZFORCE|UFORCE)\b/.test(txt) ||
      /\b(ATV|QUAD|RAPTOR|BANSHEE|BLASTER|GRIZZLY|KODIAK|WOLVERINE|YFZ|YFM|TRX|FOURTRAX|KINGQUAD|LTZ|LTR|OUTLANDER|RENEGADE|SPORTSMAN|SCRAMBLER|RZR|RANGER|KFX|BRUTE FORCE|MULE|CUATRI|GFORCE|NP|DAYTONA ATV)\b/.test(txt)
    ) {
      platKey = cc <= 250 ? "ATV_CUATRICICLO_50_250" : "ATV_CUATRICICLO_300_1000";
    }
    // 3. Maxiscooters (250cc+ o modelos conocidos)
    else if (
      /\b(X-MAX|XMAX|T-MAX|TMAX|XCITING|DOWNTOWN|AK 550|BEVERLY|SR4|JOY RIDE|JOYMAX|MAXSYM|JETMAX|BURGMAN|SILVER WING|FORZA|X-ADV|C 400|C 650|C400|C650|X-TOWN|PEOPLE 300|CRUISYM)\b/.test(txt) ||
      ((marca === "KYMCO" || marca === "SYM" || marca === "PIAGGIO" || marca === "VESPA") && cc >= 250)
    ) {
      platKey = "MAXISCOOTER_14";
    }
    // 4. Scooters urbanos 50-200cc
    else if (
      marca === "VESPA" || marca === "PIAGGIO" || marca === "SYM" ||
      (marca === "KYMCO" && cc < 250) ||
      /\b(SCOOTER|AGILITY|LIKE|PEOPLE|SUPER 8|STYLER|EXCLUSIVE|MOD |CRUISER 150|STRATO|ELITE|PCX|DIO|LEAD|ACTIVA|NM-X|NMAX|RAY ZR|FASCINO|CYGNUS|AXIS|JOG|BWS|ZUM|PRIMA|LIBERTY|MEDLEY|SPRINT|GTS|LX |PICCOLO|MILANO|CLASSIC 150|VESPA|ET2|ET4|FLUO|AEROX|NEO'S|NEOS|ADDRESS|AN 125|AN125|BURGMAN 125|BURGMAN 200)\b/.test(txt)
    ) {
      platKey = "SCOOTER_50_150";
    }
    // 5. Ciclomotores 50-90cc
    else if (cc > 0 && cc <= 90 && !/\b(YZ|CR|KX|RM|SX|TC|MC|CRF|TTR|PW|KLX|DRZ)\b/.test(txt)) {
      platKey = "CICLOMOTOR_50_70";
    }
    // 6. Motocross / Enduro 2T
    else if (
      motor === "2T" &&
      (/\b(YZ|CR |CR$|KX|RM |RM$|SX|EXC|XC|TE |TC |TX |RR|XTRAINER|EC |MC |DT|KDX|TS |AX|TORNADO 2T|FREERIDE)\b/.test(txt) ||
        marca === "KTM" || marca === "HUSQVARNA" || marca === "GAS GAS" || marca === "GASGAS" || marca === "BETA" || marca === "SHERCO" || marca === "TM")
    ) {
      platKey = "ENDURO_2T_COMPETICION";
    }
    // 7. Motocross / Enduro 4T competición
    else if (
      /\b(CRF|YZF|YZ-F|WRF|WR-F|WR 250|WR 450|KXF|KX-F|RMZ|RM-Z|SXF|SX-F|EXCF|EXC-F|XCF|XC-F|FE |FC |FX |RR 4T|DRZ|DR-Z|KLX 450|BETA RR|450 R|250 R|350 EXC|500 EXC)\b/.test(txt) ||
      ((marca === "HUSQVARNA" || marca === "SHERCO" || marca === "GASGAS") && cc >= 250)
    ) {
      platKey = "ENDURO_4T_COMPETICION";
    }
    // 8. Maxitrail / Adventure 750+
    else if (
      cc >= 750 && /\b(GS|GSA|AFRICA|TIGER|MULTISTRADA|ADVENTURE|TENERE|SUPER TENERE|V-STROM|VSTROM|VERSYS|CAPONORD|NORDEN|PAN AMERICA|DESERTX|TRANSALP|NT1100|VARADERO|STELVIO)\b/.test(txt)
    ) {
      platKey = "MAXITRAIL_800_1300";
    }
    // 9. Trail / Adventure media 300-749
    else if (
      /\b(HIMALAYAN|KLR|TRANSALP|V-STROM|VSTROM|VERSYS|TRK|ADVENTURE|TENERE|DOMINATOR|XT 600|XT 660|DR 650|XR 600|XR 650|KLX 650|XRE 300|RALLY|XPULSE|DS525|DS650|500DS|300DS|MT 450|450MT|650MT|800MT|G650|F650|F700|F750|F800|F850|TEKKEN|CORVEN TXR|TXR|TUNDRA 250|SMX 400|ZR 250|SKUA 250)\b/.test(txt)
    ) {
      platKey = cc >= 750 ? "MAXITRAIL_800_1300" : (cc <= 250 ? "ONOFF_250_TORNADO" : "TRAIL_ADVENTURE_17");
    }
    // 10. On-Off / Enduro calle 125-300
    else if (
      /\b(XR|XTZ|XT 125|XT 225|XT 250|NXR|BROS|TORNADO|LANDER|SKUA|TRIAX|SAHEL|ZR |MIRACLE|TUNDRA|STRONGER|TD |SMX|DM |XMM|XTR|ENDURO|CROSS|MOTARD|KLX|DR 125|DR 200|DR 250|DR 350|TT-R|TTR|TTR230|BETA MOTARD|TEMPO)\b/.test(txt)
    ) {
      if (marca === "HONDA" && cc <= 195) platKey = "ONOFF_150_HONDA_XR";
      else if (cc >= 220) platKey = "ONOFF_250_TORNADO";
      else platKey = "ONOFF_150_CHINA";
    }
    // 11. Custom / Chopper / Cruiser
    else if (
      marca === "HARLEY-DAVIDSON" || marca === "HARLEY DAVIDSON" || marca === "INDIAN" || marca === "AMERICANIRONHORSE" || marca === "JAWA" ||
      /\b(CUSTOM|CHOPPER|CRUISER|PATAGONIAN|EAGLE|RIDER|HD 150|HD 254|GMX|AVENGER|SHADOW|REBEL|VULCAN|VIRAGO|V-STAR|VSTAR|DRAGSTAR|INTRUDER|BOULEVARD|MARAUDER|GN 125|GN125|EN 125|METEOR|CLASSIC 350|INTERCEPTOR|CONTINENTAL|BONNEVILLE|THRUXTON|SCRAMBLER|BOBBER|SPORTSTER|SOFTAIL|DYNA|FAT BOY|ROAD KING|ELECTRA|LEYENDA|RUTA 40|SUPERNOVA|DAYTONA 350|RVM 350)\b/.test(txt)
    ) {
      platKey = cc >= 350 ? "CUSTOM_CRUISER_400_1800" : "CUSTOM_CHOPPER_150_250";
    }
    // 12. Deportivas / Pista
    else if (
      /\b(NINJA|ZX|CBR|YZF-R|R1|R6|R3|R15|GSX-R|GSXR|HAYABUSA|PANIGALE|SUPERSPORT|RSV|RS 200|RS 457|RS 660|RC 200|RC 390|S1000RR|S 1000 RR|DAYTONA 675|302R|300SR|450SR|GPR|MITO|F4 |F3 |RR 1000|FIREBLADE|VFR|ZZR)\b/.test(txt)
    ) {
      platKey = cc >= 500 ? "DEPORTIVA_600_1100" : "DEPORTIVA_250_400";
    }
    // 13. CUB 100-125
    else if (
      cc >= 95 && cc <= 130 &&
      (/\b(SMASH|ENERGY|TRIP|BLITZ|BIT|NEVADA|CRONO|KN8|LD |BIX|CITI PLUS|VECTRA|DCN|ZB|FUTURA|MIRAGE|WAVE|BIZ|CRYPTON|DASH|POP|CUB|DUE|HOT|SOL|ECONO|SUPER CUB|C90|C100|C110|DL 110|FLASH|FU |APOLO|LINK|FLY|TUNNING|ECO|MAX 110|CE 110|QUATTRO|QUATRO|S2 110)\b/.test(txt) ||
        /\b110\b/.test(String(cc)))
    ) {
      if (marca === "HONDA" && /\bBIZ\b/.test(txt)) platKey = "CUB_125_BIZ";
      else if (marca === "HONDA" && /\bNAVI\b/.test(txt)) platKey = "MINI_110_NAVI";
      else if (marca === "HONDA") platKey = "CUB_110_WAVE_S";
      else if (marca === "YAMAHA") platKey = "CUB_110_CRYPTON";
      else if (/\b(ZB|FUTURA|MIRAGE)\b/.test(txt)) platKey = "CUB_110_ZB_MIRAGE";
      else platKey = "CUB_110_SMASH";
    }
    // 14. Naked / Street por cilindrada
    else if (
      /\b(ROUSER|PULSAR|DUKE|MT-|MT |FZ|FAZER|CB |CB$|TWISTER|HORNET|TNT|BN |LEONCINO|MONSTER|STREETFIGHTER|Z125|Z250|Z300|Z400|Z650|Z750|Z800|Z900|Z1000|ER-6|ER6|SV 650|GSR|GSX-S|BANDIT|TRIPLE|TRIDENT|S1000R|F900R|NK|300NK|450NK|650NK|DOMINAR|GIXXER|APACHE|RTR|HUNK|IGNITOR)\b/.test(txt)
    ) {
      if (marca === "BAJAJ" && /\b(NS|AS|ROUSER)\b/.test(txt) && cc >= 150 && cc <= 205) platKey = "NAKED_ROUSER_NS";
      else if (cc >= 550) platKey = "NAKED_ALTA_600_1200";
      else if (cc >= 220) platKey = "NAKED_MEDIA_250_500";
      else if (cc <= 140) platKey = "CALLE_125_YBR_CB";
      else platKey = "CALLE_200_250";
    }
    // 15. Fallback limpio por cilindrada
    else {
      if (cc <= 90) platKey = "CICLOMOTOR_50_70";
      else if (cc <= 115) platKey = "CUB_110_SMASH";
      else if (cc <= 135) platKey = "CALLE_125_YBR_CB";
      else if (cc <= 165) platKey = (marca === "HONDA" ? "CALLE_150_HONDA_CG" : "CALLE_150_CG_VARILLERO");
      else if (cc <= 260) platKey = "CALLE_200_250";
      else if (cc <= 550) platKey = "NAKED_MEDIA_250_500";
      else platKey = "NAKED_ALTA_600_1200";
    }

    // Personalizaciones dinámicas sobre la plataforma elegida
    const overrides = { motor: {}, rodado: {}, opticas: {} };
    if (cc > 0) {
      overrides.motor.cilindrada_real = `${cc} cc (${motor})`;
    }
    if (m.cubiertas_erp) {
      overrides.rodado.cubierta_del = `${m.cubiertas_erp} (medida confirmada ERP) — verificar posición del./tras.`;
    }
    // Regla crítica Intercap: versiones estéticas TUNNING / WHITESHARK / XENON / R / Z no heredan ópticas estándar
    if (/\b(TUNNING|TUNING|WHITESHARK|XENON)\b/.test(txt)) {
      overrides.opticas.faro_del = "Óptica delantera exclusiva de versión estética (NO comparte con versión estándar).";
      overrides.opticas.faro_tras = "Faro trasero exclusivo de versión estética (EXCLUIR de faros estándar).";
      overrides.opticas.exclusiones = "Comparte mecánica, cilindro y rodado con la plataforma base, pero NO ópticas ni plásticos.";
    }

    return {
      plataforma: platKey,
      overrides
    };
  };
})();
