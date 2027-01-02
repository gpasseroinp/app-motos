# Limpia 100% de textos de plantillas genericas en las 4.108 motos
# y re-enriquece campos vacios SOLO con datos reales:
#   1) Caract patent (Patentamientos.xlsx)
#   2) Resultados.xlsx + Resultados atributos.xlsx (atributos reales del ERP)
#   3) Evolucion por generaciones/anos en motos clave del mercado AR

$ErrorActionPreference = 'Stop'
$baseDir      = 'c:\Users\gpassero\Desktop\intercap\app-motos'
$rootDir      = 'c:\Users\gpassero\Desktop\intercap'
$motosJson    = Join-Path $baseDir 'data\motos.json'
$motosBundle  = Join-Path $baseDir 'data\motos.bundle.js'
$patXlsx      = Join-Path $baseDir 'Catalogacion-20261230T110222Z-1-001\Catalogacion\Patentamientos.xlsx'
$resXlsx      = Join-Path $rootDir 'Resultados.xlsx'
$atriXlsx     = Join-Path $rootDir 'Resultados atributos.xlsx'

$code = @'
using System;
using System.IO;
using System.IO.Compression;
using System.Xml;
using System.Text;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Globalization;
using System.Web.Script.Serialization;

public class CleanAndEnrich {
    static int ColIndex(string cellRef) {
        int col = 0;
        foreach (char c in cellRef) {
            if (c >= 'A' && c <= 'Z') col = col * 26 + (c - 'A' + 1);
            else break;
        }
        return col - 1;
    }

    static string Norm(string s) {
        if (string.IsNullOrWhiteSpace(s)) return "";
        return Regex.Replace(s.Trim().ToUpperInvariant(), @"\s+", " ");
    }

    static string NormKey(string s) {
        if (string.IsNullOrWhiteSpace(s)) return "";
        string formD = s.Trim().ToUpperInvariant().Normalize(NormalizationForm.FormD);
        var sb = new StringBuilder();
        foreach (char c in formD) {
            var cat = CharUnicodeInfo.GetUnicodeCategory(c);
            if (cat != UnicodeCategory.NonSpacingMark) {
                if (char.IsLetterOrDigit(c)) sb.Append(c);
                else if (c == ' ' || c == '-' || c == '/' || c == '.') sb.Append(' ');
            }
        }
        return Regex.Replace(sb.ToString(), @"\s+", " ").Trim();
    }

    static string PadId(string raw) {
        if (string.IsNullOrWhiteSpace(raw)) return "";
        raw = raw.Trim();
        int n;
        if (int.TryParse(raw, out n) && n > 0) return n.ToString("D5");
        return raw;
    }

    static List<string> LoadSharedStrings(ZipArchive zip) {
        var ss = new List<string>();
        var entry = zip.GetEntry("xl/sharedStrings.xml");
        if (entry == null) return ss;
        using (var s = entry.Open())
        using (var r = XmlReader.Create(s)) {
            while (r.Read()) {
                if (r.NodeType == XmlNodeType.Element && r.LocalName == "si") {
                    var sb = new StringBuilder();
                    using (var sub = r.ReadSubtree()) {
                        while (sub.Read()) {
                            if (sub.NodeType == XmlNodeType.Element && sub.LocalName == "t") sb.Append(sub.ReadElementContentAsString());
                        }
                    }
                    ss.Add(sb.ToString());
                }
            }
        }
        return ss;
    }

    static Dictionary<string, string> GetSheetPaths(ZipArchive zip) {
        var wb = new XmlDocument(); using (var s = zip.GetEntry("xl/workbook.xml").Open()) wb.Load(s);
        var rels = new XmlDocument(); using (var s = zip.GetEntry("xl/_rels/workbook.xml.rels").Open()) rels.Load(s);
        var relMap = new Dictionary<string, string>();
        foreach (XmlNode n in rels.GetElementsByTagName("Relationship")) relMap[n.Attributes["Id"].Value] = n.Attributes["Target"].Value;
        var map = new Dictionary<string, string>();
        foreach (XmlNode sh in wb.GetElementsByTagName("sheet")) {
            string name = sh.Attributes["name"].Value;
            string rid = sh.Attributes["r:id"].Value;
            string target = relMap[rid].TrimStart('/');
            if (!target.StartsWith("xl/")) target = "xl/" + target;
            map[name] = target;
        }
        return map;
    }

    static void IterateSheet(ZipArchive zip, string path, List<string> ss, Action<int, Dictionary<int, string>> onRow) {
        var entry = zip.GetEntry(path);
        if (entry == null) return;
        int rowIdx = 0;
        using (var s = entry.Open())
        using (var r = XmlReader.Create(s)) {
            while (r.Read()) {
                if (r.NodeType == XmlNodeType.Element && r.LocalName == "row") {
                    rowIdx++;
                    var row = new Dictionary<int, string>();
                    using (var sub = r.ReadSubtree()) {
                        while (sub.Read()) {
                            if (sub.NodeType == XmlNodeType.Element && sub.LocalName == "c") {
                                int col = ColIndex(sub.GetAttribute("r") ?? "");
                                string t = sub.GetAttribute("t");
                                string v = "";
                                using (var cs = sub.ReadSubtree()) {
                                    while (cs.Read()) {
                                        if (cs.NodeType == XmlNodeType.Element && (cs.LocalName == "v" || cs.LocalName == "t")) { v = cs.ReadElementContentAsString(); break; }
                                    }
                                }
                                int idx;
                                if (t == "s" && int.TryParse(v, out idx) && idx >= 0 && idx < ss.Count) v = ss[idx];
                                if (!string.IsNullOrEmpty(v)) row[col] = v;
                            }
                        }
                    }
                    onRow(rowIdx, row);
                }
            }
        }
    }

    static string Get(Dictionary<int, string> row, int col) {
        string v;
        return row.TryGetValue(col, out v) ? v.Trim() : "";
    }

    static bool IsEmpty(object v) {
        if (v == null) return true;
        string s = Convert.ToString(v).Trim();
        return string.IsNullOrEmpty(s) || s == "-" || s == "—";
    }

    static Dictionary<string, object> EmptySpecs(int cc, string motor) {
        return new Dictionary<string, object> {
            { "rodado", new Dictionary<string, object> { { "cubierta_del", "" }, { "cubierta_tras", "" }, { "llanta_del", "" }, { "llanta_tras", "" }, { "montaje", "" } } },
            { "motor", new Dictionary<string, object> { { "arquitectura", "" }, { "cilindrada_real", cc > 0 ? cc + " cc (" + motor + ")" : "" }, { "cilindro_diametro", "" }, { "perno_piston", "" }, { "altura_cilindro", "" }, { "refrigeracion", "" }, { "alimentacion", "" } } },
            { "frenos", new Dictionary<string, object> { { "delantero", "" }, { "trasero", "" } } },
            { "transmision", new Dictionary<string, object> { { "paso", "" }, { "relacion", "" }, { "anclaje_corona", "" }, { "eje_pinon", "" }, { "embrague", "" } } },
            { "opticas", new Dictionary<string, object> { { "faro_del", "" }, { "faro_tras", "" }, { "exclusiones", "" } } },
            { "electricos", new Dictionary<string, object> { { "encendido", "" }, { "estator", "" }, { "bateria", "" }, { "bujia", "" } } },
            { "filtros", new Dictionary<string, object> { { "filtro_aire", "" }, { "filtro_aceite", "" }, { "cables", "" } } }
        };
    }

    static bool IsGenericAuditedValue(string val) {
        if (string.IsNullOrWhiteSpace(val)) return false;
        string[] bad = new string[] {
            "Específico OEM", "Específica OEM", "Bloque integrado OEM",
            "62–89 mm", "según configuración", "según modelo", "según marca",
            "Bicilíndrico / Tricilíndrico / Tetracilíndrico",
            "varía por marca", "Piezas exclusivas por año/generación",
            "Matrices exclusivas por modelo", "Específico por marca", "Específica por marca",
            "Propio de cada modelo/generación", "Cartucho específico por modelo",
            "5 o 6 bulones", "Trifásico alta potencia", "HF204 / HF303 / HF138",
            "CR9EIA-9 / LMAR9E-J", "YTZ10S / YTX12-BS / YTX14-BS",
            "110/70-17 (o 110/70R17)", "140/70-17 o 150/60R17",
            "120/70ZR17 (58W) Radial TL", "180/55ZR17 (73W) o 190/50ZR17",
            "100/80-17 TL (NS 200) / 90/90-17 TL (NS 160)",
            "130/70-17 TL (NS 200) / 120/80-17 TL (NS 160)",
            "2.75-18 (YBR) / 80/100-18 (CB 125F)",
            "54,0 mm (YBR) / 52,4 mm (CB 125F)",
            "15 mm (YBR) / 13 mm (CB 125F)",
            "YBR: 14/43 x 118L | CB 125F",
            "CR6HSA / CR7HSA (YBR) | CPR7EA-9 (CB 125F)",
            "YBR 125 clásica (hasta 2017/18)",
            "90/90-17 o 100/80-17 TL (80/100-18 en calle clásica)",
            "110/80-17 o 130/70-17 TL (100/90-18 en calle clásica)",
            "63,5–65,5 mm (200) / 70–73 mm (250)",
            "15 mm (200 chino) / 16–17 mm (250)",
            "428H (200) o 520 / 520H (250)",
            "Piñón 14T–16T / Corona 38T–45T",
            "Disco 260–280 mm (ABS en modelos 2018+)",
            "Disco 290–320 mm (simple o doble) con ABS",
            "Doble disco 300–320 mm pinzas radiales",
            "Disco 240–265 mm + ABS",
            "Disco 220–240 mm con ABS",
            "Disco 220–240 mm o Tambor 130 mm",
            "525 / 530 X-ring reforzada",
            "520 O-ring / X-ring (428H en algunos 250)",
            "12V 7Ah – 10Ah AGM",
            "12V 7Ah / 9Ah (YTX7L-BS / YTX9-BS)",
            "D8EA / CR8E / CPR8EA-9",
            "CR8E / CR9E / LKAR8A-9 / Iridium",
            "Cartucho de papel o metálico roscado (ej. HF112",
            "8–12–18 bobinas", "8-12 bobinas",
            "Óptica delantera naked propia del modelo",
            "Óptica delantera propia del modelo",
            "Óptica delantera exclusiva OEM",
            "Faro trasero propio del modelo",
            "Faro trasero LED propio del modelo",
            "Faro trasero LED OEM"
        };
        foreach (string b in bad) {
            if (val.IndexOf(b, StringComparison.OrdinalIgnoreCase) >= 0) return true;
        }
        return false;
    }

    static Dictionary<string, object> MakeEvo(string anios, string titulo, string cambios, string foto) {
        return new Dictionary<string, object> {
            { "anios", anios },
            { "titulo", titulo },
            { "cambios", cambios },
            { "foto", foto }
        };
    }

    public static void Run(string motosJsonPath, string motosBundlePath, string patXlsx, string resXlsx, string atriXlsx) {
        var ser = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
        var doc = ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(motosJsonPath, Encoding.UTF8));
        var list = (System.Collections.ArrayList)doc["motos"];

        var byId = new Dictionary<string, Dictionary<string, object>>();
        var nameToId = new Dictionary<string, string>();
        var compactToId = new Dictionary<string, string>();

        int refCleaned = 0, audFieldsCleaned = 0;

        Console.WriteLine("1) Limpiando plantillas genericas en las " + list.Count + " motos...");
        foreach (Dictionary<string, object> m in list) {
            string id = Convert.ToString(m["id"]);
            string nivel = Convert.ToString(m["nivel"]);
            int cc = 0; int.TryParse(Convert.ToString(m["cc"]), out cc);
            string motor = Convert.ToString(m["motor"]);
            byId[id] = m;

            string mk = Convert.ToString(m["marca"]);
            string md = Convert.ToString(m["modelo"]);
            string vr = Convert.ToString(m["version"]);
            if (vr == "-") vr = "";
            string ccStr = cc > 0 ? cc.ToString() : "";
            foreach (string k in new string[] {
                NormKey(mk + " " + md),
                NormKey(mk + " " + md + " " + vr),
                NormKey(mk + " " + md + " " + ccStr),
                NormKey(mk + " " + md + " " + ccStr + " " + vr),
                NormKey(mk + " " + md + " " + vr + " " + ccStr)
            }) {
                if (string.IsNullOrEmpty(k)) continue;
                if (!nameToId.ContainsKey(k)) nameToId[k] = id;
                string ck = k.Replace(" ", "");
                if (!compactToId.ContainsKey(ck)) compactToId[ck] = id;
            }

            if (nivel != "auditada") {
                m["specs"] = EmptySpecs(cc, motor);
                refCleaned++;
            } else {
                // Limpiar campos genericos o multi-modelo dentro de auditadas
                var specs = (Dictionary<string, object>)m["specs"];
                foreach (var secKv in specs) {
                    var d = secKv.Value as Dictionary<string, object>;
                    if (d == null) continue;
                    var keys = new List<string>(d.Keys);
                    foreach (string fk in keys) {
                        string val = Convert.ToString(d[fk]);
                        if (IsGenericAuditedValue(val)) {
                            d[fk] = "";
                            audFieldsCleaned++;
                        }
                    }
                }
                // Fijar especificos exactos en Bajaj Rouser NS 200 / NS 200 FI / NS 160 / Yamaha YBR / CB 125F
                if (id == "00019" || id == "01998" || id == "NEW04") {
                    var rod = (Dictionary<string, object>)specs["rodado"];
                    var mot = (Dictionary<string, object>)specs["motor"];
                    var fre = (Dictionary<string, object>)specs["frenos"];
                    var tra = (Dictionary<string, object>)specs["transmision"];
                    var ele = (Dictionary<string, object>)specs["electricos"];
                    rod["cubierta_del"] = "100/80-17 TL";
                    rod["cubierta_tras"] = "130/70-17 TL";
                    rod["llanta_del"] = "17 x 2.50 Aleación";
                    rod["llanta_tras"] = "17 x 3.50 Aleación";
                    mot["arquitectura"] = "Monocilíndrico 4T SOHC 4 válvulas Triple Bujía DTS-i";
                    mot["cilindrada_real"] = "199,5 cc";
                    mot["cilindro_diametro"] = "72,0 × 49,0 mm";
                    mot["perno_piston"] = "17 mm";
                    mot["refrigeracion"] = "Líquida con radiador y electroventilador";
                    mot["alimentacion"] = id == "00019" ? "Carburador UCAL BS29" : "Inyección electrónica Bosch FI";
                    fre["delantero"] = id == "00019" ? "Disco 280 mm ByBre" : "Disco 300 mm ByBre + ABS";
                    fre["trasero"] = "Disco 230 mm ByBre";
                    tra["paso"] = "520H con O-ring (NO compatible con 428H de NS 160)";
                    tra["relacion"] = "Piñón 14T / Corona 39T — Cadena 520 x 110L";
                    tra["anclaje_corona"] = "6 bulones";
                    ele["bujia"] = "3 bujías: 1 central + 2 laterales";
                } else if (id == "00422") { // Bajaj Rouser NS 160
                    var rod = (Dictionary<string, object>)specs["rodado"];
                    var mot = (Dictionary<string, object>)specs["motor"];
                    var fre = (Dictionary<string, object>)specs["frenos"];
                    var tra = (Dictionary<string, object>)specs["transmision"];
                    var ele = (Dictionary<string, object>)specs["electricos"];
                    rod["cubierta_del"] = "90/90-17 TL";
                    rod["cubierta_tras"] = "120/80-17 TL";
                    rod["llanta_del"] = "17 x 2.15 Aleación";
                    rod["llanta_tras"] = "17 x 3.00 Aleación";
                    mot["arquitectura"] = "Monocilíndrico 4T SOHC 4 válvulas Doble Bujía DTS-i";
                    mot["cilindrada_real"] = "160,3 cc";
                    mot["cilindro_diametro"] = "58,0 × 60,7 mm";
                    mot["perno_piston"] = "14 mm";
                    mot["refrigeracion"] = "Aire + radiador de aceite";
                    mot["alimentacion"] = "Carburador UCAL BS29";
                    fre["delantero"] = "Disco 240–260 mm ByBre";
                    fre["trasero"] = "Tambor 130 mm (1ra serie) / Disco 230 mm (TD)";
                    tra["paso"] = "428H (NO compatible con 520 de NS 200)";
                    tra["relacion"] = "Piñón 15T / Corona 42T — Cadena 428 x 130L";
                    ele["bujia"] = "2 bujías laterales";
                }
            }
        }
        Console.WriteLine("   Referencias limpiadas: " + refCleaned + " | Campos genericos quitados en auditadas: " + audFieldsCleaned);

        // 2) Enriquecer desde Caract patent (Patentamientos.xlsx)
        Console.WriteLine("2) Enriqueciendo desde Caract patent (Patentamientos.xlsx)...");
        int caractEnriched = 0;
        if (File.Exists(patXlsx)) {
            var concMap = new Dictionary<string, string>();
            using (var zip = ZipFile.OpenRead(patXlsx)) {
                var ss = LoadSharedStrings(zip);
                var sheets = GetSheetPaths(zip);
                if (sheets.ContainsKey("Conciliacion")) {
                    IterateSheet(zip, sheets["Conciliacion"], ss, (rIdx, row) => {
                        if (rIdx == 1) return;
                        string desc = Norm(Get(row, 0));
                        string id = PadId(Get(row, 1));
                        if (desc.Length > 0 && id.Length > 0 && id != "00000") concMap[desc] = id;
                    });
                }
                if (sheets.ContainsKey("Caract patent")) {
                    var colMap = new Dictionary<string, int>();
                    int emptyStreak = 0;
                    IterateSheet(zip, sheets["Caract patent"], ss, (rIdx, row) => {
                        if (emptyStreak > 200) return;
                        if (rIdx == 1) { foreach (var kv in row) colMap[kv.Value.Trim().ToLowerInvariant()] = kv.Key; return; }
                        string desc = Norm(Get(row, 0));
                        if (desc.Length == 0) { emptyStreak++; return; }
                        emptyStreak = 0;

                        string mid = "";
                        string cid;
                        if (concMap.TryGetValue(desc, out cid) && byId.ContainsKey(cid)) mid = cid;
                        else {
                            string nk = NormKey(desc);
                            string ck = nk.Replace(" ", "");
                            if (nameToId.TryGetValue(nk, out cid)) mid = cid;
                            else if (compactToId.TryGetValue(ck, out cid)) mid = cid;
                        }
                        if (string.IsNullOrEmpty(mid) || !byId.ContainsKey(mid)) return;

                        var m = byId[mid];
                        var specs = (Dictionary<string, object>)m["specs"];
                        var rod = (Dictionary<string, object>)specs["rodado"];
                        var mot = (Dictionary<string, object>)specs["motor"];
                        var fre = (Dictionary<string, object>)specs["frenos"];
                        var tra = (Dictionary<string, object>)specs["transmision"];

                        int cDel, cTras, cCam, cPaso, cLar, cComb, cRef, cFDel, cFTras;
                        bool ch = false;
                        if (colMap.TryGetValue("cubierta delantera", out cDel) && !string.IsNullOrEmpty(Get(row, cDel)) && IsEmpty(rod["cubierta_del"])) { rod["cubierta_del"] = Get(row, cDel); ch = true; }
                        if (colMap.TryGetValue("cubierta trasera", out cTras) && !string.IsNullOrEmpty(Get(row, cTras)) && IsEmpty(rod["cubierta_tras"])) { rod["cubierta_tras"] = Get(row, cTras); ch = true; }
                        if ((colMap.TryGetValue("cámaras", out cCam) || colMap.TryGetValue("camaras", out cCam)) && !string.IsNullOrEmpty(Get(row, cCam)) && IsEmpty(rod["montaje"])) { rod["montaje"] = Get(row, cCam); ch = true; }
                        if (colMap.TryGetValue("paso cadena", out cPaso) && !string.IsNullOrEmpty(Get(row, cPaso)) && IsEmpty(tra["paso"])) {
                            string paso = Get(row, cPaso);
                            string lar = colMap.TryGetValue("largo cadena", out cLar) ? Get(row, cLar) : "";
                            tra["paso"] = paso + (!string.IsNullOrEmpty(lar) ? " (" + lar + "L)" : "");
                            ch = true;
                        }
                        if (colMap.TryGetValue("combustible", out cComb) && !string.IsNullOrEmpty(Get(row, cComb)) && IsEmpty(mot["alimentacion"])) { mot["alimentacion"] = Get(row, cComb); ch = true; }
                        if ((colMap.TryGetValue("refrigeración", out cRef) || colMap.TryGetValue("refrigeracion", out cRef)) && !string.IsNullOrEmpty(Get(row, cRef)) && IsEmpty(mot["refrigeracion"])) { mot["refrigeracion"] = Get(row, cRef); ch = true; }
                        if (colMap.TryGetValue("freno delantero", out cFDel) && !string.IsNullOrEmpty(Get(row, cFDel)) && IsEmpty(fre["delantero"])) { fre["delantero"] = Get(row, cFDel); ch = true; }
                        if (colMap.TryGetValue("freno trasero", out cFTras) && !string.IsNullOrEmpty(Get(row, cFTras)) && IsEmpty(fre["trasero"])) { fre["trasero"] = Get(row, cFTras); ch = true; }
                        if (ch) caractEnriched++;
                    });
                }
            }
        }
        Console.WriteLine("   Motos enriquecidas desde Caract patent: " + caractEnriched);

        // 3) Enriquecer desde Resultados.xlsx + Resultados atributos.xlsx (datos reales ERP)
        Console.WriteLine("3) Enriqueciendo desde Resultados.xlsx + Resultados atributos.xlsx...");
        int erpEnriched = 0;
        if (File.Exists(resXlsx) && File.Exists(atriXlsx)) {
            // Cargar atributos clave por Tipo|SKU
            var skuAttrs = new Dictionary<string, Dictionary<string, string>>();
            using (var zip = ZipFile.OpenRead(atriXlsx)) {
                var ss = LoadSharedStrings(zip);
                var sheets = GetSheetPaths(zip);
                string firstSheet = null;
                foreach (var kv in sheets) { firstSheet = kv.Value; break; }
                if (firstSheet != null) {
                    IterateSheet(zip, firstSheet, ss, (rIdx, row) => {
                        if (rIdx == 1) return;
                        string tipo = Get(row, 0);
                        string sku = Get(row, 1);
                        if (tipo.Length == 0 || sku.Length == 0) return;
                        string key = tipo + "|" + sku;
                        string prod = Get(row, 2).ToUpperInvariant();
                        string attrName = Get(row, 4).ToUpperInvariant();
                        string attrVal = Get(row, 5);
                        if (string.IsNullOrEmpty(attrVal) || attrVal == "-" || attrVal == "N/A") return;
                        Dictionary<string, string> d;
                        if (!skuAttrs.TryGetValue(key, out d)) { d = new Dictionary<string, string>(); d["_PROD"] = prod; skuAttrs[key] = d; }
                        if (!d.ContainsKey(attrName)) d[attrName] = attrVal;
                    });
                }
            }

            // Agrupar atributos reales por ID Moto
            var motoVals = new Dictionary<string, Dictionary<string, HashSet<string>>>();
            Action<string, string, string> addVal = (mid, field, val) => {
                if (string.IsNullOrWhiteSpace(val)) return;
                Dictionary<string, HashSet<string>> fd;
                if (!motoVals.TryGetValue(mid, out fd)) { fd = new Dictionary<string, HashSet<string>>(); motoVals[mid] = fd; }
                HashSet<string> hs;
                if (!fd.TryGetValue(field, out hs)) { hs = new HashSet<string>(); fd[field] = hs; }
                if (hs.Count < 3) hs.Add(val.Trim());
            };

            using (var zip = ZipFile.OpenRead(resXlsx)) {
                var ss = LoadSharedStrings(zip);
                var sheets = GetSheetPaths(zip);
                string firstSheet = null;
                foreach (var kv in sheets) { firstSheet = kv.Value; break; }
                if (firstSheet != null) {
                    IterateSheet(zip, firstSheet, ss, (rIdx, row) => {
                        if (rIdx == 1) return;
                        string tipo = Get(row, 0);
                        string sku = Get(row, 1);
                        string mid = PadId(Get(row, 2));
                        if (!byId.ContainsKey(mid)) return;
                        Dictionary<string, string> d;
                        if (!skuAttrs.TryGetValue(tipo + "|" + sku, out d)) return;
                        string prod = d.ContainsKey("_PROD") ? d["_PROD"] : "";

                        if (prod.Contains("CUBIERTA") || prod.Contains("NEUMAT")) {
                            string med = d.ContainsKey("MEDIDA") ? d["MEDIDA"] : "";
                            string pos = d.ContainsKey("POSICION") ? d["POSICION"].ToUpperInvariant() : (d.ContainsKey("POSICIÓN") ? d["POSICIÓN"].ToUpperInvariant() : "");
                            if (!string.IsNullOrEmpty(med)) {
                                if (pos.Contains("DEL")) addVal(mid, "cubierta_del", med);
                                else if (pos.Contains("TRAS")) addVal(mid, "cubierta_tras", med);
                            }
                        } else if (prod.Contains("BUJIA") || prod.Contains("BUJÍA")) {
                            string mod = d.ContainsKey("MODELO") ? d["MODELO"] : (d.ContainsKey("CODIGO") ? d["CODIGO"] : "");
                            if (!string.IsNullOrEmpty(mod)) addVal(mid, "bujia", mod);
                        } else if (prod.Contains("BATERIA") || prod.Contains("BATERÍA")) {
                            string mod = d.ContainsKey("MODELO") ? d["MODELO"] : (d.ContainsKey("CODIGO") ? d["CODIGO"] : "");
                            if (!string.IsNullOrEmpty(mod)) addVal(mid, "bateria", mod);
                        } else if (prod.Contains("CADENA") || prod.Contains("TRANSMISION") || prod.Contains("TRANSMISIÓN")) {
                            string paso = d.ContainsKey("PASO") ? d["PASO"] : "";
                            if (!string.IsNullOrEmpty(paso)) addVal(mid, "paso", paso);
                        }
                    });
                }
            }

            foreach (var kv in motoVals) {
                var m = byId[kv.Key];
                var specs = (Dictionary<string, object>)m["specs"];
                var rod = (Dictionary<string, object>)specs["rodado"];
                var ele = (Dictionary<string, object>)specs["electricos"];
                var tra = (Dictionary<string, object>)specs["transmision"];
                bool ch = false;
                if (kv.Value.ContainsKey("cubierta_del") && IsEmpty(rod["cubierta_del"])) { rod["cubierta_del"] = string.Join(" / ", kv.Value["cubierta_del"]) + " (ref. ERP)"; ch = true; }
                if (kv.Value.ContainsKey("cubierta_tras") && IsEmpty(rod["cubierta_tras"])) { rod["cubierta_tras"] = string.Join(" / ", kv.Value["cubierta_tras"]) + " (ref. ERP)"; ch = true; }
                if (kv.Value.ContainsKey("bujia") && IsEmpty(ele["bujia"])) { ele["bujia"] = string.Join(" / ", kv.Value["bujia"]) + " (ref. ERP)"; ch = true; }
                if (kv.Value.ContainsKey("bateria") && IsEmpty(ele["bateria"])) { ele["bateria"] = string.Join(" / ", kv.Value["bateria"]) + " (ref. ERP)"; ch = true; }
                if (kv.Value.ContainsKey("paso") && IsEmpty(tra["paso"])) { tra["paso"] = string.Join(" / ", kv.Value["paso"]) + " (ref. ERP)"; ch = true; }
                if (ch) erpEnriched++;
            }
        }
        Console.WriteLine("   Motos enriquecidas desde ERP (Resultados atributos): " + erpEnriched);

        // 4) Precargar linea de tiempo 'evolucion' en motos clave del mercado argentino
        var evoMap = new Dictionary<string, List<Dictionary<string, object>>> {
            { "00204", new List<Dictionary<string, object>> {
                MakeEvo("2003–2024", "Gilera Smash 110 Clásica", "Faro delantero y trasero halógeno clásico, tablero analógico. Versiones Base (tambor/rayos) y Full (disco/aleación). Motor 107 cc 52,4 mm.", ""),
                MakeEvo("2025–2026", "Gilera Smash 110 Full LED CBS", "Restyling completo: óptica delantera y trasera Full LED, plásticos nuevos, ficha eléctrica distinta y frenos CBS. Mantiene base de motor 110 y rodado.", "")
            }},
            { "02279", new List<Dictionary<string, object>> {
                MakeEvo("2017–2024", "Honda Wave 110S (Base / CD)", "Lanzamiento 110S en AR. Óptica delantera halógena (código 005080054) distinta a NF 100. Versiones Base (tambor) y CD (disco delantero).", ""),
                MakeEvo("2025–2026", "Honda Wave 110S Actualización", "Gráficas nuevas y actualización de tablero/detalles manteniendo base mecánica 109,1 cc, transmisión 420 y rodado 17\"/17\".", "")
            }},
            { "00019", new List<Dictionary<string, object>> {
                MakeEvo("2014–2023", "Bajaj Rouser NS 200 (Halógena)", "Óptica delantera halógena H4, horquilla telescópica convencional, carburador BS29, triple bujía y transmisión 520.", ""),
                MakeEvo("2024–2026", "Bajaj Rouser NS 200 UG (LED + USD)", "Cambio a óptica delantera Full LED, horquilla invertida (USD) y tablero digital Bluetooth. Mantiene faro trasero LED doble franja y motor 199,5 cc.", "")
            }},
            { "01998", new List<Dictionary<string, object>> {
                MakeEvo("2018–2023", "Bajaj Rouser NS 200 FI (Halógena)", "Inyección electrónica Bosch FI + ABS delantero. Óptica delantera halógena clásica compartida con carburada.", ""),
                MakeEvo("2024–2026", "Bajaj Rouser NS 200 FI UG (LED)", "Adopta óptica delantera Full LED, horquilla invertida USD y tablero digital.", "")
            }},
            { "00422", new List<Dictionary<string, object>> {
                MakeEvo("2017–2023", "Bajaj Rouser NS 160 (Halógena)", "Motor 160,3 cc aire/aceite doble bujía y transmisión 428H (no 520). Faro delantero halógeno.", ""),
                MakeEvo("2024–2026", "Bajaj Rouser NS 160 UG (LED)", "Restyling con óptica delantera Full LED y horquilla invertida.", "")
            }},
            { "00547", new List<Dictionary<string, object>> {
                MakeEvo("2015–2024", "Honda XR 150L (1ra Gen Halógena)", "Faro delantero halógeno clásico, carburador, freno delantero a disco sin ABS, tambor trasero.", ""),
                MakeEvo("2025–2026", "Honda XR 150L (Restyling ABS)", "Actualización con ABS delantero, tablero digital y nueva máscara/óptica delantera.", "")
            }},
            { "00553", new List<Dictionary<string, object>> {
                MakeEvo("2001–2022", "Honda XR 250 Tornado (Faro cuadrado)", "Clásica óptica delantera rectangular/cuadrada (2001–2022). Motor 249 cc DOHC 4V, carburador, llantas 21\"/18\".", ""),
                MakeEvo("2023–2025", "Honda XR 250 Tornado (Restyling)", "Actualización de óptica delantera, tablero y faro trasero LED antes del pase a XR 300L Tornado.", "")
            }},
            { "03693", new List<Dictionary<string, object>> {
                MakeEvo("2021–2024", "Honda GLH 150 Gaucha (1ra Gen)", "Inyección electrónica PGM-FI, faro delantero con máscara clásica, tablero analógico/digital.", ""),
                MakeEvo("2025–2026", "Honda GLH 150 (2da Gen)", "Rediseño de tanque, cachas laterales, máscara delantera y asiento.", "")
            }},
            { "02165", new List<Dictionary<string, object>> {
                MakeEvo("2019–2026", "Benelli TRK 502 X (Rayos 19\"/17\")", "Versión trail con llantas de rayos 19\" (110/80-19 TT) y 17\" (150/70-17 TT), escape elevado y mayor despeje. Distinta a TRK 502 base (aleación 17\"/17\").", "")
            }},
            { "01933", new List<Dictionary<string, object>> {
                MakeEvo("2018–2026", "Benelli TRK 502 Base (Aleación 17\"/17\")", "Versión asfáltica con llantas de aleación 17\"/17\" (120/70ZR17 y 160/60ZR17 TL) y pinzas delanteras radiales de 4 pistones.", "")
            }}
        };

        int evoAdded = 0;
        foreach (Dictionary<string, object> m in list) {
            string id = Convert.ToString(m["id"]);
            if (!m.ContainsKey("evolucion") || m["evolucion"] == null) {
                if (evoMap.ContainsKey(id)) { m["evolucion"] = evoMap[id]; evoAdded++; }
                else m["evolucion"] = new List<object>();
            }
        }
        Console.WriteLine("4) Evolucion precargada en " + evoAdded + " motos clave (campo habilitado en las " + list.Count + " motos).");

        doc["version"] = "2.9.0";
        doc["actualizado"] = DateTime.Now.ToString("yyyy-MM-dd");
        string jsonOut = ser.Serialize(doc);
        File.WriteAllText(motosJsonPath, jsonOut, new UTF8Encoding(false));
        File.WriteAllText(motosBundlePath, "window.MOTOS_DATA = " + jsonOut + ";\n", new UTF8Encoding(false));
        Console.WriteLine("OK: motos.json y motos.bundle.js actualizados.");
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.IO.Compression,System.IO.Compression.FileSystem,System.Xml,System.Web.Extensions
[CleanAndEnrich]::Run($motosJson, $motosBundle, $patXlsx, $resXlsx, $atriXlsx)
