// Base técnica enriquecida de motos y repuestos — Mercado Argentino (Intercap)
// Basada en base_conocimiento/ (00..07), MODELOS Y AÑOS DE MOTOS.xlsx y criterios reales de taller/ERP AR.

window.PLATAFORMAS_BASE = {
  CUB_110_SMASH: {
    nombre: "CUB 110 cc — Plataforma Smash / Energy / Trip / Blitz",
    segmento: "CUB 110",
    rodado: {
      cubierta_del: "2.50-17 (alt. 70/90-17) TT",
      cubierta_tras: "80/100-14 (alt. 2.75-14) TT",
      llanta_del: "17 x 1.40 — Rayos 36h (Base) / Aleación (Full)",
      llanta_tras: "14 x 1.60 — Rayos 36h (Base) / Aleación (Full)",
      montaje: "Uso con cámara (TT) — algunas Full aleación admiten TL"
    },
    motor: {
      arquitectura: "Monocilíndrico horizontal 4T SOHC 2 válvulas (tipo Honda C90/C110)",
      cilindrada_real: "107 cc",
      cilindro_diametro: "52,4 mm (estándar)",
      perno_piston: "13 mm",
      altura_cilindro: "69 mm (verificar largo de camisa y espárragos)",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador PZ19"
    },
    frenos: {
      delantero: "Tambor 110x25 mm (Base) / Disco 220 mm cáliper 1-2 pistones (Full)",
      trasero: "Tambor zapata 110x25 mm"
    },
    transmision: {
      paso: "428 / 428H",
      relacion: "Piñón 14T / Corona 35T o 36T — Cadena 104L / 106L",
      anclaje_corona: "4 bulones, centro maza 58 mm (verificar rayos vs aleación)",
      eje_pinon: "17 mm estría fina con chapa traba 2 tornillos",
      embrague: "Semiautomático centrífugo + paquete 4 discos en baño de aceite"
    },
    electricos: {
      encendido: "CDI 5 pines (verificar CA vs CC según año y modelo — ref. Pietcard)",
      estator: "2 o 6 bobinas (según versión con/sin encendido en estator)",
      bateria: "12V 5Ah (YB5L-B / 12N5-3B)",
      bujia: "C7HSA / CR7HSA (rosca 10 mm)"
    },
    opticas: {
      faro_del: "Óptica delantera tipo Smash 110 clásica (halógena BA20D / H4 según año — SKUs ERP 006080001 Ámbar / 006080002 Cristal / 006080007 LED)",
      faro_tras: "Faro trasero tipo Smash 110 clásica (SKUs ERP 005080001 Giros Ámbar / 005080002 Giros Cristal)",
      exclusiones: "NO mezclar versiones TUNNING, 125 cc ni Gilera Smash Full 2025+ LED CBS."
    },
    filtros_cables: {
      filtro_aire: "Elemento de espuma / papel caja filtrera bajo manubrio/chasis (varía por marca)",
      filtro_aceite: "Malla metálica + centrífugo",
      cables: "Acelerador corto CUB, velocímetro rosca/clip (varía según disco/tambor)"
    }
  },

  CUB_110_ZB_MIRAGE: {
    nombre: "CUB 110 cc — Frente ZB / Futura / Mirage (Trasero tipo Smash)",
    segmento: "CUB 110",
    rodado: {
      cubierta_del: "2.50-17 (alt. 70/90-17) TT",
      cubierta_tras: "80/100-14 TT",
      llanta_del: "17 x 1.40 — Rayos / Aleación",
      llanta_tras: "14 x 1.60 — Rayos / Aleación",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico horizontal 4T SOHC 2 válvulas (tipo C110)",
      cilindrada_real: "107 cc",
      cilindro_diametro: "52,4 mm",
      perno_piston: "13 mm",
      altura_cilindro: "69 mm",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador PZ19"
    },
    frenos: {
      delantero: "Tambor 110x25 mm (Base) / Disco 220 mm (Full / RT / D)",
      trasero: "Tambor zapata 110x25 mm"
    },
    transmision: {
      paso: "428 / 428H",
      relacion: "Piñón 14T / Corona 35T-36T — Cadena 104L/106L",
      anclaje_corona: "4 bulones, centro 58 mm",
      eje_pinon: "17 mm con chapa traba 2 tornillos",
      embrague: "Semiautomático centrífugo + 4 discos"
    },
    electricos: {
      encendido: "CDI 5 pines CA/CC (validar ficha Pietcard)",
      estator: "6 bobinas (ZB G4 / Mirage) o 2 bobinas (versiones antiguas)",
      bateria: "12V 5Ah (YB5L-B)",
      bujia: "C7HSA"
    },
    opticas: {
      faro_del: "Óptica delantera propia Familia ZB 110 G4 / Gilera Futura / Corven Mirage (SKU ERP 006080009). NO compatible con frente Smash.",
      faro_tras: "Faro trasero compatible plataforma Smash 110 clásica (SKU ERP 005080001 / 005080002).",
      exclusiones: "NO mezclar frente con Smash/Energy/Trip. Excluir ZB 125 (006080018), ZB Whiteshark y Tuning."
    },
    filtros_cables: {
      filtro_aire: "Caja filtrera línea ZB/Mirage/Futura",
      filtro_aceite: "Malla metálica interna",
      cables: "Acelerador CUB 110 y velocímetro según freno"
    }
  },

  CUB_110_WAVE_S: {
    nombre: "CUB 110 cc — Honda Wave 110S (Matriz propia Honda)",
    segmento: "CUB 110",
    rodado: {
      cubierta_del: "70/90-17 (alt. 2.50-17) TT",
      cubierta_tras: "80/90-17 (alt. 2.75-17) TT",
      llanta_del: "17 x 1.40 — Rayos (Base) / Aleación (CD)",
      llanta_tras: "17 x 1.60 — Rayos (Base) / Aleación (CD)",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico horizontal 4T OHC cadenero Honda (NO compatible con chino 52,4)",
      cilindrada_real: "109,1 cc",
      cilindro_diametro: "50,0 mm (carrera larga 55,6 mm)",
      perno_piston: "13 mm",
      altura_cilindro: "Propia Honda Wave 110S / NF110",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador Keihin PB18"
    },
    frenos: {
      delantero: "Tambor 110x25 mm (Base) / Disco 220 mm cáliper Nissin (CD)",
      trasero: "Tambor zapata 110x25 mm"
    },
    transmision: {
      paso: "420 (OEM) / 428H (reemplazo comercial reforzado)",
      relacion: "Piñón 14T / Corona 37T — Cadena 104L",
      anclaje_corona: "4 bulones centro Honda Wave 110S (NO intercambiable con Smash 58 mm)",
      eje_pinon: "17 mm Honda",
      embrague: "Semiautomático centrífugo + discos Honda 110"
    },
    electricos: {
      encendido: "CDI CC (alimentado por batería, ficha propia Honda Wave 110S — Pietcard)",
      estator: "Monofásico onda completa Honda",
      bateria: "12V 4Ah / 5Ah (YTZ4V / YTX4L-BS)",
      bujia: "CPR6EA-9 / CPR7EA-9"
    },
    opticas: {
      faro_del: "Óptica delantera angulosa propia Honda Wave 110S (SKU ERP 006080016, 2017–2026)",
      faro_tras: "Faro trasero colín compacto Honda Wave 110S (SKU ERP 005080014, 2017–2026)",
      exclusiones: "NO compatible con Wave NF 100 (00536), Wave New 110 2013–2016 (00535) ni Wave DX (02350)."
    },
    filtros_cables: {
      filtro_aire: "Cartucho de papel seco específico Wave 110S",
      filtro_aceite: "Malla metálica interna",
      cables: "Acelerador y velocímetro específicos Wave 110S"
    }
  },

  CUB_125_BIZ: {
    nombre: "CUB 125 cc — Honda Biz 125",
    segmento: "CUB 125",
    rodado: {
      cubierta_del: "60/100-17 (alt. 2.50-17) TT",
      cubierta_tras: "80/100-14 TT",
      llanta_del: "17 x 1.40 — Rayos / Aleación",
      llanta_tras: "14 x 1.60 — Rayos / Aleación",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico horizontal 4T OHC cadenero Honda 125",
      cilindrada_real: "124,9 cc",
      cilindro_diametro: "52,4 mm (carrera larga 57,9 mm — NO mezclar con chino 110)",
      perno_piston: "13 mm",
      altura_cilindro: "Larga específica Biz 125",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador (2006–2018) / Inyección PGM-FI (New Biz 2019+)"
    },
    frenos: {
      delantero: "Tambor 110x25 mm (clásica) / Disco 220 mm CBS (New Biz 2019+)",
      trasero: "Tambor zapata 110x25 mm"
    },
    transmision: {
      paso: "428 / 428H",
      relacion: "Piñón 14T / Corona 34T — Cadena 106L",
      anclaje_corona: "4 bulones Honda Biz 125",
      eje_pinon: "17 mm Honda",
      embrague: "Semiautomático centrífugo + discos Biz 125"
    },
    electricos: {
      encendido: "CDI (2006–2018) / ECU PGM-FI (New Biz 2019+)",
      estator: "Honda Biz 125 (varía KS sin arranque vs ES con arranque)",
      bateria: "12V 5Ah (YTX5L-BS / YTZ6V)",
      bujia: "CPR6EA-9"
    },
    opticas: {
      faro_del: "Óptica delantera Biz 125 clásica (2006–2018) vs New Biz 125 (2019+)",
      faro_tras: "Faro trasero Biz 125 clásica (SKU ERP 005080005, 2006–2018). New Biz 2019+ lleva faro trasero distinto.",
      exclusiones: "NO mezclar Biz 100 (00259) ni New Biz 125 2019+ (02240) con Biz 125 clásica."
    },
    filtros_cables: {
      filtro_aire: "Elemento de papel Biz 125",
      filtro_aceite: "Malla interna + centrífugo",
      cables: "Acelerador / freno delantero (tambor) / velocímetro"
    }
  },

  CUB_110_CRYPTON: {
    nombre: "CUB 110 cc — Yamaha New Crypton 110",
    segmento: "CUB 110",
    rodado: {
      cubierta_del: "70/90-17 (alt. 2.50-17) TT",
      cubierta_tras: "80/90-17 (alt. 2.75-17) TT",
      llanta_del: "17 x 1.40 — Rayos / Aleación",
      llanta_tras: "17 x 1.60 — Rayos / Aleación",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico horizontal 4T SOHC 2 válvulas Yamaha",
      cilindrada_real: "113,7 cc",
      cilindro_diametro: "50,0 mm (carrera 57,9 mm)",
      perno_piston: "13 mm",
      altura_cilindro: "Específica Yamaha T110 New Crypton",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador Mikuni VM16"
    },
    frenos: {
      delantero: "Tambor (Base) / Disco 220 mm (Full)",
      trasero: "Tambor zapata Yamaha 110"
    },
    transmision: {
      paso: "428 / 428H",
      relacion: "Piñón 15T / Corona 41T — Cadena 108L",
      anclaje_corona: "4 bulones centro Yamaha Crypton (NO compatible con Wave ni Smash)",
      eje_pinon: "Eje Yamaha T110",
      embrague: "Semiautomático centrífugo + discos Yamaha"
    },
    electricos: {
      encendido: "TCI / CDI CC Yamaha New Crypton",
      estator: "Yamaha 110",
      bateria: "12V 5Ah (YB5L-B / YTZ5S)",
      bujia: "CR6HSA"
    },
    opticas: {
      faro_del: "Óptica delantera Yamaha New Crypton 110 (SKU ERP 006080010, 2012–2022)",
      faro_tras: "Faro trasero Yamaha New Crypton 110 (SKU ERP 005080008, 2012–2022)",
      exclusiones: "NO mezclar con Crypton T 100 (01432, 2000–2012)."
    },
    filtros_cables: {
      filtro_aire: "Cartucho específico New Crypton",
      filtro_aceite: "Cartucho de papel pequeño tipo Yamaha",
      cables: "Acelerador / velocímetro Yamaha"
    }
  },

  MINI_110_NAVI: {
    nombre: "Mini Urbana 110 cc — Honda Navi 110 (CVT)",
    segmento: "Mini Urbana / Scooter",
    rodado: {
      cubierta_del: "90/90-12 TL",
      cubierta_tras: "90/100-10 TL",
      llanta_del: "12 pulgadas acero estampado",
      llanta_tras: "10 pulgadas acero estampado",
      montaje: "Uso sin cámara (TL)"
    },
    motor: {
      arquitectura: "Monocilíndrico 4T SOHC 2 válvulas transmisión automática CVT (base Activa 110)",
      cilindrada_real: "109,2 cc",
      cilindro_diametro: "50,0 mm (carrera 55,6 mm)",
      perno_piston: "13 mm",
      altura_cilindro: "Específica Honda Navi / Activa 110",
      refrigeracion: "Aire forzado por turbina",
      alimentacion: "Carburador"
    },
    frenos: {
      delantero: "Tambor 130 mm con sistema combinado CBS",
      trasero: "Tambor 130 mm CBS"
    },
    transmision: {
      paso: "Correa CVT (NO usa cadena/corona/piñón)",
      relacion: "Variador automático + rodillos + correa dentada",
      anclaje_corona: "No aplica (CVT)",
      eje_pinon: "No aplica (CVT)",
      embrague: "Automático centrífugo seco de scooter"
    },
    electricos: {
      encendido: "CDI Honda Navi 110",
      estator: "Monofásico",
      bateria: "12V 3Ah/4Ah (YTZ4V)",
      bujia: "CPR7EA-9"
    },
    opticas: {
      faro_del: "Óptica delantera propia Honda Navi 110 (SKU ERP 006080014, 2024–2026)",
      faro_tras: "Faro trasero propio Honda Navi 110 (SKU ERP 005080012, 2024–2026)",
      exclusiones: "Matriz 100% propia. Lanzada febrero 2024 en Argentina (planta Campana)."
    },
    filtros_cables: {
      filtro_aire: "Cartucho de papel viscoso Honda Navi",
      filtro_aceite: "Malla metálica",
      cables: "Acelerador y freno CBS delantero/trasero"
    }
  },

  CALLE_150_CG_VARILLERO: {
    nombre: "Calle 150 cc — Plataforma CG Varillero (RX / S2 / Hunter / VC / RD / Brezza)",
    segmento: "Calle 150",
    rodado: {
      cubierta_del: "2.75-18 (alt. 80/100-18) TT/TL",
      cubierta_tras: "90/90-18 (alt. 3.00-18) TT/TL",
      llanta_del: "18 x 1.60 / 1.85 — Rayos (Base) / Aleación (Full)",
      llanta_tras: "18 x 1.85 / 2.15 — Rayos (Base) / Aleación (Full)",
      montaje: "TT en rayos / TL en aleación"
    },
    motor: {
      arquitectura: "Monocilíndrico vertical 4T OHV Varillero (tipo CG 150 chino — NO cadenero)",
      cilindrada_real: "149 cc",
      cilindro_diametro: "62,0 mm (algunos 61 mm — verificar)",
      perno_piston: "15 mm (OJO: Honda Titan es perno 14 mm, NO mezclar)",
      altura_cilindro: "Con conducto para varillas levantaválvulas",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador PZ27 (27 mm)"
    },
    frenos: {
      delantero: "Tambor 130x25 mm (Base) / Disco 240 mm (Full)",
      trasero: "Tambor zapata 130x25 mm"
    },
    transmision: {
      paso: "428H (reforzada)",
      relacion: "Piñón 15T / Corona 38T o 43T — Cadena 118L / 120L",
      anclaje_corona: "4 bulones con tacos de goma (manchón), centro 58 mm",
      eje_pinon: "20 mm (o 17 mm según caja) — verificar antes de pedir",
      embrague: "Manual en baño de aceite (5 o 6 discos, 4/5 resortes)"
    },
    electricos: {
      encendido: "CDI 6 pines CA (clásico CG varillero) o CC en versiones nuevas (ref. Pietcard)",
      estator: "8 bobinas (o 12 bobinas en versiones recientes)",
      bateria: "12V 7Ah (YB7A-A / 12N7-3B)",
      bujia: "D8EA / DR8EA (rosca 12 mm)"
    },
    opticas: {
      faro_del: "Faro delantero redondo clásico tipo CG 150 (SKU ERP 006080005, lámpara H4/BA20D)",
      faro_tras: "Faro trasero tipo Zanella RX 150 / Hunter / VC / RD (SKU ERP 005080006). OJO: Motomel CG S2 lleva faro trasero propio línea CG.",
      exclusiones: "NO mezclar versiones R / RX1 / Z7 con máscara deportiva ni Honda New Titan."
    },
    filtros_cables: {
      filtro_aire: "Elemento de espuma/papel bajo cacha lateral",
      filtro_aceite: "Malla metálica + filtro centrífugo",
      cables: "Embrague, acelerador PZ27, velocímetro"
    }
  },

  CALLE_150_HONDA_CG: {
    nombre: "Calle 150 cc — Honda CG 150 Titan / New Titan / GLH 150 (Cadenero OHC)",
    segmento: "Calle 150",
    rodado: {
      cubierta_del: "80/100-18 TL",
      cubierta_tras: "90/90-18 TL",
      llanta_del: "18 x 1.60 / 1.85 — Rayos (Titan ESD) / Aleación (New Titan / GLH)",
      llanta_tras: "18 x 1.85 / 2.15 — Rayos / Aleación",
      montaje: "Uso sin cámara (TL) en aleación / TT en rayos"
    },
    motor: {
      arquitectura: "Monocilíndrico vertical 4T OHC Cadenero Honda (NO compatible con CG varillero chino)",
      cilindrada_real: "149,2 cc",
      cilindro_diametro: "57,3 mm (carrera 57,8 mm)",
      perno_piston: "14 mm",
      altura_cilindro: "Específica Honda OHC 150",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador (Titan/New Titan) / Inyección PGM-FI (GLH 150)"
    },
    frenos: {
      delantero: "Disco 240 mm cáliper Nissin (GLH 2025+ suma CBS)",
      trasero: "Tambor zapata 130x25 mm"
    },
    transmision: {
      paso: "428H",
      relacion: "Piñón 16T / Corona 43T (Titan) o 44T (GLH) — Cadena 118L",
      anclaje_corona: "4 bulones centro Honda Titan/GLH",
      eje_pinon: "20 mm estría Honda",
      embrague: "Manual 5 discos Honda 150"
    },
    electricos: {
      encendido: "CDI (CG Titan / New Titan) / ECU PGM-FI (GLH 150 — NO lleva CDI)",
      estator: "Honda 150 (varía carburada vs FI trifásico)",
      bateria: "12V 5Ah/6Ah (YTZ6V / YTX5L-BS)",
      bujia: "CPR8EA-9"
    },
    opticas: {
      faro_del: "Titan 2004–2014: redondo (006080005). New Titan 2015–2020: máscara angulosa (006080011). GLH 2021–2024: propio (006080017); 2025+ restyling CBS.",
      faro_tras: "New Titan (005080009). GLH 2021–2024 (005080015); GLH 2025+ CBS cambió faro trasero.",
      exclusiones: "Cada generación (Titan / New Titan / GLH 21-24 / GLH 25+) tiene sus propias ópticas."
    },
    filtros_cables: {
      filtro_aire: "Cartucho papel viscoso Honda (cambia entre Titan, New Titan y GLH)",
      filtro_aceite: "Malla + centrífugo",
      cables: "Embrague, acelerador doble (en FI), velocímetro (sensor electrónico en New Titan/GLH)"
    }
  },

  CALLE_125_YBR_CB: {
    nombre: "Calle 125 cc — Yamaha YBR 125 / Honda CB 125F Twister",
    segmento: "Calle 125",
    rodado: {
      cubierta_del: "2.75-18 (YBR) / 80/100-18 (CB 125F)",
      cubierta_tras: "90/90-18 TL/TT",
      llanta_del: "18 x 1.60 — Rayos (Base) / Aleación (ED / Full / CB125F)",
      llanta_tras: "18 x 1.85 / 2.15 — Rayos / Aleación",
      montaje: "TT en rayos / TL en aleación"
    },
    motor: {
      arquitectura: "Monocilíndrico vertical 4T OHC Cadenero 125 cc (específico por marca)",
      cilindrada_real: "124 cc",
      cilindro_diametro: "54,0 mm (YBR) / 52,4 mm (CB 125F)",
      perno_piston: "15 mm (YBR) / 13 mm (CB 125F)",
      altura_cilindro: "Específica por marca (NO intercambiables entre Honda y Yamaha)",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador"
    },
    frenos: {
      delantero: "Tambor (YBR E) / Disco 240-245 mm (YBR ED / Z / CB 125F)",
      trasero: "Tambor zapata 130 mm"
    },
    transmision: {
      paso: "428H",
      relacion: "YBR: 14/43 x 118L | CB 125F: 14/44 x 118L",
      anclaje_corona: "4 bulones (centro específico por marca)",
      eje_pinon: "Específico Yamaha / Honda",
      embrague: "Manual multidisco en baño de aceite"
    },
    electricos: {
      encendido: "CDI CC (ref. Pietcard específico por modelo y año)",
      estator: "8-12 bobinas según marca",
      bateria: "12V 5Ah / 7Ah",
      bujia: "CR6HSA / CR7HSA (YBR) | CPR7EA-9 (CB 125F)"
    },
    opticas: {
      faro_del: "YBR 125 clásica (hasta 2017/18): faro redondo. YBR 125 Z (2017+): máscara angulosa. CB 125F Twister (2018–2026): máscara angulosa propia.",
      faro_tras: "Propio de cada modelo/generación.",
      exclusiones: "NO mezclar YBR clásica con YBR Z, ni CB 125F Twister con CB1 125."
    },
    filtros_cables: {
      filtro_aire: "Cartucho específico por modelo",
      filtro_aceite: "Malla interna",
      cables: "Embrague, acelerador y velocímetro específicos"
    }
  },

  NAKED_ROUSER_NS: {
    nombre: "Naked 160/200 cc — Bajaj Rouser NS 200 / NS 200 FI / NS 160",
    segmento: "Naked 160-200",
    rodado: {
      cubierta_del: "100/80-17 TL (NS 200) / 90/90-17 TL (NS 160)",
      cubierta_tras: "130/70-17 TL (NS 200) / 120/80-17 TL (NS 160)",
      llanta_del: "17 x 2.50 Aleación",
      llanta_tras: "17 x 3.50 (NS 200) / 17 x 3.00 (NS 160) Aleación",
      montaje: "Uso sin cámara (TL)"
    },
    motor: {
      arquitectura: "Monocilíndrico 4T SOHC 4 válvulas Triple Bujía DTS-i (NS 200) / Doble Bujía (NS 160)",
      cilindrada_real: "199,5 cc (NS 200) / 160,3 cc (NS 160)",
      cilindro_diametro: "72,0 mm (NS 200) / 58,0 mm (NS 160)",
      perno_piston: "17 mm (NS 200) / 14 mm (NS 160)",
      altura_cilindro: "Específica Bajaj (NS 200 refrigeración líquida ≠ NS 160 aire/aceite)",
      refrigeracion: "Líquida con radiador (NS 200) / Aire + radiador de aceite (NS 160)",
      alimentacion: "Carburador UCAL BS29 (NS 200 / 160) / Inyección FI (NS 200 FI / UG)"
    },
    frenos: {
      delantero: "Disco 280-300 mm ByBre (ABS en FI / UG)",
      trasero: "Disco 230 mm ByBre (NS 200) / Tambor o Disco 230 mm (NS 160)"
    },
    transmision: {
      paso: "520H con O-ring (NS 200) / 428H (NS 160) — NUNCA mezclar",
      relacion: "NS 200: 14/39 x 110L (520) | NS 160: 15/42 x 130L (428)",
      anclaje_corona: "6 bulones (NS 200) / 4-6 bulones (NS 160)",
      eje_pinon: "Específico Bajaj 200 / 160",
      embrague: "Manual multidisco 6 discos (NS 200)"
    },
    electricos: {
      encendido: "CDI digital DC (carburada) / ECU Bosch (FI / UG)",
      estator: "Trifásico 18 bobinas",
      bateria: "12V 8Ah / 9Ah (YTX9-BS)",
      bujia: "3 bujías (central + 2 laterales) en NS 200"
    },
    opticas: {
      faro_del: "Halógeno H4 compartido entre NS 200 / NS 200 FI / NS 160 hasta 2023. Restyling UG 2024+ cambió a óptica Full LED.",
      faro_tras: "Faro trasero LED doble franja compartido entre NS 200 / NS 200 FI / NS 160 (2014–2026).",
      exclusiones: "NO compatible delantero con Rouser AS 200, RS 200 ni NS 125."
    },
    filtros_cables: {
      filtro_aire: "Cartucho papel rectangular Bajaj NS",
      filtro_aceite: "Cartucho de papel Bajaj JG571014",
      cables: "Embrague y acelerador específicos NS"
    }
  },

  ONOFF_150_CHINA: {
    nombre: "On-Off / Enduro 150 cc — Skua / Triax / Sahel / ZR / Miracle / Tundra",
    segmento: "On-Off 150",
    rodado: {
      cubierta_del: "90/90-21 TT (Skua / Triax) o 90/90-19 TT (Sahel / ZR / Miracle / Tundra)",
      cubierta_tras: "110/90-17 TT o 4.10-18 TT (verificar versión)",
      llanta_del: "21 x 1.60 o 19 x 1.85 — Rayos 36h",
      llanta_tras: "17 x 2.15 o 18 x 2.15 — Rayos 36h",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico vertical 4T OHV Varillero 150 cc (cadenero en versiones V6/Silver/Pro nuevas)",
      cilindrada_real: "149 cc",
      cilindro_diametro: "62,0 mm",
      perno_piston: "15 mm",
      altura_cilindro: "Tipo CG 150 varillero (validar si es versión cadenera)",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador PZ27"
    },
    frenos: {
      delantero: "Disco 240 mm",
      trasero: "Tambor 130 mm (clásica) / Disco 220 mm (Silver / R3 / Full)"
    },
    transmision: {
      paso: "428H",
      relacion: "Piñón 15T-17T / Corona 46T-50T — Cadena 126L-132L",
      anclaje_corona: "4 o 6 bulones según maza trasera (verificar centro)",
      eje_pinon: "20 mm estría CG",
      embrague: "Manual 5/6 discos"
    },
    electricos: {
      encendido: "CDI 6 pines CA/CC (validar ficha)",
      estator: "8 bobinas",
      bateria: "12V 7Ah (YB7A-A / YTX7L-BS)",
      bujia: "D8EA"
    },
    opticas: {
      faro_del: "Skua 150 clásica comparte faro cuadrado tipo Honda Tornado (006080013). Skua Silver, MY26 Full LED, ZR y Triax R3 tienen máscaras distintas.",
      faro_tras: "Faro trasero tipo Tornado/Skua/Triax (SKU ERP 005080011) hasta MY24 (Skua MY26 pasó a Full LED).",
      exclusiones: "Verificar siempre rodado delantero (21\" vs 19\") y corte LED MY26."
    },
    filtros_cables: {
      filtro_aire: "Espuma lavable bajo asiento",
      filtro_aceite: "Malla + centrífugo",
      cables: "Cables largos tipo Enduro (embrague/acelerador/velocímetro)"
    }
  },

  ONOFF_150_HONDA_XR: {
    nombre: "On-Off 150 cc — Honda XR 150L (Matriz propia Honda)",
    segmento: "On-Off 150",
    rodado: {
      cubierta_del: "90/90-19 52P TT",
      cubierta_tras: "110/90-17 60P TT",
      llanta_del: "19 x 1.85 — Rayos 36h",
      llanta_tras: "17 x 2.15 — Rayos 36h",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico vertical 4T OHC Cadenero Honda 150",
      cilindrada_real: "149,2 cc",
      cilindro_diametro: "57,3 mm (carrera 57,8 mm)",
      perno_piston: "14 mm",
      altura_cilindro: "Honda OHC 150 (sin cambios en 2025)",
      refrigeracion: "Aire natural",
      alimentacion: "Carburador (mantiene carburador en versión 2025 ABS)"
    },
    frenos: {
      delantero: "Disco 240 mm (2015–2024) / Disco 240 mm con ABS y cáliper Nissin (2025+)",
      trasero: "Tambor zapata 130 mm"
    },
    transmision: {
      paso: "428H",
      relacion: "Piñón 17T / Corona 49T — Cadena 128L / 130L",
      anclaje_corona: "4 bulones centro Honda XR 150L / Bros",
      eje_pinon: "20 mm estría Honda",
      embrague: "Manual 5 discos Honda"
    },
    electricos: {
      encendido: "CDI CC Honda XR 150L",
      estator: "Honda XR 150L",
      bateria: "12V 5Ah (YTX5L-BS / YTZ6V)",
      bujia: "CPR8EA-9"
    },
    opticas: {
      faro_del: "Halógeno 2015–2024 (SKU ERP 006080012). CORTE 2025: XR 150L 2025 ABS sumó óptica delantera LED.",
      faro_tras: "Faro trasero propio XR 150L (SKU ERP 005080010, 2015–2026 sin cambios).",
      exclusiones: "NO incluir XR 150 Rally (inexistente oficial en AR)."
    },
    filtros_cables: {
      filtro_aire: "Cartucho de papel viscoso XR 150L",
      filtro_aceite: "Malla + centrífugo",
      cables: "Acelerador / embrague / velocímetro (2025+ tablero digital)"
    }
  },

  ONOFF_250_TORNADO: {
    nombre: "On-Off 250/300 cc — Honda XR 250 Tornado / XR 300L Tornado",
    segmento: "On-Off 250-300",
    rodado: {
      cubierta_del: "90/90-21 54S TT",
      cubierta_tras: "120/80-18 62S TT (reemplazo comercial muy usado: 130/80-18)",
      llanta_del: "21 x 1.60 — Aluminio rayos 36h",
      llanta_tras: "18 x 2.15 — Aluminio rayos 36h",
      montaje: "Uso con cámara (TT)"
    },
    motor: {
      arquitectura: "Monocilíndrico 4T DOHC 4 válvulas (XR 250) / SOHC 4 válvulas FI (XR 300L 2024+)",
      cilindrada_real: "249 cc (XR 250) / 293,5 cc (XR 300L)",
      cilindro_diametro: "73,0 mm (XR 250) / 77,0 mm (XR 300L)",
      perno_piston: "17 mm",
      altura_cilindro: "Específica XR 250 ≠ XR 300L",
      refrigeracion: "Aire + radiador de aceite",
      alimentacion: "Carburador Keihin VE (XR 250) / Inyección PGM-FI (XR 300L)"
    },
    frenos: {
      delantero: "Disco 240 mm Nissin (XR 250) / Disco 256 mm ABS (XR 300L)",
      trasero: "Tambor 130 mm (XR 250) / Disco 220 mm ABS (XR 300L)"
    },
    transmision: {
      paso: "520H / 520 O-ring",
      relacion: "XR 250: Piñón 13T / Corona 38T — Cadena 104L",
      anclaje_corona: "6 bulones Honda XR 250 Tornado",
      eje_pinon: "Eje grueso Honda 250",
      embrague: "Manual 6 discos (XR 250) / Asistido y antirrebote (XR 300L)"
    },
    electricos: {
      encendido: "CDI Honda XR 250 / ECU PGM-FI (XR 300L)",
      estator: "Trifásico Honda",
      bateria: "12V 6Ah / 7Ah (YTX7L-BS / YTZ7S)",
      bujia: "NGK CR8E (Iridium: CR8EIX) en XR 250 / SIMR8A9 en XR 300L"
    },
    opticas: {
      faro_del: "XR 250 Tornado: faro cuadrado clásico 2001–2022 (SKU ERP 006080013). CORTE 2023: óptica grande nueva (2023–2024). XR 300L (2024+): Full LED.",
      faro_tras: "XR 250 Tornado: 2001–2024 (SKU ERP 005080011). XR 300L 2024+: LED distinto.",
      exclusiones: "NO poner 2023–2024 al faro cuadrado 006080013. NO mezclar XR 250 con XR 300L."
    },
    filtros_cables: {
      filtro_aire: "Elemento de espuma/papel XR 250",
      filtro_aceite: "Cartucho de papel HF112 / Honda 15410-KF0",
      cables: "Acelerador doble (ida y vuelta), embrague, velocímetro digital"
    }
  },

  TRAIL_ADVENTURE_17: {
    nombre: "Trail / Adventure Media Cilindrada — Trasera 140/80R17",
    segmento: "Trail / Adventure",
    rodado: {
      cubierta_del: "90/90-21 (o 100/90-19 según modelo)",
      cubierta_tras: "140/80R17 (radial) o 130/80-17 / 140/80-17",
      llanta_del: "21\" o 19\" rayos / aleación",
      llanta_tras: "17 x 3.50 / 4.00",
      montaje: "TT o TL según versión"
    },
    motor: {
      arquitectura: "Monocilíndrico o Bicilíndrico 4T 400–750 cc refrigerado por líquido",
      cilindrada_real: "390 – 750 cc",
      cilindro_diametro: "Según modelo específico",
      perno_piston: "Según modelo",
      altura_cilindro: "Específica OEM",
      refrigeracion: "Líquida",
      alimentacion: "Inyección electrónica (modelos modernos) / Carburador (clásicas)"
    },
    frenos: {
      delantero: "Disco simple o doble 300–320 mm (ABS en modelos 2016+)",
      trasero: "Disco 240–270 mm"
    },
    transmision: {
      paso: "520 / 525 O-ring / X-ring",
      relacion: "Específica por modelo",
      anclaje_corona: "5 o 6 bulones según modelo",
      eje_pinon: "Específico OEM",
      embrague: "Manual multidisco (antirrebote en modelos recientes)"
    },
    electricos: {
      encendido: "ECU electrónica (modernas) / TCI-CDI (clásicas)",
      estator: "Trifásico alta potencia",
      bateria: "12V 9Ah – 14Ah",
      bujia: "Iridium / específica OEM"
    },
    opticas: {
      faro_del: "Propio de cada modelo (Full LED en Himalayan 452 / KTM 390 Adv)",
      faro_tras: "Propio de cada modelo",
      exclusiones: "Ópticas no intercambiables entre marcas."
    },
    filtros_cables: {
      filtro_aire: "Cartucho específico OEM",
      filtro_aceite: "Cartucho de papel o metálico roscado",
      cables: "Específicos por modelo (acelerador electrónico Ride-by-Wire en 2024+)"
    }
  },

  MAXISCOOTER_14: {
    nombre: "Maxiscooter 250–400 cc — Rodado Trasero 14\"",
    segmento: "Scooter / Maxiscooter",
    rodado: {
      cubierta_del: "120/70-15 TL (o 120/70-14 / 110/70-16 según modelo)",
      cubierta_tras: "140/70-14 TL o 150/70-14 TL",
      llanta_del: "14\" / 15\" / 16\" Aleación",
      llanta_tras: "14\" Aleación",
      montaje: "Uso sin cámara (TL)"
    },
    motor: {
      arquitectura: "Monocilíndrico 4T SOHC 4 válvulas automático CVT",
      cilindrada_real: "250 – 400 cc",
      cilindro_diametro: "Según modelo",
      perno_piston: "Según modelo",
      altura_cilindro: "Específica OEM",
      refrigeracion: "Líquida",
      alimentacion: "Inyección electrónica EFI"
    },
    frenos: {
      delantero: "Disco 260–280 mm (simple o doble) con ABS",
      trasero: "Disco 240–245 mm con ABS"
    },
    transmision: {
      paso: "Correa CVT reforzada (NO usa cadena)",
      relacion: "Variador + rodillos + correa",
      anclaje_corona: "No aplica",
      eje_pinon: "No aplica",
      embrague: "Automático centrífugo seco"
    },
    electricos: {
      encendido: "ECU electrónica",
      estator: "Trifásico",
      bateria: "12V 9Ah – 12Ah AGM",
      bujia: "Específica OEM"
    },
    opticas: {
      faro_del: "Doble óptica LED/halógena propia por modelo",
      faro_tras: "LED propio por modelo",
      exclusiones: "NO confundir con Kymco X-Town 250 (trasera rodado 13\")."
    },
    filtros_cables: {
      filtro_aire: "Cartucho seco específico maxiscooter",
      filtro_aceite: "Cartucho o malla",
      cables: "Acelerador largo maxiscooter"
    }
  }
};

// Fichas auditadas por ID Moto exacto de MODELOS Y AÑOS DE MOTOS.xlsx
window.FICHAS_POR_ID = {
  // === FAMILIA CUB 110 SMASH / ENERGY / TRIP / BLITZ / NEVADA / CRONO / LD / BIX / CITI PLUS ===
  "00204": {
    plataforma: "CUB_110_SMASH",
    desde: 2003, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00177", "00221", "02279", "00067", "02285", "01063", "00110", "02306", "00074", "00450"],
    cortes_pieza: [
      { pieza: "Faro delantero y trasero clásico (006080001/2/7 y 005080001/2)", desde: 2003, hasta: 2024, certeza: "C2" },
      { pieza: "Faro delantero y trasero Full LED CBS (006080006 y 005080004)", desde: 2025, hasta: 2026, certeza: "C2" },
      { pieza: "Rodado, motor 110, transmisión y frenos base", desde: 2003, hasta: 2026, certeza: "C1" }
    ],
    notas: "Líder de ventas en Argentina. CORTE CRÍTICO EN 2025: nueva línea Full LED CBS cambió ópticas, plásticos y ficha eléctrica. Mantiene motor 110 y rodado."
  },
  "00205": {
    plataforma: "CUB_110_SMASH",
    desde: 2003, hasta: 2024, estado: "discontinuada", certeza: "C3",
    equivalentes: ["00204", "00177", "00221", "02279"],
    notas: "Versión Rayos / Disco delantero. Misma matriz óptica clásica 2003–2024."
  },
  "00206": {
    plataforma: "CUB_110_SMASH",
    desde: 2004, hasta: 2024, estado: "vigente", certeza: "C3",
    equivalentes: ["00204"],
    overrides: {
      opticas: {
        faro_del: "Óptica delantera exclusiva Smash Tuning (plásticos deportivos). NO comparte con Smash clásica.",
        faro_tras: "Faro trasero propio Tuning. EXCLUIR de faros Smash estándar (005080001).",
        exclusiones: "Solo comparte mecánica, rodado y transmisión con Smash 110, NO ópticas."
      }
    },
    notas: "Comparte motor, cilindro 52,4 mm, transmisión y cubiertas con Smash 110, pero plásticos y ópticas son distintos."
  },
  "00177": {
    plataforma: "CUB_110_SMASH",
    desde: 2009, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00204", "00221", "02279", "00067", "02285", "01063", "00450"],
    cortes_pieza: [
      { pieza: "Faro trasero y delantero clásico Energy RT (005080001 / 006080001)", desde: 2009, hasta: 2026, certeza: "C3" }
    ],
    notas: "Confirmada en ERP (005080001). Energy RT sigue vigente 0km; excluir Energy Tuning (00179) y Energy Max Full LED."
  },
  "00178": {
    plataforma: "CUB_110_SMASH",
    desde: 2016, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00177", "00204", "00221"],
    notas: "Corven Energy R2 110 (rayos/tambor). Misma plataforma CUB 110."
  },
  "00221": {
    plataforma: "CUB_110_SMASH",
    desde: 2007, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00204", "00177", "02279", "00067", "02285", "01063", "00450"],
    notas: "Guerrero Trip 110 (Econo / Full). Confirmada en ERP (005080001). No confundir con G DL ni G Flash."
  },
  "02279": {
    plataforma: "CUB_110_SMASH",
    desde: 2005, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00204", "00177", "00221", "00067", "02285", "01063", "00450"],
    notas: "Motomel Blitz 110 (Base / Full / V8). Confirmada en ERP (005080001). Excluir Blitz Plus Full LED en ópticas."
  },
  "02306": {
    plataforma: "CUB_110_SMASH",
    desde: 2008, hasta: 2014, estado: "discontinuada", certeza: "C4",
    equivalentes: ["02279", "01079", "00204", "00177"],
    notas: "Motomel Bit B 110. Confirmada ERP (005080001). Discontinuada ~2014 al unificarse en Blitz 110."
  },
  "00110": {
    plataforma: "CUB_110_SMASH",
    desde: 2008, hasta: 2018, estado: "discontinuada", certeza: "C3",
    equivalentes: ["00204", "00177", "00221", "02279"],
    notas: "Appia Citi Plus 110. Confirmada en ERP (005080001). Patentamientos DNRPA desde 2008."
  },
  "00067": {
    plataforma: "CUB_110_SMASH",
    desde: 2006, hasta: 2024, estado: "vigente", certeza: "C4",
    equivalentes: ["00204", "00177", "00221", "02279", "02285"],
    notas: "Brava Nevada 110. Muy masiva en circulación en AR. Equivalente plataforma Smash 110."
  },
  "02285": {
    plataforma: "CUB_110_SMASH",
    desde: 2011, hasta: 2026, estado: "vigente", certeza: "C4",
    equivalentes: ["00204", "00177", "00221", "02279", "00852"],
    notas: "Keller KN8 Crono Classic 110. Alta rotación 0km en Argentina. Plataforma CUB 110 clásica."
  },
  "00852": {
    plataforma: "CUB_110_SMASH",
    desde: 2008, hasta: 2024, estado: "vigente", certeza: "C4",
    equivalentes: ["02285", "00204", "00177"],
    notas: "Keller Crono Classic Eco 110 (versión base tambor/rayos)."
  },
  "01063": {
    plataforma: "CUB_110_SMASH",
    desde: 2006, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00204", "00177", "00221", "02279"],
    notas: "Mondial LD 110 H Max. Vigente 0km en catálogo Grupo Iraola AR."
  },
  "00074": {
    plataforma: "CUB_110_SMASH",
    desde: 2009, hasta: 2016, estado: "discontinuada", certeza: "C4",
    equivalentes: ["00204", "00177", "00067"],
    notas: "Cerro Bix 110. Marca discontinuada ~2016. Excluir Bix Tuning (00170) en ópticas."
  },

  // === FAMILIA CUB 110 FRENTE ZB / FUTURA / MIRAGE ===
  "00450": {
    plataforma: "CUB_110_ZB_MIRAGE",
    desde: 2005, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["01744", "00194", "00094", "00263", "00204"],
    cortes_pieza: [
      { pieza: "Faro delantero ZB 110 G4 (006080009)", desde: 2012, hasta: 2026, certeza: "C2" },
      { pieza: "Faro trasero tipo Smash (005080001)", desde: 2005, hasta: 2026, certeza: "C1" },
      { pieza: "Motor, transmisión y rodado CUB 110", desde: 2005, hasta: 2026, certeza: "C1" }
    ],
    notas: "Zanella ZB 110. Confirmada ERP en trasero (005080001). OJO: faro delantero es propio G4 (compartido con Mirage/Futura, NO Smash)."
  },
  "01744": {
    plataforma: "CUB_110_ZB_MIRAGE",
    desde: 2012, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00450", "00194", "00094", "00263"],
    notas: "Zanella ZB 110 D (versión Full disco). Comparte frente G4 (006080009)."
  },
  "00194": {
    plataforma: "CUB_110_ZB_MIRAGE",
    desde: 2007, hasta: 2020, estado: "discontinuada", certeza: "C3",
    equivalentes: ["00450", "01744", "00094", "00263"],
    notas: "Gilera Futura 110. Discontinuada como 0km en 2020. Comparte frente con ZB 110 G4 y Mirage 110."
  },
  "00094": {
    plataforma: "CUB_110_ZB_MIRAGE",
    desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00263", "00450", "01744", "00194"],
    notas: "Corven Mirage 110. Lanzada enero 2015 en AR. Comparte frente con ZB 110 G4 y Futura 110."
  },
  "00263": {
    plataforma: "CUB_110_ZB_MIRAGE",
    desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00094", "00450", "01744"],
    notas: "Corven Mirage R2 110. Misma óptica delantera que Mirage 110 (006080009)."
  },

  // === CUB HONDA Y YAMAHA ===
  "01885": {
    plataforma: "CUB_110_WAVE_S",
    desde: 2017, hasta: 2026, estado: "vigente", certeza: "C1",
    equivalentes: [],
    cortes_pieza: [
      { pieza: "Óptica delantera (006080016) y faro trasero (005080014)", desde: 2017, hasta: 2026, certeza: "C1" },
      { pieza: "Versión CD (Disco delantero Nissin + llantas aleación)", desde: 2018, hasta: 2026, certeza: "C2" }
    ],
    notas: "Moto #1 en patentamientos en Argentina. Lanzada en 2017. NO mezclar con Wave NF 100 (00536) ni New Wave 110 2013–2016 (00535)."
  },
  "00536": {
    plataforma: "CUB_110_WAVE_S",
    desde: 2005, hasta: 2012, estado: "discontinuada", certeza: "C2",
    equivalentes: [],
    overrides: {
      motor: {
        arquitectura: "Monocilíndrico horizontal 4T OHC Honda 97 cc",
        cilindrada_real: "97,1 cc",
        cilindro_diametro: "50,0 mm (carrera corta 49,5 mm)",
        perno_piston: "13 mm",
        altura_cilindro: "Honda C100 / Wave 100",
        refrigeracion: "Aire natural",
        alimentacion: "Carburador"
      },
      opticas: {
        faro_del: "Faro delantero propio Wave NF 100 (2005–2012). NO compatible con Wave 110S.",
        faro_tras: "Faro trasero propio Wave NF 100.",
        exclusiones: "NO mezclar ópticas ni cilindro con Wave 110S (01885)."
      }
    },
    notas: "Honda Wave NF 100 clásica. En circulación masiva. Confirmada en cubiertas 2.75-17 trasera."
  },
  "00319": { plataforma: "CUB_125_BIZ", desde: 2006, hasta: 2015, estado: "discontinuada", certeza: "C1", equivalentes: ["00320", "00321", "00420", "00421"], notas: "Honda Biz 125 ES (arranque eléctrico). Confirmada ERP en 005080005." },
  "00320": { plataforma: "CUB_125_BIZ", desde: 2016, hasta: 2017, estado: "discontinuada", certeza: "C1", equivalentes: ["00319", "00321", "00420", "00421"], notas: "Honda Biz 125 GP. Confirmada ERP en 005080005." },
  "00321": { plataforma: "CUB_125_BIZ", desde: 2016, hasta: 2018, estado: "discontinuada", certeza: "C1", equivalentes: ["00319", "00320", "00420", "00421"], notas: "Honda Biz 125 KSST. Confirmada ERP en 005080005." },
  "00420": { plataforma: "CUB_125_BIZ", desde: 2006, hasta: 2015, estado: "discontinuada", certeza: "C1", equivalentes: ["00319", "00320", "00321", "00421"], notas: "Honda Biz 125 clásica. Confirmada ERP en 005080005." },
  "00421": { plataforma: "CUB_125_BIZ", desde: 2006, hasta: 2013, estado: "discontinuada", certeza: "C1", equivalentes: ["00319", "00320", "00321", "00420"], notas: "Honda Biz 125 KS (patada). Confirmada ERP en 005080005." },
  "02240": {
    plataforma: "CUB_125_BIZ",
    desde: 2019, hasta: 2024, estado: "discontinuada", certeza: "C2",
    equivalentes: [],
    notas: "Honda New Biz 125 FI CBS. NO comparte faro trasero ni inyección con Biz 125 clásica (2006–2018)."
  },
  "01479": {
    plataforma: "CUB_110_CRYPTON",
    desde: 2012, hasta: 2022, estado: "discontinuada", certeza: "C2",
    equivalentes: [],
    notas: "Yamaha New Crypton 110. Discontinuada a fines de 2022 en Argentina. Gran parque en circulación."
  },
  "03697": {
    plataforma: "MINI_110_NAVI",
    desde: 2024, hasta: 2026, estado: "lanzamiento", certeza: "C2",
    equivalentes: [],
    notas: "Honda Navi 110. Lanzada febrero 2024, producción nacional planta Campana. Transmisión CVT y rodado 12\"/10\"."
  },

  // === CALLE 150 VARILLERO CHINO ===
  "01724": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2005, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["03607", "00092", "00209", "01071", "01072", "01090", "00003", "00862", "00163"],
    notas: "Zanella RX 150 clásica. Comparte faro delantero redondo CG (006080005) y faro trasero RX/Hunter/VC/RD (005080006)."
  },
  "03607": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2014, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["01724", "00092", "00209", "01071"],
    notas: "Zanella RX 150 G3 / Z7 Base. Plataforma CG 150 varillera."
  },
  "01090": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2005, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["01088", "01089", "01091", "01724", "00092", "00209", "00372"],
    overrides: {
      opticas: {
        faro_del: "Faro delantero redondo tipo CG 150 (SKU ERP 006080005).",
        faro_tras: "Faro trasero línea CG/S2 propio. NO confundir con trasero de Zanella RX / Hunter (005080006).",
        exclusiones: "Faro trasero distinto a RX 150 / Hunter / VC."
      }
    },
    notas: "Motomel CG 150 S2. Una de las 150 más vendidas de Argentina. Motor varillero 62 mm perno 15 mm."
  },
  "00092": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2006, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["01724", "03607", "00209", "01071", "01072", "01090"],
    notas: "Corven Hunter 150. Comparte faro delantero redondo CG y trasero con RX 150 (005080006)."
  },
  "00209": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2004, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["01724", "00092", "01071", "01072", "01090"],
    notas: "Gilera VC 150 clásica faro redondo. Excluir VC R (03601) en faro delantero."
  },
  "01071": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2006, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["01072", "01724", "00092", "00209"],
    notas: "Mondial RD 150 H. Comparte faro redondo CG y trasero RX/Hunter."
  },
  "01072": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2009, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["01071", "01724", "00092", "00209"],
    notas: "Mondial RD 150 H Full (disco delantero / llantas aleación)."
  },
  "00003": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2007, hasta: 2024, estado: "vigente", certeza: "C4",
    equivalentes: ["01724", "00092", "01090"],
    notas: "Appia Brezza 150. Calle 150 varillera faro redondo."
  },
  "00862": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2009, hasta: 2026, estado: "vigente", certeza: "C4",
    equivalentes: ["01724", "00092", "01090"],
    notas: "Keller Stratus 150 KN-13. Calle 150 varillera faro redondo (excluir Stratus R 01698 en ópticas)."
  },
  "00163": {
    plataforma: "CALLE_150_CG_VARILLERO",
    desde: 2010, hasta: 2024, estado: "vigente", certeza: "C4",
    equivalentes: ["01724", "00092", "01090"],
    notas: "Brava Altino 150. Calle 150 varillera faro redondo."
  },

  // === HONDA CG / GLH / CB 125F / YBR ===
  "00372": {
    plataforma: "CALLE_150_HONDA_CG",
    desde: 2004, hasta: 2014, estado: "discontinuada", certeza: "C2",
    equivalentes: ["03596", "00369"],
    cortes_pieza: [
      { pieza: "Faro delantero redondo CG 150 Titan (006080005)", desde: 2004, hasta: 2014, certeza: "C2" }
    ],
    notas: "Honda CG 150 Titan clásica (KS/ES/ESD). Motor OHC cadenero 57,3 mm perno 14 mm. En jun. 2015 pasó a New Titan."
  },
  "00369": {
    plataforma: "CALLE_150_HONDA_CG",
    desde: 2015, hasta: 2020, estado: "discontinuada", certeza: "C2",
    equivalentes: ["00372"],
    cortes_pieza: [
      { pieza: "Faro delantero máscara angulosa (006080011) y trasero (005080009)", desde: 2015, hasta: 2020, certeza: "C2" }
    ],
    notas: "Honda CG 150 New Titan. Producción nacional jun. 2015 – 2020 (reemplazada por GLH 150 en 2021)."
  },
  "03622": {
    plataforma: "CALLE_150_HONDA_CG",
    desde: 2021, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: [],
    cortes_pieza: [
      { pieza: "Faro delantero (006080017) y trasero (005080015) — 1ra gen.", desde: 2021, hasta: 2024, certeza: "C2" },
      { pieza: "Restyling GLH 150 CBS (nuevo frente y faro trasero)", desde: 2025, hasta: 2026, certeza: "C2" },
      { pieza: "Cubiertas 80/100-18 del. / 90/90-18 tras. y motor PGM-FI", desde: 2021, hasta: 2026, certeza: "C1" }
    ],
    notas: "Honda GLH 150 Gaucha (Inyección PGM-FI, ECU). CORTE 2025: versión CBS cambió faro trasero y frente."
  },
  "01988": {
    plataforma: "CALLE_125_YBR_CB",
    desde: 2018, hasta: 2026, estado: "vigente", certeza: "C1",
    equivalentes: ["02338"],
    notas: "Honda CB 125F Twister (mismo modelo que ID 02338). Lanzada marzo 2018 en AR. Cubierta del. 80/100-18, tras. 90/90-18."
  },
  "02338": {
    plataforma: "CALLE_125_YBR_CB",
    desde: 2018, hasta: 2026, estado: "vigente", certeza: "C1",
    equivalentes: ["01988"],
    notas: "Honda CB F 125 (código gemelo de 01988 CB 125F Twister en catálogo Intercap)."
  },
  "01606": {
    plataforma: "CALLE_125_YBR_CB",
    desde: 2005, hasta: 2018, estado: "discontinuada", certeza: "C2",
    equivalentes: ["01605", "01607", "01608", "01609", "01827"],
    notas: "Yamaha YBR 125 ED (faro redondo clásico, freno a disco delantero). Discontinuada 2017/2018 con llegada de YBR 125 Z."
  },
  "01915": {
    plataforma: "CALLE_125_YBR_CB",
    desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["01606"],
    notas: "Yamaha YBR 125 Z (lanzada ago. 2017). Comparte mecánica/rodado con YBR ED, pero óptica delantera angulosa y tablero distintos."
  },

  // === BAJAJ ROUSER ===
  "00019": {
    plataforma: "NAKED_ROUSER_NS",
    desde: 2014, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["01998", "00422"],
    cortes_pieza: [
      { pieza: "Óptica delantera halógena clásica NS 200", desde: 2014, hasta: 2023, certeza: "C2" },
      { pieza: "Óptica delantera Full LED + horquilla invertida (NS 200 UG)", desde: 2024, hasta: 2026, certeza: "C2" },
      { pieza: "Faro trasero LED NS 200 / NS 160", desde: 2014, hasta: 2026, certeza: "C2" }
    ],
    notas: "Bajaj Rouser NS 200 carburada. Lanzada abr. 2014 en AR. Transmisión 520, refrigeración líquida, 3 bujías."
  },
  "01998": {
    plataforma: "NAKED_ROUSER_NS",
    desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00019", "00422"],
    cortes_pieza: [
      { pieza: "Óptica delantera halógena", desde: 2018, hasta: 2023, certeza: "C2" },
      { pieza: "Óptica delantera Full LED (UG)", desde: 2024, hasta: 2026, certeza: "C2" }
    ],
    notas: "Bajaj Rouser NS 200 FI (Inyección electrónica + ABS). Lanzada jul. 2018 en AR. Misma carrocería y ópticas que 00019."
  },
  "00422": {
    plataforma: "NAKED_ROUSER_NS",
    desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00019", "01998"],
    cortes_pieza: [
      { pieza: "Óptica delantera halógena", desde: 2017, hasta: 2023, certeza: "C2" },
      { pieza: "Óptica delantera Full LED (UG)", desde: 2024, hasta: 2026, certeza: "C2" }
    ],
    notas: "Bajaj Rouser NS 160. Lanzada sep. 2017. Comparte ópticas con NS 200, pero motor 160 aire/aceite y transmisión 428H (NO 520)."
  },

  // === ON-OFF / ENDURO 150 / 250 / 300 ===
  "00559": {
    plataforma: "ONOFF_150_HONDA_XR",
    desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["03580"],
    cortes_pieza: [
      { pieza: "Faro delantero halógeno XR 150L (006080012)", desde: 2015, hasta: 2024, certeza: "C2" },
      { pieza: "Faro delantero LED + ABS + freno Nissin (XR 150L MY25)", desde: 2025, hasta: 2026, certeza: "C2" },
      { pieza: "Faro trasero (005080010), motor 149 cc y rodado 19\"/17\"", desde: 2015, hasta: 2026, certeza: "C2" }
    ],
    notas: "Honda XR 150L. Lanzada jul. 2015 en AR. En 2025 incorporó faro LED, ABS delantero y tablero digital manteniendo el mismo motor 149 cc carburado."
  },
  "03580": {
    plataforma: "ONOFF_150_HONDA_XR",
    desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["00559"],
    notas: "Honda XR 150 (código gemelo de 00559 XR 150L en catálogo Intercap)."
  },
  "00635": {
    plataforma: "ONOFF_250_TORNADO",
    desde: 2001, hasta: 2024, estado: "discontinuada", certeza: "C1",
    equivalentes: ["01117"],
    cortes_pieza: [
      { pieza: "Faro delantero cuadrado clásico (006080013)", desde: 2001, hasta: 2022, certeza: "C1" },
      { pieza: "Faro delantero óptica grande / máscara nueva", desde: 2023, hasta: 2024, certeza: "C2" },
      { pieza: "Faro trasero (005080011), motor DOHC 249 cc y transmisión 520", desde: 2001, hasta: 2024, certeza: "C1" }
    ],
    notas: "Honda XR 250 Tornado. Clásico absoluto de Argentina. Reemplazada a fines de 2024 por XR 300L Tornado (03741)."
  },
  "03741": {
    plataforma: "ONOFF_250_TORNADO",
    desde: 2024, hasta: 2026, estado: "lanzamiento", certeza: "C2",
    equivalentes: [],
    overrides: {
      opticas: {
        faro_del: "Óptica delantera Full LED exclusiva XR 300L Tornado (2024–2026).",
        faro_tras: "Faro trasero LED exclusivo XR 300L.",
        exclusiones: "NO comparte ópticas, frenos (doble disco ABS) ni cilindro con XR 250 Tornado."
      }
    },
    notas: "Honda XR 300L Tornado. Lanzada en Argentina en 2024. Motor 293,5 cc inyección PGM-FI, doble disco ABS, iluminación Full LED."
  },
  "01117": {
    plataforma: "ONOFF_150_CHINA",
    desde: 2010, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["02078", "00095", "00201", "00635"],
    overrides: {
      rodado: {
        cubierta_del: "90/90-21 TT (OJO: es rodado 21, NO 19)",
        cubierta_tras: "110/90-17 TT (o 4.10-18 en versiones antiguas)",
        llanta_del: "21 x 1.60 — Rayos",
        llanta_tras: "17 x 2.15 — Rayos",
        montaje: "Uso con cámara (TT)"
      }
    },
    cortes_pieza: [
      { pieza: "Faro delantero (006080013) y trasero (005080011) tipo Tornado", desde: 2010, hasta: 2024, certeza: "C2" },
      { pieza: "Nueva línea Skua 150 MY26 Full LED", desde: 2025, hasta: 2026, certeza: "C2" }
    ],
    notas: "Motomel Skua 150. Rodado delantero 21\". La versión MY26 pasó a iluminación Full LED."
  },
  "02078": {
    plataforma: "ONOFF_150_CHINA",
    desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2",
    equivalentes: ["01117", "00095"],
    notas: "Motomel Skua 150 Silver Edition. Comparte faro trasero tipo Tornado hasta 2024, pero máscara delantera distinta."
  },
  "00095": {
    plataforma: "ONOFF_150_CHINA",
    desde: 2008, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00266", "01117", "00201"],
    overrides: {
      rodado: {
        cubierta_del: "90/90-21 TT (OJO: rodado 21, NO 19)",
        cubierta_tras: "110/90-17 TT",
        llanta_del: "21 x 1.60 — Rayos",
        llanta_tras: "17 x 2.15 — Rayos",
        montaje: "Uso con cámara (TT)"
      }
    },
    notas: "Corven Triax 150. Rodado delantero 21\". Faro trasero compatible tipo Tornado/Skua."
  },
  "00201": {
    plataforma: "ONOFF_150_CHINA",
    desde: 2014, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00559", "00856", "00402"],
    overrides: {
      rodado: {
        cubierta_del: "90/90-19 TT (confirmado OEM 19\")",
        cubierta_tras: "110/90-17 TT",
        llanta_del: "19 x 1.85 — Rayos",
        llanta_tras: "17 x 2.15 — Rayos",
        montaje: "Uso con cámara (TT)"
      }
    },
    notas: "Gilera Sahel 150. Confirmada cubierta delantera 90/90-19 (igual que XR 150L)."
  },
  "00856": {
    plataforma: "ONOFF_150_CHINA",
    desde: 2014, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00201", "00402", "00559"],
    overrides: {
      rodado: {
        cubierta_del: "90/90-19 TT",
        cubierta_tras: "110/90-17 TT",
        llanta_del: "19\" Rayos",
        llanta_tras: "17\" Rayos",
        montaje: "Uso con cámara (TT)"
      }
    },
    notas: "Keller Miracle 150 KN-GY. Rodado 19\"/17\"."
  },
  "00402": {
    plataforma: "ONOFF_150_CHINA",
    desde: 2013, hasta: 2026, estado: "vigente", certeza: "C3",
    equivalentes: ["00201", "00856", "00559"],
    overrides: {
      rodado: {
        cubierta_del: "90/90-19 TT",
        cubierta_tras: "110/90-17 TT",
        llanta_del: "19\" Rayos",
        llanta_tras: "17\" Rayos",
        montaje: "Uso con cámara (TT)"
      }
    },
    notas: "Guerrero GXL Tundra 150. Rodado 19\"/17\"."
  },

  // === TRAIL / ADVENTURE Y MAXISCOOTERS RECIENTES ===
  "03783": {
    plataforma: "TRAIL_ADVENTURE_17",
    desde: 2024, hasta: 2026, estado: "lanzamiento", certeza: "C1",
    equivalentes: [],
    overrides: {
      rodado: {
        cubierta_del: "90/90-21 54H",
        cubierta_tras: "140/80R17 69H Radial (OEM confirmado ERP Eurogrip 001200102)",
        llanta_del: "21 x 1.85 Rayos",
        llanta_tras: "17 x 3.50 Rayos",
        montaje: "TT / TL (versión tubeless)"
      },
      motor: {
        arquitectura: "Monocilíndrico Sherpa 452 cc DOHC 4 válvulas",
        cilindrada_real: "452 cc",
        cilindro_diametro: "84,0 mm",
        perno_piston: "OEM Royal Enfield",
        altura_cilindro: "OEM Sherpa 452",
        refrigeracion: "Líquida",
        alimentacion: "Inyección electrónica Ride-by-Wire"
      }
    },
    notas: "Royal Enfield Himalayan 452. Lanzada 2024 en AR. Confirmada ERP para cubierta radial 140/80R17."
  },
  "03706": {
    plataforma: "MAXISCOOTER_14",
    desde: 2023, hasta: 2026, estado: "lanzamiento", certeza: "C1",
    equivalentes: ["03707", "03694"],
    overrides: {
      rodado: {
        cubierta_del: "120/70-15 TL",
        cubierta_tras: "150/70-14 66S TL (confirmado ERP 002200032 / 002200033)",
        llanta_del: "15\" Aleación",
        llanta_tras: "14\" Aleación",
        montaje: "Uso sin cámara (TL)"
      }
    },
    notas: "Voge SR4 Max 350. Maxiscooter vigente en AR. Trasera 150/70-14."
  },
  "03707": {
    plataforma: "MAXISCOOTER_14",
    desde: 2018, hasta: 2026, estado: "vigente", certeza: "C1",
    equivalentes: ["03706", "03694"],
    overrides: {
      rodado: {
        cubierta_del: "120/70-15 TL",
        cubierta_tras: "150/70-14 TL (confirmado ERP 002200032 / 002200033)",
        llanta_del: "15\" Aleación",
        llanta_tras: "14\" Aleación",
        montaje: "Uso sin cámara (TL)"
      }
    },
    notas: "Kymco Xciting 400. Trasera 150/70-14."
  },
  "03713": {
    plataforma: "MAXISCOOTER_14",
    desde: 2022, hasta: 2026, estado: "vigente", certeza: "C1",
    equivalentes: ["03693", "03728"],
    overrides: {
      rodado: {
        cubierta_del: "120/70-15 TL",
        cubierta_tras: "140/60-14 OEM (reemplazo comercial aprobado ERP: 140/70-14 002200031)",
        llanta_del: "15\" Aleación",
        llanta_tras: "14\" Aleación",
        montaje: "Uso sin cámara (TL)"
      }
    },
    notas: "Keller Jetmax 250. Reemplazo comercial 140/70-14 aprobado en ERP."
  }
};

// Modelos venideros / lanzamientos recientes 2025-2027 en Argentina que pueden no estar aún en el Excel
window.MOTOS_VENIDERAS_DEFAULT = [
  {
    id: "NEW01",
    marca: "HONDA",
    modelo: "XR",
    version: "150L ABS LED",
    cc: 150,
    motor: "4T",
    desde: 2025,
    hasta: 2027,
    estado: "lanzamiento",
    certeza: "C2",
    plataforma: "ONOFF_150_HONDA_XR",
    notas: "Nueva generación XR 150L Argentina (MY25-27): suma faro delantero LED, ABS delantero Nissin y tablero digital. Mismo motor 149 cc carburado."
  },
  {
    id: "NEW02",
    marca: "HONDA",
    modelo: "GLH",
    version: "150 CBS NEW",
    cc: 150,
    motor: "4T",
    desde: 2025,
    hasta: 2027,
    estado: "lanzamiento",
    certeza: "C2",
    plataforma: "CALLE_150_HONDA_CG",
    notas: "Restyling GLH 150 2025+ con frenos CBS, nuevo colín/faro trasero y frente rediseñado. Mantiene motor PGM-FI y rodado 18\"."
  },
  {
    id: "NEW03",
    marca: "GILERA",
    modelo: "SMASH",
    version: "FULL LED CBS",
    cc: 110,
    motor: "4T",
    desde: 2025,
    hasta: 2027,
    estado: "lanzamiento",
    certeza: "C2",
    plataforma: "CUB_110_SMASH",
    notas: "Nueva Smash Full 2025+ con óptica Full LED (006080006), faro trasero LED (005080004) y frenos CBS. En el ERP se carga bajo ID 00204 años 2025-2026."
  },
  {
    id: "NEW04",
    marca: "BAJAJ",
    modelo: "ROUSER",
    version: "NS 200 UG LED",
    cc: 200,
    motor: "4T",
    desde: 2024,
    hasta: 2027,
    estado: "lanzamiento",
    certeza: "C2",
    plataforma: "NAKED_ROUSER_NS",
    notas: "Rouser NS 200 UG (horquilla invertida USD, tablero digital Bluetooth y óptica delantera Full LED). En el ERP suele agruparse en 00019 / 01998 desde 2024."
  }
];
