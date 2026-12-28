// Fichas técnicas individuales desagregadas por modelo y generación exacta + Correcciones auditadas de años
// Regla estricta: NUNCA agrupar generaciones distintas (ej. Ninja 250 vs 300 vs 400, CBX 250 vs CB 250,
// Duke 390 vs 390 Adventure, FZ16 vs FZ FI, YBR clásica vs YBR Z) bajo un mismo rango de años.

(function () {
  // 1. Correcciones auditadas de años por ID Moto exacto
  // Pisa los años inflados/arrastrados de planillas de cubiertas (TITULOS2.xlsx / sheet5)
  window.CORRECCIONES_ANIOS_POR_ID = {
    // YAMAHA
    "01915": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "Lanzada en ago. 2017 en AR (corregido: en cubiertas figuraba 2005 por arrastre)." },
    "01605": { desde: 2002, hasta: 2017, estado: "discontinuada", certeza: "C2" },
    "01606": { desde: 2005, hasta: 2017, estado: "discontinuada", certeza: "C2" },
    "01607": { desde: 2005, hasta: 2018, estado: "discontinuada", certeza: "C2" },
    "01608": { desde: 2009, hasta: 2017, estado: "discontinuada", certeza: "C2" },
    "01609": { desde: 2010, hasta: 2017, estado: "discontinuada", certeza: "C2" },
    "01827": { desde: 2000, hasta: 2014, estado: "discontinuada", certeza: "C2" },
    "01479": { desde: 2012, hasta: 2022, estado: "discontinuada", certeza: "C2", nota_anio: "New Crypton 110 discontinuada a fines de 2022 en AR." },
    "01432": { desde: 2000, hasta: 2012, estado: "discontinuada", certeza: "C2" },
    "01498": { desde: 2010, hasta: 2015, estado: "discontinuada", certeza: "C2", nota_anio: "FZ16 carburada (153 cc) se vendió 2010–2015; reemplazada por FZ FI 2.0." },
    "01499": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01496": { desde: 2016, hasta: 2022, estado: "discontinuada", certeza: "C2" },
    "01699": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "FZ-S FI lanzada en 2015 en AR (corregido 2013)." },
    "01700": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01940": { desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01918": { desde: 2011, hasta: 2019, estado: "discontinuada", certeza: "C2", nota_anio: "XTZ 250 Ténéré discontinuada en 2019." },
    "01813": { desde: 2008, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02817": { desde: 2008, hasta: 2026, estado: "vigente", certeza: "C2" },

    // HONDA
    "01885": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C1" },
    "00535": { desde: 2013, hasta: 2016, estado: "discontinuada", certeza: "C2", nota_anio: "New Wave 110 se vendió solo 2013–2016; en 2017 la reemplazó Wave 110S (01885)." },
    "02350": { desde: 2013, hasta: 2016, estado: "discontinuada", certeza: "C2", nota_anio: "Wave 110 DX (disco/aleación línea New Wave) comercializada 2013–2016." },
    "00536": { desde: 2005, hasta: 2012, estado: "discontinuada", certeza: "C2" },
    "00372": { desde: 2004, hasta: 2014, estado: "discontinuada", certeza: "C2", nota_anio: "CG 150 Titan faro redondo: 2004–2014 (en jun. 2015 salió New Titan)." },
    "00369": { desde: 2015, hasta: 2020, estado: "discontinuada", certeza: "C2", nota_anio: "CG 150 New Titan: jun. 2015 a 2020 (reemplazada por GLH 150 en 2021)." },
    "00440": { desde: 2013, hasta: 2017, estado: "discontinuada", certeza: "C2", nota_anio: "Honda CB1 125 comercializada en AR 2013–2017." },
    "00367": { desde: 2001, hasta: 2015, estado: "discontinuada", certeza: "C2", nota_anio: "CBX 250 Twister carburada DOHC hasta 2015/16 (luego CB 250 Twister FI 2017–2023)." },
    "00559": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03580": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00634": { desde: 2016, hasta: 2020, estado: "discontinuada", certeza: "C3", nota_anio: "Versión Rally no comercializada oficialmente por Honda AR (en AR es XR 150L 00559)." },
    "02245": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00636": { desde: 2012, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "01931": { desde: 2017, hasta: 2021, estado: "discontinuada", certeza: "C2" },

    // BAJAJ
    "00014": { desde: 2008, hasta: 2011, estado: "discontinuada", certeza: "C2", nota_anio: "Rouser 200 DTS-i clásica (aire/aceite) comercializada 2008–2011." },
    "00016": { desde: 2016, hasta: 2018, estado: "discontinuada", certeza: "C2", nota_anio: "Rouser AS 200 se vendió en AR entre 2016 y 2018." },
    "00123": { desde: 2016, hasta: 2022, estado: "discontinuada", certeza: "C2" },
    "00119": { desde: 2010, hasta: 2016, estado: "discontinuada", certeza: "C3" },
    "02278": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03628": { desde: 2021, hasta: 2026, estado: "vigente", certeza: "C2" },

    // KAWASAKI (corrección exacta Ninja / Z / KLR / KLX / Versys)
    "00659": { desde: 1988, hasta: 2007, estado: "discontinuada", certeza: "C2", nota_anio: "EX 250 Ninja generación clásica pre-2008." },
    "00660": { desde: 1988, hasta: 2007, estado: "discontinuada", certeza: "C2", nota_anio: "EX 250-F Ninja generación clásica (1988–2007)." },
    "00765": { desde: 1988, hasta: 2007, estado: "discontinuada", certeza: "C2" },
    "01950": { desde: 2008, hasta: 2012, estado: "discontinuada", certeza: "C2", nota_anio: "Kawasaki Ninja 250R (EX250J): 2008–2012 (reemplazada por Ninja 300 en 2013)." },
    "00798": { desde: 2013, hasta: 2018, estado: "discontinuada", certeza: "C2", nota_anio: "Kawasaki Ninja 300: 2013–2018 (reemplazada por Ninja 400 en 2018)." },
    "00799": { desde: 2013, hasta: 2018, estado: "discontinuada", certeza: "C2" },
    "02407": { desde: 2013, hasta: 2018, estado: "discontinuada", certeza: "C2" },
    "00945": { desde: 2013, hasta: 2017, estado: "discontinuada", certeza: "C2" },
    "02409": { desde: 2015, hasta: 2018, estado: "discontinuada", certeza: "C2" },
    "02177": { desde: 2018, hasta: 2024, estado: "discontinuada", certeza: "C2", nota_anio: "Kawasaki Ninja 400 moderna (399 cc) lanzada en 2018 (nota: existió una Ninja 400R 2011–2013 derivada de ER-6f en mercados puntuales; nunca existió en 2008)." },
    "00815": { desde: 2019, hasta: 2024, estado: "vigente", certeza: "C2", nota_anio: "Kawasaki Z400 debutó en 2019." },
    "03613": { desde: 2019, hasta: 2024, estado: "vigente", certeza: "C2" },
    "02218": { desde: 2019, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "00658": { desde: 1987, hasta: 2009, estado: "discontinuada", certeza: "C2" },
    "00766": { desde: 1987, hasta: 1993, estado: "discontinuada", certeza: "C2" },
    "00819": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00817": { desde: 2004, hasta: 2012, estado: "discontinuada", certeza: "C2" },
    "00818": { desde: 2013, hasta: 2016, estado: "discontinuada", certeza: "C2" },
    "02181": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02180": { desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01903": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00934": { desde: 2007, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00935": { desde: 2010, hasta: 2026, estado: "vigente", certeza: "C2" },

    // KTM
    "01935": { desde: 2011, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "02492": { desde: 2014, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "00985": { desde: 2013, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00992": { desde: 2015, hasta: 2024, estado: "vigente", certeza: "C2" },
    "01936": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03589": { desde: 2016, hasta: 2018, estado: "discontinuada", certeza: "C2" },
    "00986": { desde: 2014, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02405": { desde: 2015, hasta: 2024, estado: "vigente", certeza: "C2" },
    "02352": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "KTM 390 Adventure debutó en 2020." },
    "01938": { desde: 2018, hasta: 2024, estado: "vigente", certeza: "C2" },
    "02184": { desde: 2019, hasta: 2024, estado: "vigente", certeza: "C2" },
    "03742": { desde: 2021, hasta: 2024, estado: "vigente", certeza: "C2" },

    // ROYAL ENFIELD
    "03609": { desde: 2018, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "03692": { desde: 2022, hasta: 2024, estado: "discontinuada", certeza: "C2", nota_anio: "Scram 411 lanzada en 2022 (discontinuada con llegada de plataforma 452)." },
    "03783": { desde: 2024, hasta: 2026, estado: "lanzamiento", certeza: "C1" },
    "03687": { desde: 2021, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03688": { desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "Classic 350 UCE (2018–2021) / New Classic 350 Serie J (2022–2026)." },
    "03689": { desde: 2023, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "Royal Enfield Hunter 350 (HNTR) lanzada en AR en 2023." },
    "02000": { desde: 2014, hasta: 2020, estado: "discontinuada", certeza: "C2" },
    "02216": { desde: 2019, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02217": { desde: 2019, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03691": { desde: 2023, hasta: 2026, estado: "vigente", certeza: "C2" },

    // VOGE
    "03645": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03646": { desde: 2020, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "03647": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03648": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03681": { desde: 2022, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03657": { desde: 2020, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "03658": { desde: 2020, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "03679": { desde: 2021, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "03744": { desde: 2022, hasta: 2024, estado: "discontinuada", certeza: "C2" },
    "03743": { desde: 2024, hasta: 2026, estado: "lanzamiento", certeza: "C2" },
    "03680": { desde: 2021, hasta: 2026, estado: "vigente", certeza: "C2" },

    // BENELLI
    "00128": { desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01991": { desde: 2017, hasta: 2024, estado: "vigente", certeza: "C2" },
    "03590": { desde: 2019, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02335": { desde: 2016, hasta: 2020, estado: "discontinuada", certeza: "C2" },
    "03629": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03614": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00126": { desde: 2015, hasta: 2019, estado: "discontinuada", certeza: "C2" },
    "02164": { desde: 2019, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01929": { desde: 2017, hasta: 2022, estado: "discontinuada", certeza: "C2" },
    "03651": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02004": { desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03698": { desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01933": { desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2" },
    "02165": { desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2" },
    "03779": { desde: 2024, hasta: 2026, estado: "lanzamiento", certeza: "C2" },
    "03699": { desde: 2021, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00127": { desde: 2015, hasta: 2022, estado: "discontinuada", certeza: "C2" },
    "02416": { desde: 2014, hasta: 2021, estado: "discontinuada", certeza: "C2" },

    // NACIONALES AR (limpieza de años arrastrados de cubiertas)
    "00094": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "Corven Mirage 110 lanzada en ene. 2015 en AR." },
    "00263": { desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2" },
    "00074": { desde: 2009, hasta: 2016, estado: "discontinuada", certeza: "C3" },
    "01079": { desde: 2008, hasta: 2014, estado: "discontinuada", certeza: "C3" },
    "02306": { desde: 2008, hasta: 2014, estado: "discontinuada", certeza: "C3" },
    "01081": { desde: 2008, hasta: 2014, estado: "discontinuada", certeza: "C3" },
    "03713": { desde: 2022, hasta: 2026, estado: "vigente", certeza: "C2", nota_anio: "Keller Jetmax 250 comercializada desde 2022 en AR." },
    "01744": { desde: 2012, hasta: 2026, estado: "vigente", certeza: "C2" },
    "01742": { desde: 2014, hasta: 2026, estado: "vigente", certeza: "C3" },
    "01433": { desde: 2000, hasta: 2014, estado: "discontinuada", certeza: "C2" },
    "01250": { desde: 2007, hasta: 2022, estado: "discontinuada", certeza: "C2" },
    "01436": { desde: 2011, hasta: 2020, estado: "discontinuada", certeza: "C2" }
  };

  // 2. Mapeo directo de los 33 SKUs de Faros GIGA (Tipo 029) por ID Moto confirmado
  window.FAROS_GIGA_POR_ID = {
    "00204": [
      { sku: "006080001", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA GILERA SMASH (AMBAR) 2003-2024", fuente: "ERP GIGA" },
      { sku: "006080002", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA GILERA SMASH (CRISTAL) 2003-2024", fuente: "ERP GIGA" },
      { sku: "006080007", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO LED GIGA GILERA SMASH 2003-2024", fuente: "ERP GIGA" },
      { sku: "006080006", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO LED GIGA GILERA SMASH FULL DESDE 2025", fuente: "ERP GIGA" },
      { sku: "005080001", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/ENERGY/TRIP (GIROS AMBAR) 2003-2024", fuente: "ERP GIGA" },
      { sku: "005080002", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/ENERGY/TRIP (GIROS CRISTAL) 2003-2024", fuente: "ERP GIGA" },
      { sku: "005080004", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO LED GIGA GILERA SMASH FULL DESDE 2025", fuente: "ERP GIGA" }
    ],
    "00177": [
      { sku: "006080001", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA SMASH/ENERGY/TRIP (AMBAR)", fuente: "ERP GIGA" },
      { sku: "006080002", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA SMASH/ENERGY/TRIP (CRISTAL)", fuente: "ERP GIGA" },
      { sku: "005080001", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/ENERGY/TRIP (AMBAR)", fuente: "ERP GIGA" },
      { sku: "005080002", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/ENERGY/TRIP (CRISTAL)", fuente: "ERP GIGA" }
    ],
    "00221": [
      { sku: "006080001", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA SMASH/ENERGY/TRIP (AMBAR)", fuente: "ERP GIGA" },
      { sku: "005080001", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/ENERGY/TRIP (AMBAR)", fuente: "ERP GIGA" }
    ],
    "02279": [
      { sku: "006080001", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA SMASH/BLITZ (AMBAR)", fuente: "ERP GIGA" },
      { sku: "005080001", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/BLITZ (AMBAR)", fuente: "ERP GIGA" }
    ],
    "00450": [
      { sku: "006080009", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA ZANELLA ZB 110 / FUTURA / MIRAGE", fuente: "ERP GIGA" },
      { sku: "005080001", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA SMASH/ZB 110 (AMBAR)", fuente: "ERP GIGA" }
    ],
    "01744": [{ sku: "006080009", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA ZANELLA ZB 110 D", fuente: "ERP GIGA" }],
    "00194": [{ sku: "006080009", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA GILERA FUTURA 110", fuente: "ERP GIGA" }],
    "00094": [{ sku: "006080009", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA CORVEN MIRAGE 110", fuente: "ERP GIGA" }],
    "01885": [
      { sku: "006080016", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA WAVE 110S (2017-2026)", fuente: "ERP GIGA" },
      { sku: "005080014", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA WAVE 110S (2017-2026)", fuente: "ERP GIGA" }
    ],
    "00319": [{ sku: "005080005", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA BIZ 125 (2006-2015)", fuente: "ERP GIGA" }],
    "00320": [{ sku: "005080005", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA BIZ 125 GP (2016-2017)", fuente: "ERP GIGA" }],
    "00321": [{ sku: "005080005", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA BIZ 125 KSST (2016-2018)", fuente: "ERP GIGA" }],
    "00420": [{ sku: "005080005", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA BIZ 125 (2006-2015)", fuente: "ERP GIGA" }],
    "00421": [{ sku: "005080005", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA BIZ 125 KS (2006-2013)", fuente: "ERP GIGA" }],
    "01479": [
      { sku: "006080010", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA YAMAHA NEW CRYPTON 110 (2012-2022)", fuente: "ERP GIGA" },
      { sku: "005080008", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA YAMAHA NEW CRYPTON 110 (2012-2022)", fuente: "ERP GIGA" }
    ],
    "03697": [
      { sku: "006080014", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA NAVI 110 (2024-2026)", fuente: "ERP GIGA" },
      { sku: "005080012", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA NAVI 110 (2024-2026)", fuente: "ERP GIGA" }
    ],
    "00372": [{ sku: "006080005", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO REDONDO GIGA HONDA CG 150 TITAN (2004-2014)", fuente: "ERP GIGA" }],
    "00369": [
      { sku: "006080011", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA CG 150 NEW TITAN (2015-2020)", fuente: "ERP GIGA" },
      { sku: "005080009", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA CG 150 NEW TITAN (2015-2020)", fuente: "ERP GIGA" }
    ],
    "03622": [
      { sku: "006080017", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA GLH 150 (2021-2024)", fuente: "ERP GIGA" },
      { sku: "005080015", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA GLH 150 (2021-2024)", fuente: "ERP GIGA" }
    ],
    "01988": [{ sku: "006080015", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA CB 125F TWISTER", fuente: "ERP GIGA" }],
    "02338": [{ sku: "006080015", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA CB F 125", fuente: "ERP GIGA" }],
    "00559": [
      { sku: "006080012", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA HONDA XR 150L (2015-2024 HALOGENO)", fuente: "ERP GIGA" },
      { sku: "005080010", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA XR 150L (2015-2026)", fuente: "ERP GIGA" }
    ],
    "00635": [
      { sku: "006080013", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO CUADRADO GIGA HONDA XR 250 TORNADO (2001-2022)", fuente: "ERP GIGA" },
      { sku: "005080011", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA HONDA XR 250 TORNADO (2001-2024)", fuente: "ERP GIGA" }
    ],
    "01117": [
      { sku: "006080013", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA MOTOMEL SKUA 150 / TORNADO", fuente: "ERP GIGA" },
      { sku: "005080011", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA MOTOMEL SKUA 150 / TORNADO (HASTA 2024)", fuente: "ERP GIGA" }
    ],
    "00019": [
      { sku: "006080003", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA BAJAJ ROUSER NS 200/160 (HASTA 2023)", fuente: "ERP GIGA" },
      { sku: "006080004", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO LED GIGA BAJAJ ROUSER NS 200/160", fuente: "ERP GIGA" },
      { sku: "005080003", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO LED GIGA BAJAJ ROUSER NS 200/160", fuente: "ERP GIGA" }
    ],
    "01998": [
      { sku: "006080003", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA BAJAJ ROUSER NS 200 FI", fuente: "ERP GIGA" },
      { sku: "005080003", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO LED GIGA BAJAJ ROUSER NS 200 FI", fuente: "ERP GIGA" }
    ],
    "00422": [
      { sku: "006080003", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA BAJAJ ROUSER NS 160", fuente: "ERP GIGA" },
      { sku: "005080003", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO LED GIGA BAJAJ ROUSER NS 160", fuente: "ERP GIGA" }
    ],
    "01724": [
      { sku: "006080005", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO REDONDO GIGA ZANELLA RX 150 / CG", fuente: "ERP GIGA" },
      { sku: "005080006", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA ZANELLA RX 150 / CORVEN HUNTER", fuente: "ERP GIGA" }
    ],
    "00092": [
      { sku: "006080005", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO REDONDO GIGA CORVEN HUNTER 150", fuente: "ERP GIGA" },
      { sku: "005080006", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA ZANELLA RX 150 / CORVEN HUNTER", fuente: "ERP GIGA" }
    ],
    "01090": [{ sku: "006080005", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO REDONDO GIGA MOTOMEL CG S2 150", fuente: "ERP GIGA" }],
    "01606": [
      { sku: "006080008", rubro: "FARO DELANTERO", marca: "GIGA", desc: "FARO DELANTERO GIGA YAMAHA YBR 125 (HASTA 2017)", fuente: "ERP GIGA" },
      { sku: "005080007", rubro: "FARO TRASERO", marca: "GIGA", desc: "FARO TRASERO GIGA YAMAHA YBR 125 (HASTA 2017)", fuente: "ERP GIGA" }
    ]
  };

  // 3. Fichas individuales separadas estrictamente por generación y modelo exacto
  // Nota importante: ninguna regla asigna años `desde/hasta` salvo que el modelo/generación sea unívoco.
  const MODELOS_CATALOGO = [
    // ================= KAWASAKI (SEPARADAS UNA POR UNA) =================
    {
      match: (m) => m.marca === "KAWASAKI" && /\b(EX|NINJA)\b/.test(m.txt) && /\b(E1|F2)\b/.test(m.txt) && m.cc === 250,
      nombre: "Kawasaki EX 250 Ninja (Clásica E/F)",
      segmento: "Deportiva / Pista",
      desde: 1988, hasta: 2007, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/80-16 TL", cubierta_tras: "130/80-16 TL", llanta_del: "16\" Aleación", llanta_tras: "16\" Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas", cilindrada_real: "248 cc", cilindro_diametro: "62,0 x 41,2 mm (x2)", perno_piston: "16 mm", altura_cilindro: "OEM EX250E/F", refrigeracion: "Líquida", alimentacion: "Doble carburador Keihin CVK30" },
        frenos: { delantero: "Disco 260 mm", trasero: "Disco 230 mm" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 45Z — Cadena 106L", anclaje_corona: "6 bulones Kawasaki", eje_pinon: "EX250", embrague: "Manual multidisco" },
        opticas: { faro_del: "Óptica rectangular clásica EX250 H4", faro_tras: "Faro trasero rectangular EX250", exclusiones: "Rodado 16\" (NO confundir con Ninja 250R 2008–2012 que usa rodado 17\")." },
        electricos: { encendido: "CDI / TCI Kawasaki", estator: "Trifásico", bateria: "12V 8Ah (YB9L-A2)", bujia: "NGK CR8HSA / C8HA (x2)" },
        filtros_cables: { filtro_aire: "Espuma EX250F", filtro_aceite: "Hiflofiltro HF401 (cartucho interno)", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "KAWASAKI" && m.id === "01950",
      nombre: "Kawasaki Ninja 250R (EX250J)",
      segmento: "Deportiva / Pista",
      desde: 2008, hasta: 2012, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70-17 54S TL", cubierta_tras: "130/70-17 62S TL", llanta_del: "17 x 2.75 Aleación", llanta_tras: "17 x 3.50 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas", cilindrada_real: "249 cc", cilindro_diametro: "62,0 x 41,2 mm (x2)", perno_piston: "16 mm", altura_cilindro: "OEM EX250J", refrigeracion: "Líquida", alimentacion: "Doble carburador Keihin CVK30 (en AR)" },
        frenos: { delantero: "Disco lobulado 290 mm", trasero: "Disco lobulado 220 mm" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 45Z (o 43Z) — Cadena 106L", anclaje_corona: "6 bulones Kawasaki", eje_pinon: "EX250J", embrague: "Manual multidisco" },
        opticas: { faro_del: "Doble óptica H7 carenado Ninja 250R (2008–2012)", faro_tras: "Faro trasero Ninja 250R", exclusiones: "Comercializada 2008–2012; reemplazada en 2013 por Ninja 300." },
        electricos: { encendido: "CDI digital", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR8E (x2)" },
        filtros_cables: { filtro_aire: "Espuma Ninja 250R", filtro_aceite: "Hiflofiltro HF401 (cartucho interno)", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "KAWASAKI" && /\bNINJA\b/.test(m.txt) && m.cc === 300,
      nombre: "Kawasaki Ninja 300 / ABS (EX300)",
      segmento: "Deportiva / Pista",
      desde: 2013, hasta: 2018, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70-17 54S TL", cubierta_tras: "140/70-17 66S TL", llanta_del: "17 x 2.75 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas", cilindrada_real: "296 cc", cilindro_diametro: "62,0 x 49,0 mm (x2)", perno_piston: "16 mm", altura_cilindro: "OEM EX300", refrigeracion: "Líquida", alimentacion: "Inyección electrónica DFI doble mariposa" },
        frenos: { delantero: "Disco lobulado 290 mm (con/sin ABS)", trasero: "Disco lobulado 220 mm" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 42Z — Cadena 106L", anclaje_corona: "6 bulones Kawasaki", eje_pinon: "EX300", embrague: "Multidisco asistido y antirrebote (F.C.C.)" },
        opticas: { faro_del: "Doble óptica H7 exclusiva Ninja 300 (2013–2018)", faro_tras: "Faro trasero Ninja 300", exclusiones: "NO compatible con Ninja 250R (2008–2012) ni Ninja 400 (2018+)." },
        electricos: { encendido: "ECU DFI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR8E (x2)" },
        filtros_cables: { filtro_aire: "Espuma/papel Ninja 300", filtro_aceite: "Hiflofiltro HF303 (roscado blindado)", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "KAWASAKI" && m.id === "02409",
      nombre: "Kawasaki Z300",
      segmento: "Naked 250-500",
      desde: 2015, hasta: 2018, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70-17 TL", cubierta_tras: "140/70-17 TL", llanta_del: "17 x 2.75 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas (base Ninja 300)", cilindrada_real: "296 cc", cilindro_diametro: "62,0 x 49,0 mm (x2)", perno_piston: "16 mm", altura_cilindro: "OEM EX300", refrigeracion: "Líquida", alimentacion: "Inyección electrónica DFI" },
        frenos: { delantero: "Disco 290 mm + ABS", trasero: "Disco 220 mm + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 42Z — Cadena 106L", anclaje_corona: "6 bulones", eje_pinon: "EX300", embrague: "Multidisco asistido y antirrebote" },
        opticas: { faro_del: "Óptica naked Z300", faro_tras: "LED", exclusiones: "Comercializada hasta 2018 (reemplazada por Z400 en 2019)." },
        electricos: { encendido: "ECU DFI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR8E (x2)" },
        filtros_cables: { filtro_aire: "Elemento Z300/Ninja 300", filtro_aceite: "Hiflofiltro HF303", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "KAWASAKI" && /\bNINJA\b/.test(m.txt) && m.cc === 400,
      nombre: "Kawasaki Ninja 400 (EX400G)",
      segmento: "Deportiva / Pista",
      desde: 2018, hasta: 2024, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 M/C 54H Radial TL", cubierta_tras: "150/60R17 M/C 66H Radial TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL) — Radial" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas", cilindrada_real: "399 cc", cilindro_diametro: "70,0 x 51,8 mm (x2)", perno_piston: "OEM EX400G", altura_cilindro: "Bloque bicilíndrico 399 cc", refrigeracion: "Líquida", alimentacion: "Inyección electrónica DFI (cuerpos 32 mm)" },
        frenos: { delantero: "Disco semi-flotante 310 mm Nissin + ABS", trasero: "Disco 220 mm Nissin + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 41Z — Cadena 106L", anclaje_corona: "5 bulones Kawasaki", eje_pinon: "EX400", embrague: "Multidisco asistido y antirrebote" },
        opticas: { faro_del: "Doble óptica Full LED Ninja 400 (2018–2024)", faro_tras: "LED tipo ZX-10R", exclusiones: "Debutó en 2018 (NO existió en 2008; en 2011–2013 solo hubo una 400R canadiense derivada de ER-6f). Reemplazada por Ninja 500." },
        electricos: { encendido: "ECU DFI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK LMAR9G (x2)" },
        filtros_cables: { filtro_aire: "Cartucho papel Ninja 400", filtro_aceite: "Hiflofiltro HF303 (roscado)", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "KAWASAKI" && (m.id === "00815" || m.id === "03613"),
      nombre: "Kawasaki Z400",
      segmento: "Naked 250-500",
      desde: 2019, hasta: 2024, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 54H Radial TL", cubierta_tras: "150/60R17 66H Radial TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL) — Radial" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas (base Ninja 400)", cilindrada_real: "399 cc", cilindro_diametro: "70,0 x 51,8 mm (x2)", perno_piston: "OEM EX400", altura_cilindro: "Bloque bicilíndrico 399 cc", refrigeracion: "Líquida", alimentacion: "Inyección electrónica DFI" },
        frenos: { delantero: "Disco 310 mm Nissin + ABS", trasero: "Disco 220 mm Nissin + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 41Z — Cadena 106L", anclaje_corona: "5 bulones", eje_pinon: "EX400", embrague: "Multidisco asistido y antirrebote" },
        opticas: { faro_del: "Óptica naked Full LED Z400 (2019–2024)", faro_tras: "LED", exclusiones: "Debutó en 2019 (versión naked de la Ninja 400)." },
        electricos: { encendido: "ECU DFI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK LMAR9G (x2)" },
        filtros_cables: { filtro_aire: "Cartucho papel Z400/Ninja 400", filtro_aceite: "Hiflofiltro HF303", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "KAWASAKI" && /\bKLR\b/.test(m.txt) && m.cc === 650,
      nombre: "Kawasaki KLR 650",
      segmento: "Trail / Adventure",
      specs: {
        rodado: { cubierta_del: "90/90-21 54S TT", cubierta_tras: "130/80-17 TT (reemplazo radial ERP Eurogrip: 140/80R17)", llanta_del: "21 x 1.60 Rayos", llanta_tras: "17 x 2.50 Rayos", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 4T DOHC 4 válvulas", cilindrada_real: "651 cc", cilindro_diametro: "100,0 x 83,0 mm", perno_piston: "23 mm", altura_cilindro: "OEM KLR 650", refrigeracion: "Líquida", alimentacion: "Carburador Keihin CVK40 (1987–2018) / Inyección FI (Gen3 2022–2026)" },
        frenos: { delantero: "Disco 280 mm (Gen1/Gen2) / 300 mm ABS (Gen3 2022+)", trasero: "Disco 240 mm" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 15Z / Corona 43Z — Cadena 106L", anclaje_corona: "6 bulones Kawasaki", eje_pinon: "Kawasaki 650", embrague: "Manual multidisco" },
        opticas: { faro_del: "Gen1 cuadrado (1987–2007) / Gen2 doble H7 (2008–2018) / Gen3 Full LED (2022–2026)", faro_tras: "Propio por generación", exclusiones: "Respetar corte por generación (1987–2007 vs 2008–2018 vs 2022+ FI)." },
        electricos: { encendido: "CDI (Gen1/Gen2) / ECU FI (Gen3)", estator: "Trifásico", bateria: "12V 14Ah (YB14L-A2 / YTX14-BS)", bujia: "NGK DPR8EA-9 (Iridium: DPR8EIX-9)" },
        filtros_cables: { filtro_aire: "Espuma aceitada KLR 650", filtro_aceite: "Hiflofiltro HF123", cables: "Embrague + acelerador doble" }
      }
    },

    // ================= HONDA (SEPARADAS POR GENERACIÓN) =================
    {
      match: (m) => m.marca === "HONDA" && m.id === "00367",
      nombre: "Honda CBX 250 Twister (Clásica Carburada)",
      segmento: "Naked 250-500",
      desde: 2001, hasta: 2015, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/80-17 52S TL", cubierta_tras: "130/70-17 62S TL", llanta_del: "17 x 2.50 Aleación", llanta_tras: "17 x 3.50 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T DOHC 4 válvulas (mismo bloque XR 250 Tornado)", cilindrada_real: "249,0 cc", cilindro_diametro: "73,0 x 59,5 mm", perno_piston: "17 mm", altura_cilindro: "OEM CBX250 / XR250", refrigeracion: "Aire + radiador de aceite", alimentacion: "Carburador Keihin VE" },
        frenos: { delantero: "Disco 276 mm Nissin 2 pistones", trasero: "Tambor zapata 130 mm" },
        transmision: { paso: "520H / 520 O-ring", relacion: "Riffel: Piñón 13Z / Corona 37Z — Cadena 106L", anclaje_corona: "6 bulones Honda", eje_pinon: "Honda 250", embrague: "Manual 6 discos" },
        opticas: { faro_del: "Faro redondo clásico H4 CBX 250 (2001–2015)", faro_tras: "Faro trasero CBX 250", exclusiones: "NO mezclar con CB 250 New Twister FI (2017–2023, SOHC y freno trasero a disco)." },
        electricos: { encendido: "CDI Pietcard 2318 / 2436", estator: "Trifásico · Regulador Pietcard 1093", bateria: "12V 6Ah/7Ah (YTX7L-BS)", bujia: "NGK CR8E (Iridium: CR8EIX)" },
        filtros_cables: { filtro_aire: "Cartucho papel CBX 250", filtro_aceite: "Hiflofiltro HF112", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && /\bTWISTER\b/.test(m.txt) && m.id !== "00367" && m.cc === 250,
      nombre: "Honda CB 250 New Twister (PGM-FI)",
      segmento: "Naked 250-500",
      desde: 2017, hasta: 2023, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 54H TL", cubierta_tras: "140/70R17 66H TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 4 válvulas", cilindrada_real: "249,5 cc", cilindro_diametro: "71,0 x 63,0 mm", perno_piston: "17 mm", altura_cilindro: "OEM Honda CB 250F", refrigeracion: "Aire + radiador de aceite", alimentacion: "Inyección electrónica PGM-FI" },
        frenos: { delantero: "Disco 276 mm Nissin", trasero: "Disco 220 mm Nissin" },
        transmision: { paso: "520 O-ring", relacion: "Riffel: Piñón 13Z / Corona 40Z — Cadena 108L", anclaje_corona: "6 bulones Honda", eje_pinon: "Honda 250", embrague: "Manual multidisco" },
        opticas: { faro_del: "Máscara angulosa H4 CB 250 Twister (2017–2023)", faro_tras: "LED CB 250 Twister", exclusiones: "Comercializada 2017–2023; reemplazada por CB 300F Twister." },
        electricos: { encendido: "ECU PGM-FI", estator: "Trifásico", bateria: "12V 6Ah (YTZ6V / YTX7L-BS)", bujia: "NGK CPR8EA-9 / SIMR8A9" },
        filtros_cables: { filtro_aire: "Cartucho papel CB 250", filtro_aceite: "Hiflofiltro HF112", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && /\bCB\b/.test(m.txt) && m.cc === 300,
      nombre: "Honda CB 300F Twister",
      segmento: "Naked 250-500",
      desde: 2023, hasta: 2026, estado: "lanzamiento", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 54H TL", cubierta_tras: "150/60R17 66H TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL) — Radial" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 4 válvulas", cilindrada_real: "293,5 cc", cilindro_diametro: "77,0 x 63,0 mm", perno_piston: "17 mm", altura_cilindro: "OEM CB 300F", refrigeracion: "Aire + radiador de aceite", alimentacion: "Inyección PGM-FI" },
        frenos: { delantero: "Disco 276 mm Nissin + ABS", trasero: "Disco 220 mm Nissin + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 14Z / Corona 39Z — 6 marchas", anclaje_corona: "6 bulones", eje_pinon: "Honda 300", embrague: "Multidisco asistido y antirrebote" },
        opticas: { faro_del: "Full LED CB 300F (2023–2026)", faro_tras: "Full LED", exclusiones: "Lanzada en 2023 en AR." },
        electricos: { encendido: "ECU PGM-FI + HSTC", estator: "Trifásico", bateria: "12V 6Ah (YTZ6V)", bujia: "NGK SIMR8A9" },
        filtros_cables: { filtro_aire: "Cartucho papel CB 300F", filtro_aceite: "Hiflofiltro HF112", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && /\bCB\b/.test(m.txt) && m.cc === 190,
      nombre: "Honda CB 190R",
      segmento: "Naked 160-200",
      desde: 2016, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70-17 TL", cubierta_tras: "140/70-17 TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas", cilindrada_real: "184,4 cc", cilindro_diametro: "61,0 x 63,0 mm", perno_piston: "14 mm", altura_cilindro: "OEM Honda 190", refrigeracion: "Aire natural", alimentacion: "Inyección PGM-FI" },
        frenos: { delantero: "Disco lobulado 276 mm Nissin", trasero: "Disco lobulado 220 mm Nissin" },
        transmision: { paso: "428H", relacion: "Riffel: Piñón 14Z / Corona 45Z — Cadena 132L", anclaje_corona: "4 bulones", eje_pinon: "20 mm Honda", embrague: "Manual 5 discos" },
        opticas: { faro_del: "Full LED CB 190R", faro_tras: "LED CB 190R", exclusiones: "Lanzada en 2016 en AR." },
        electricos: { encendido: "ECU PGM-FI", estator: "Trifásico", bateria: "12V 6Ah (YTZ6V / YTX7L-BS)", bujia: "NGK CPR8EA-9" },
        filtros_cables: { filtro_aire: "Cartucho papel viscoso CB 190R", filtro_aceite: "Malla + centrífugo", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && m.id === "02245",
      nombre: "Honda XR 190L",
      segmento: "On-Off 150",
      desde: 2017, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "90/90-19 52P TT", cubierta_tras: "110/90-17 60P TT", llanta_del: "19 x 1.85 Rayos", llanta_tras: "17 x 2.15 Rayos", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas (mismo motor CB 190R)", cilindrada_real: "184,4 cc", cilindro_diametro: "61,0 x 63,0 mm", perno_piston: "14 mm", altura_cilindro: "OEM Honda 190", refrigeracion: "Aire natural", alimentacion: "Inyección PGM-FI" },
        frenos: { delantero: "Disco 240 mm Nissin", trasero: "Tambor 130 mm" },
        transmision: { paso: "428H", relacion: "Piñón 16Z / Corona 48Z — Cadena 128L", anclaje_corona: "4 bulones Honda", eje_pinon: "20 mm Honda", embrague: "Manual 5 discos" },
        opticas: { faro_del: "Óptica delantera propia XR 190L (NO comparte con XR 150L)", faro_tras: "Faro trasero XR 190L", exclusiones: "NO mezclar faro delantero con XR 150L (006080012)." },
        electricos: { encendido: "ECU PGM-FI", estator: "Trifásico", bateria: "12V 6Ah (YTZ6V)", bujia: "NGK CPR8EA-9" },
        filtros_cables: { filtro_aire: "Cartucho papel XR 190L", filtro_aceite: "Malla + centrífugo", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && /\bXRE\b/.test(m.txt) && m.cc === 300,
      nombre: "Honda XRE 300",
      segmento: "On-Off 250-300",
      specs: {
        rodado: { cubierta_del: "90/90-21 54S TT", cubierta_tras: "120/80-18 62S TT (reemplazo comercial: 130/80-18)", llanta_del: "21 x 1.85 Aluminio rayos", llanta_tras: "18 x 2.15 Aluminio rayos", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 4T DOHC 4 válvulas", cilindrada_real: "291,6 cc", cilindro_diametro: "79,0 x 59,5 mm", perno_piston: "17 mm", altura_cilindro: "OEM XRE 300", refrigeracion: "Aire + radiador de aceite", alimentacion: "Inyección PGM-FI" },
        frenos: { delantero: "Disco 256 mm Nissin (ABS desde 2019)", trasero: "Disco 220 mm Nissin" },
        transmision: { paso: "520 O-ring", relacion: "Riffel: Piñón 13Z / Corona 39Z — Cadena 104L", anclaje_corona: "6 bulones Honda", eje_pinon: "Honda 300", embrague: "Manual 6 discos" },
        opticas: { faro_del: "Halógeno (2012–2018) / Full LED (2019–2024)", faro_tras: "LED", exclusiones: "Corte estético Full LED en 2019." },
        electricos: { encendido: "ECU PGM-FI", estator: "Trifásico", bateria: "12V 6Ah (YTZ7S / YTX7L-BS)", bujia: "NGK SIMR8A9" },
        filtros_cables: { filtro_aire: "Cartucho papel XRE 300", filtro_aceite: "Hiflofiltro HF112", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && /\bPCX\b/.test(m.txt) && m.cc === 150,
      nombre: "Honda PCX 150",
      segmento: "Scooter / Maxiscooter",
      desde: 2015, hasta: 2022, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/80-14 TL (90/90-14 en 1ra gen.)", cubierta_tras: "120/70-14 TL (100/90-14 en 1ra gen.)", llanta_del: "14\" Aleación", llanta_tras: "14\" Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2V eSP CVT", cilindrada_real: "149,3 cc", cilindro_diametro: "57,3 x 57,9 mm", perno_piston: "14 mm", altura_cilindro: "OEM PCX 150", refrigeracion: "Líquida", alimentacion: "Inyección PGM-FI" },
        frenos: { delantero: "Disco 220 mm CBS", trasero: "Tambor 130 mm" },
        transmision: { paso: "Correa CVT Honda PCX 150", relacion: "Variador automático", anclaje_corona: "No aplica", eje_pinon: "No aplica", embrague: "Automático centrífugo" },
        opticas: { faro_del: "Full LED PCX 150 (corte 2015–2018 vs 2019–2022)", faro_tras: "LED", exclusiones: "Ambas ruedas 14\" (NO mezclar con PCX 160 2023+ que lleva trasera 13\")." },
        electricos: { encendido: "ECU PGM-FI", estator: "ACG", bateria: "12V 6Ah (YTZ7S)", bujia: "NGK CPR7EA-9" },
        filtros_cables: { filtro_aire: "Cartucho papel PCX 150", filtro_aceite: "Malla metálica", cables: "Acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "HONDA" && /\bPCX\b/.test(m.txt) && m.cc === 160,
      nombre: "Honda PCX 160",
      segmento: "Scooter / Maxiscooter",
      desde: 2023, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70-14 TL", cubierta_tras: "130/70-13 TL", llanta_del: "14\" Aleación", llanta_tras: "13\" Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 4 válvulas eSP+ CVT", cilindrada_real: "156,9 cc", cilindro_diametro: "60,0 x 55,5 mm", perno_piston: "14 mm", altura_cilindro: "OEM PCX 160", refrigeracion: "Líquida", alimentacion: "Inyección PGM-FI + HSTC" },
        frenos: { delantero: "Disco 220 mm + ABS", trasero: "Disco 220 mm" },
        transmision: { paso: "Correa CVT Honda PCX 160", relacion: "Variador eSP+", anclaje_corona: "No aplica", eje_pinon: "No aplica", embrague: "Automático centrífugo" },
        opticas: { faro_del: "Full LED PCX 160 (2023–2026)", faro_tras: "LED en X", exclusiones: "Lanzada en 2023 en AR (rueda trasera 13\" con freno a disco)." },
        electricos: { encendido: "ECU PGM-FI + Smart Key", estator: "ACG", bateria: "12V 7Ah (YTZ8V)", bujia: "NGK LMAR8L-9" },
        filtros_cables: { filtro_aire: "Cartucho papel PCX 160", filtro_aceite: "Malla metálica", cables: "Acelerador doble" }
      }
    },

    // ================= YAMAHA (SEPARADAS POR GENERACIÓN) =================
    {
      match: (m) => m.marca === "YAMAHA" && m.id === "01498",
      nombre: "Yamaha FZ 16 (153 cc Carburada)",
      segmento: "Calle 150",
      desde: 2010, hasta: 2015, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/80-17 52P TL", cubierta_tras: "140/60R17 63P TL", llanta_del: "17 x 2.50 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas", cilindrada_real: "153 cc", cilindro_diametro: "58,0 x 57,9 mm", perno_piston: "14 mm", altura_cilindro: "OEM FZ16 153", refrigeracion: "Aire natural", alimentacion: "Carburador Mikuni BS26" },
        frenos: { delantero: "Disco 267 mm ByBre", trasero: "Tambor 130 mm" },
        transmision: { paso: "428H", relacion: "Riffel: Piñón 14Z / Corona 40Z — Cadena 132L", anclaje_corona: "4 bulones Yamaha", eje_pinon: "Yamaha FZ", embrague: "Manual 5 discos" },
        opticas: { faro_del: "Óptica halógena H4 FZ16 (2010–2015)", faro_tras: "Faro trasero FZ16", exclusiones: "Discontinuada en 2015; NO mezclar cilindro 58 mm ni corona 40Z con FZ FI 2.0 (57,3 mm / 41Z)." },
        electricos: { encendido: "CDI CC Yamaha FZ16", estator: "Monofásico", bateria: "12V 5Ah (YB5L-B / YTX5L-BS)", bujia: "NGK CPR8EA-9 (Iridium: CPR8EAIX-9)" },
        filtros_cables: { filtro_aire: "Cartucho papel FZ16", filtro_aceite: "Hiflofiltro HF540 / HF141", cables: "Embrague + acelerador" }
      }
    },
    {
      match: (m) => m.marca === "YAMAHA" && /\bFZ\b/.test(m.txt) && m.id !== "01498" && m.cc >= 149 && m.cc <= 160,
      nombre: "Yamaha FZ FI 2.0 / FZ-S FI (149 cc Inyección)",
      segmento: "Calle 150",
      desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/80-17 52P TL", cubierta_tras: "140/60R17 63P TL", llanta_del: "17 x 2.50 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas BlueCore", cilindrada_real: "149 cc", cilindro_diametro: "57,3 x 57,9 mm", perno_piston: "14 mm", altura_cilindro: "OEM FZ FI 149", refrigeracion: "Aire natural", alimentacion: "Inyección electrónica FI" },
        frenos: { delantero: "Disco 267–282 mm ByBre (ABS en V3/V4)", trasero: "Tambor 130 mm (2.0) / Disco 220 mm (FZ-S Disco / V3 / V4)" },
        transmision: { paso: "428H", relacion: "Riffel: Piñón 14Z / Corona 41Z — Cadena 132L/136L", anclaje_corona: "4 bulones Yamaha", eje_pinon: "Yamaha FZ", embrague: "Manual multidisco" },
        opticas: { faro_del: "Halógeno H4 (2.0 2015–2022) / Full LED (V3/V4 2021+)", faro_tras: "Propio FZ FI", exclusiones: "Lanzada en 2015 en AR (reemplazó a FZ16 carburada)." },
        electricos: { encendido: "ECU FI Yamaha", estator: "Monofásico/Trifásico", bateria: "12V 5Ah (YTZ5S / YTX5L-BS)", bujia: "NGK CPR8EA-9 (Iridium: CPR8EAIX-9)" },
        filtros_cables: { filtro_aire: "Cartucho papel FZ FI (distinto a FZ16)", filtro_aceite: "Hiflofiltro HF540 / HF141", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "YAMAHA" && /\bFZ25\b/.test(m.txt),
      nombre: "Yamaha FZ 25 (250 BlueCore)",
      segmento: "Naked 250-500",
      desde: 2018, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/80-17 TL", cubierta_tras: "140/70-17 TL", llanta_del: "17 x 2.50 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas", cilindrada_real: "249 cc", cilindro_diametro: "74,0 x 58,0 mm", perno_piston: "17 mm", altura_cilindro: "OEM Yamaha 250", refrigeracion: "Aire + radiador de aceite", alimentacion: "Inyección electrónica FI" },
        frenos: { delantero: "Disco 282 mm (ABS desde 2020)", trasero: "Disco 220 mm" },
        transmision: { paso: "428H / 520", relacion: "Piñón 15Z / Corona 46Z", anclaje_corona: "6 bulones Yamaha", eje_pinon: "Yamaha 250", embrague: "Manual multidisco" },
        opticas: { faro_del: "Full LED FZ25 (rediseño bi-funcional LED en 2021+)", faro_tras: "LED", exclusiones: "Lanzada en 2018 en AR." },
        electricos: { encendido: "ECU electrónica", estator: "Trifásico", bateria: "12V 6Ah (YTZ6V / YTX7L-BS)", bujia: "NGK DR8EA (Iridium: DR8EIX)" },
        filtros_cables: { filtro_aire: "Cartucho papel FZ25", filtro_aceite: "Hiflofiltro HF540", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "YAMAHA" && /\bMT\b/.test(m.txt) && m.cc >= 300 && m.cc <= 330,
      nombre: "Yamaha MT-03 (321 cc Bicilíndrica)",
      segmento: "Naked 250-500",
      desde: 2016, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 54H TL", cubierta_tras: "140/70R17 66H TL", llanta_del: "17 x 2.75 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas", cilindrada_real: "321 cc", cilindro_diametro: "68,0 x 44,1 mm (x2)", perno_piston: "OEM Yamaha", altura_cilindro: "Bloque DiASil", refrigeracion: "Líquida", alimentacion: "Inyección electrónica FI" },
        frenos: { delantero: "Disco 298 mm + ABS", trasero: "Disco 220 mm + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Riffel: Piñón 14Z / Corona 43Z — Cadena 112L", anclaje_corona: "6 bulones", eje_pinon: "Yamaha 321", embrague: "Manual multidisco" },
        opticas: { faro_del: "Halógeno H4 (2016–2019) / Proyector Full LED (2020–2026)", faro_tras: "LED", exclusiones: "NO confundir con la vieja MT-03 660 monocilíndrica (2006–2014) ni carenados de YZF-R3." },
        electricos: { encendido: "ECU FI", estator: "Trifásico", bateria: "12V 7Ah (YTZ8V / YTX7L-BS)", bujia: "NGK LMAR8G (x2)" },
        filtros_cables: { filtro_aire: "Cartucho papel MT-03", filtro_aceite: "Hiflofiltro HF204 (roscado)", cables: "Embrague + acelerador doble" }
      }
    },
    {
      match: (m) => m.marca === "YAMAHA" && /\bR3\b/.test(m.txt) && m.cc >= 300 && m.cc <= 330,
      nombre: "Yamaha YZF-R3",
      segmento: "Deportiva / Pista",
      desde: 2015, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 54H TL", cubierta_tras: "140/70R17 66H TL", llanta_del: "17 x 2.75 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Bicilíndrico paralelo 4T DOHC 8 válvulas", cilindrada_real: "321 cc", cilindro_diametro: "68,0 x 44,1 mm (x2)", perno_piston: "OEM Yamaha", altura_cilindro: "Bloque DiASil", refrigeracion: "Líquida", alimentacion: "Inyección electrónica FI" },
        frenos: { delantero: "Disco 298 mm + ABS", trasero: "Disco 220 mm + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Riffel: Piñón 14Z / Corona 43Z — Cadena 112L", anclaje_corona: "6 bulones", eje_pinon: "Yamaha 321", embrague: "Manual multidisco" },
        opticas: { faro_del: "Doble óptica H7 (2015–2018) / Doble Full LED + horquilla USD (2019–2026)", faro_tras: "LED", exclusiones: "Carenado y ópticas distintos entre 2015–2018 y 2019+." },
        electricos: { encendido: "ECU FI", estator: "Trifásico", bateria: "12V 7Ah (YTZ8V / YTX7L-BS)", bujia: "NGK LMAR8G (x2)" },
        filtros_cables: { filtro_aire: "Cartucho papel R3", filtro_aceite: "Hiflofiltro HF204", cables: "Embrague + acelerador doble" }
      }
    },

    // ================= KTM (SEPARADAS DUKE / RC / ADVENTURE) =================
    {
      match: (m) => m.marca === "KTM" && m.id === "00986",
      nombre: "KTM 390 Duke",
      segmento: "Naked 250-500",
      desde: 2014, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 TL", cubierta_tras: "150/60R17 TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T DOHC 4 válvulas", cilindrada_real: "373,2 cc (399 cc en Gen3 2024+)", cilindro_diametro: "89,0 x 60,0 mm", perno_piston: "19 mm", altura_cilindro: "OEM KTM 390", refrigeracion: "Líquida", alimentacion: "Inyección Bosch FI" },
        frenos: { delantero: "Disco 300 mm (Gen1) / 320 mm ByBre + ABS (Gen2/3)", trasero: "Disco 230/240 mm ByBre + ABS" },
        transmision: { paso: "520 X-ring", relacion: "Piñón 15Z / Corona 45Z — Cadena 118L", anclaje_corona: "6 bulones KTM", eje_pinon: "KTM 390", embrague: "Multidisco antirrebote" },
        opticas: { faro_del: "Halógeno H4 (2014–2016) / Full LED partido (2017–2026)", faro_tras: "LED", exclusiones: "3 generaciones: 2014–2016, 2017–2023 y 2024+ (399 cc)." },
        electricos: { encendido: "ECU Bosch", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK LKAR8A-9" },
        filtros_cables: { filtro_aire: "Cartucho papel Duke 390", filtro_aceite: "Hiflofiltro HF155", cables: "Embrague (Ride-by-Wire desde 2017)" }
      }
    },
    {
      match: (m) => m.marca === "KTM" && m.id === "02405",
      nombre: "KTM RC 390",
      segmento: "Deportiva / Pista",
      desde: 2015, hasta: 2024, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70R17 TL", cubierta_tras: "150/60R17 TL", llanta_del: "17 x 3.00 Aleación", llanta_tras: "17 x 4.00 Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T DOHC 4 válvulas", cilindrada_real: "373,2 cc", cilindro_diametro: "89,0 x 60,0 mm", perno_piston: "19 mm", altura_cilindro: "OEM KTM 390", refrigeracion: "Líquida", alimentacion: "Inyección Bosch FI" },
        frenos: { delantero: "Disco 300/320 mm ByBre + ABS", trasero: "Disco 230 mm ByBre + ABS" },
        transmision: { paso: "520 X-ring", relacion: "Piñón 15Z / Corona 45Z — Cadena 118L", anclaje_corona: "6 bulones KTM", eje_pinon: "KTM 390", embrague: "Multidisco antirrebote" },
        opticas: { faro_del: "Doble proyector lupa (2015–2021) / Faro único LED (Gen2 2022+)", faro_tras: "LED", exclusiones: "Debutó en 2015; carenada deportiva." },
        electricos: { encendido: "ECU Bosch", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK LKAR8A-9" },
        filtros_cables: { filtro_aire: "Cartucho papel KTM 390", filtro_aceite: "Hiflofiltro HF155", cables: "Embrague" }
      }
    },
    {
      match: (m) => m.marca === "KTM" && m.id === "02352",
      nombre: "KTM 390 Adventure",
      segmento: "Trail / Adventure",
      desde: 2020, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/90-19 57V TL", cubierta_tras: "130/80-17 65V TL (reemplazo radial ERP: 140/80R17)", llanta_del: "19 x 2.50 Aleación / Rayos (SW)", llanta_tras: "17 x 3.50 Aleación / Rayos (SW)", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T DOHC 4 válvulas", cilindrada_real: "373,2 cc", cilindro_diametro: "89,0 x 60,0 mm", perno_piston: "19 mm", altura_cilindro: "OEM KTM 390", refrigeracion: "Líquida", alimentacion: "Inyección Bosch Ride-by-Wire" },
        frenos: { delantero: "Disco 320 mm ByBre + ABS en curva", trasero: "Disco 230 mm ByBre + ABS" },
        transmision: { paso: "520 X-ring", relacion: "Piñón 15Z / Corona 45Z — Cadena 118L", anclaje_corona: "6 bulones KTM", eje_pinon: "KTM 390", embrague: "Multidisco antirrebote PASC" },
        opticas: { faro_del: "Full LED 390 Adventure (2020–2026)", faro_tras: "LED", exclusiones: "Debutó mundialmente en 2020 (rueda delantera 19\")." },
        electricos: { encendido: "ECU Bosch", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK LKAR8A-9" },
        filtros_cables: { filtro_aire: "Cartucho específico 390 Adventure", filtro_aceite: "Hiflofiltro HF155", cables: "Embrague + Ride-by-Wire" }
      }
    },

    // ================= ROYAL ENFIELD (SEPARADAS UNA POR UNA) =================
    {
      match: (m) => m.marca === "ROYAL ENFIELD" && m.id === "03609",
      nombre: "Royal Enfield Himalayan 411",
      segmento: "Trail / Adventure",
      desde: 2018, hasta: 2024, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "90/90-21 54H TT", cubierta_tras: "120/90-17 64S TT", llanta_del: "21\" Rayos", llanta_tras: "17\" Rayos", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2V LS410", cilindrada_real: "411 cc", cilindro_diametro: "78,0 x 86,0 mm", perno_piston: "18 mm", altura_cilindro: "OEM LS410", refrigeracion: "Aire + radiador de aceite", alimentacion: "Inyección FI (BS3 2018 carburada)" },
        frenos: { delantero: "Disco 300 mm ByBre + ABS", trasero: "Disco 240 mm ByBre + ABS" },
        transmision: { paso: "525 O-ring", relacion: "Piñón 15Z / Corona 38Z — Cadena 110L", anclaje_corona: "6 bulones RE", eje_pinon: "RE 411", embrague: "Manual multidisco" },
        opticas: { faro_del: "Redondo H4 7\"", faro_tras: "LED", exclusiones: "NO mezclar con Himalayan 452 (2024+, motor Sherpa líquido y trasera 140/80R17)." },
        electricos: { encendido: "ECU FI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR8E" },
        filtros_cables: { filtro_aire: "Cartucho cilíndrico Himalayan 411", filtro_aceite: "Hiflofiltro HF510", cables: "Embrague + acelerador" }
      }
    },
    {
      match: (m) => m.marca === "ROYAL ENFIELD" && m.id === "03692",
      nombre: "Royal Enfield Scram 411",
      segmento: "Trail / Adventure",
      desde: 2022, hasta: 2024, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/90-19 57S TT", cubierta_tras: "120/90-17 64S TT", llanta_del: "19\" Rayos", llanta_tras: "17\" Rayos", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2V LS410", cilindrada_real: "411 cc", cilindro_diametro: "78,0 x 86,0 mm", perno_piston: "18 mm", altura_cilindro: "OEM LS410", refrigeracion: "Aire + radiador de aceite", alimentacion: "Inyección electrónica FI" },
        frenos: { delantero: "Disco 300 mm ByBre + ABS", trasero: "Disco 240 mm ByBre + ABS" },
        transmision: { paso: "525 O-ring", relacion: "Piñón 15Z / Corona 38Z — Cadena 110L", anclaje_corona: "6 bulones RE", eje_pinon: "RE 411", embrague: "Manual multidisco" },
        opticas: { faro_del: "Redondo H4 7\" con careta Scram", faro_tras: "LED", exclusiones: "Lanzada en 2022; rueda delantera 19\" (Himalayan 411 lleva 21\")." },
        electricos: { encendido: "ECU FI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR8E" },
        filtros_cables: { filtro_aire: "Cartucho LS410", filtro_aceite: "Hiflofiltro HF510", cables: "Embrague + acelerador" }
      }
    },
    {
      match: (m) => m.marca === "ROYAL ENFIELD" && m.id === "03687",
      nombre: "Royal Enfield Meteor 350",
      segmento: "Custom / Chopper",
      desde: 2021, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "100/90-19 57P TL", cubierta_tras: "140/70-17 66P TL", llanta_del: "19\" Aleación", llanta_tras: "17\" Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2V Serie J", cilindrada_real: "349 cc", cilindro_diametro: "72,0 x 85,8 mm", perno_piston: "17 mm", altura_cilindro: "OEM Serie J", refrigeracion: "Aire + aceite", alimentacion: "Inyección FI" },
        frenos: { delantero: "Disco 300 mm ByBre + ABS", trasero: "Disco 270 mm ByBre + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 15Z / Corona 42Z", anclaje_corona: "6 bulones RE", eje_pinon: "Serie J", embrague: "Manual multidisco" },
        opticas: { faro_del: "Redondo H4 con anillo DRL LED", faro_tras: "Redondo LED", exclusiones: "Lanzada en 2021 en AR." },
        electricos: { encendido: "ECU FI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR7E" },
        filtros_cables: { filtro_aire: "Cartucho Serie J", filtro_aceite: "Cartucho OEM Serie J / HF510", cables: "Embrague + acelerador" }
      }
    },
    {
      match: (m) => m.marca === "ROYAL ENFIELD" && m.id === "03689",
      nombre: "Royal Enfield Hunter 350 (HNTR)",
      segmento: "Naked 250-500",
      desde: 2023, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "110/70-17 54P TL", cubierta_tras: "140/70-17 66P TL", llanta_del: "17\" Aleación", llanta_tras: "17\" Aleación", montaje: "Uso sin cámara (TL)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2V Serie J", cilindrada_real: "349 cc", cilindro_diametro: "72,0 x 85,8 mm", perno_piston: "17 mm", altura_cilindro: "OEM Serie J", refrigeracion: "Aire + aceite", alimentacion: "Inyección FI" },
        frenos: { delantero: "Disco 300 mm ByBre + ABS", trasero: "Disco 270 mm ByBre + ABS" },
        transmision: { paso: "520 O-ring", relacion: "Piñón 15Z / Corona 42Z", anclaje_corona: "6 bulones RE", eje_pinon: "Serie J", embrague: "Manual multidisco" },
        opticas: { faro_del: "Redondo H4", faro_tras: "Redondo LED", exclusiones: "Lanzada en 2023 en AR; ambas ruedas 17\"." },
        electricos: { encendido: "ECU FI", estator: "Trifásico", bateria: "12V 8Ah (YTX9-BS)", bujia: "NGK CR7E" },
        filtros_cables: { filtro_aire: "Cartucho Serie J", filtro_aceite: "Cartucho OEM Serie J", cables: "Embrague + acelerador" }
      }
    },

    // ================= SUZUKI (SEPARADAS GN / EN / AX / GIXXER) =================
    {
      match: (m) => m.marca === "SUZUKI" && /\bAX\b/.test(m.txt) && m.cc === 100,
      nombre: "Suzuki AX 100 (2 Tiempos)",
      segmento: "Calle 125",
      desde: 1995, hasta: 2024, estado: "discontinuada", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "2.50-18 TT", cubierta_tras: "2.75-18 TT", llanta_del: "18 x 1.40 Rayos", llanta_tras: "18 x 1.60 Rayos", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 2 Tiempos con Autolube", cilindrada_real: "98 cc", cilindro_diametro: "50,0 x 50,0 mm", perno_piston: "14 mm", altura_cilindro: "OEM AX 100", refrigeracion: "Aire natural", alimentacion: "Carburador Mikuni VM20" },
        frenos: { delantero: "Tambor 110 mm", trasero: "Tambor 110 mm" },
        transmision: { paso: "428", relacion: "Piñón 14Z / Corona 42Z — Cadena 112L", anclaje_corona: "4 bulones", eje_pinon: "AX 100", embrague: "Manual 4 discos" },
        opticas: { faro_del: "Redondo 6V original", faro_tras: "AX 100 6V", exclusiones: "Sistema eléctrico original 6V." },
        electricos: { encendido: "CDI 6V Suzuki AX 100", estator: "Volante 6V", bateria: "6V 4Ah (6N4-2A)", bujia: "NGK B7ES (Iridium: BR7EIX)" },
        filtros_cables: { filtro_aire: "Espuma bajo asiento", filtro_aceite: "No lleva (2T)", cables: "Acelerador doble (carburador + Autolube), embrague, freno" }
      }
    },
    {
      match: (m) => m.marca === "SUZUKI" && /\bGN\b/.test(m.txt) && m.cc === 125,
      nombre: "Suzuki GN 125F",
      segmento: "Custom / Chopper",
      desde: 2007, hasta: 2026, estado: "vigente", certeza: "C2",
      specs: {
        rodado: { cubierta_del: "2.75-18 TT", cubierta_tras: "3.50-16 TT", llanta_del: "18\" Aleación", llanta_tras: "16\" Aleación", montaje: "Uso con cámara (TT)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas", cilindrada_real: "124 cc", cilindro_diametro: "57,0 x 48,8 mm", perno_piston: "14 mm", altura_cilindro: "OEM GN 125", refrigeracion: "Aire natural", alimentacion: "Carburador Mikuni BS26" },
        frenos: { delantero: "Disco 220 mm", trasero: "Tambor 130 mm" },
        transmision: { paso: "428H", relacion: "Piñón 14Z / Corona 43Z — Cadena 116L", anclaje_corona: "4 bulones", eje_pinon: "Suzuki 125", embrague: "Manual 5 discos" },
        opticas: { faro_del: "Redondo cromado H4", faro_tras: "Custom GN 125", exclusiones: "Trasera 16\"." },
        electricos: { encendido: "CDI CC", estator: "Trifásico", bateria: "12V 7Ah (YB7-A)", bujia: "NGK DR8EA (Iridium: DR8EIX)" },
        filtros_cables: { filtro_aire: "Espuma GN 125", filtro_aceite: "Hiflofiltro HF131", cables: "Embrague, acelerador y velocímetro" }
      }
    },
    {
      match: (m) => m.marca === "SUZUKI" && /\bEN\b/.test(m.txt) && m.cc === 125,
      nombre: "Suzuki EN 125 2A / HU",
      segmento: "Calle 125",
      specs: {
        rodado: { cubierta_del: "2.75-18 TL", cubierta_tras: "90/90-18 TL", llanta_del: "18\" Aleación/Rayos", llanta_tras: "18\" Aleación/Rayos", montaje: "TL (2A) / TT (HU)" },
        motor: { arquitectura: "Monocilíndrico 4T SOHC 2 válvulas", cilindrada_real: "124 cc", cilindro_diametro: "57,0 x 48,8 mm", perno_piston: "14 mm", altura_cilindro: "OEM EN 125", refrigeracion: "Aire natural", alimentacion: "Carburador Mikuni BS26" },
        frenos: { delantero: "Disco 240 mm (2A) / Tambor (HU)", trasero: "Tambor 130 mm" },
        transmision: { paso: "428H", relacion: "Piñón 14Z / Corona 45Z — Cadena 118L", anclaje_corona: "4 bulones", eje_pinon: "Suzuki 125", embrague: "Manual 5 discos" },
        opticas: { faro_del: "Redondo H4", faro_tras: "Calle EN 125", exclusiones: "Trasera 18\" (distinta a GN 125)." },
        electricos: { encendido: "CDI CC", estator: "Trifásico", bateria: "12V 7Ah (YB7-A)", bujia: "NGK DR8EA (Iridium: DR8EIX)" },
        filtros_cables: { filtro_aire: "Cartucho EN 125", filtro_aceite: "Hiflofiltro HF131", cables: "Embrague, acelerador y velocímetro" }
      }
    }
  ];

  window.buscarFichaEspecifica = function buscarFichaEspecifica(m) {
    const ctx = {
      id: m.id,
      marca: (m.marca || "").toUpperCase(),
      txt: `${m.marca || ""} ${m.modelo || ""} ${m.version || ""}`.toUpperCase(),
      cc: Number(m.cc) || 0,
      motor: (m.motor || "4T").toUpperCase()
    };
    for (const rule of MODELOS_CATALOGO) {
      if (rule.match(ctx)) return rule;
    }
    return null;
  };
})();
