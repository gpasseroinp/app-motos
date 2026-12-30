# Sincroniza los IDs nuevos de MODELOS Y AÑOS DE MOTOS 12-26.xlsx (hoja MODELOS MOTOS)
# hacia app-motos/data/motos.json y data/motos.bundle.js sin pisar fichas auditadas.

$ErrorActionPreference = 'Stop'
$xlsxPath        = 'c:\Users\gpassero\Desktop\intercap\MODELOS Y AÑOS DE MOTOS 12-26.xlsx'
$motosJsonPath   = 'c:\Users\gpassero\Desktop\intercap\app-motos\data\motos.json'
$motosBundlePath = 'c:\Users\gpassero\Desktop\intercap\app-motos\data\motos.bundle.js'

$code = @'
using System;
using System.IO;
using System.IO.Compression;
using System.Xml;
using System.Text;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Web.Script.Serialization;

public class ModelSync {
    static int ColIndex(string cellRef) {
        int col = 0;
        foreach (char c in cellRef) {
            if (c >= 'A' && c <= 'Z') col = col * 26 + (c - 'A' + 1);
            else break;
        }
        return col - 1;
    }

    static string InferSegmento(string marca, string modelo, string version, int cc, string motor) {
        string txt = (marca + " " + modelo + " " + version).ToUpperInvariant();
        if (motor == "E" || txt.Contains("ELECTR") || txt.Contains("SUNRA") || txt.Contains("ELPRA")) return "Eléctrica";
        if (txt.Contains("SCOOTER") || txt.Contains("PCX") || txt.Contains("NMAX") || txt.Contains("NM-X") || txt.Contains("STRATO") || txt.Contains("STYLER") || txt.Contains("VESPA") || txt.Contains("ELITE") || txt.Contains("ADV")) return "Scooter";
        if (txt.Contains("TRIAX") || txt.Contains("SKUA") || txt.Contains("XR") || txt.Contains("XTZ") || txt.Contains("TORNADO") || txt.Contains("RALLY") || txt.Contains("ENDURO") || txt.Contains("MT") && txt.Contains("450") || txt.Contains("DS") || txt.Contains("TRK") || txt.Contains("ADVENTURE") || txt.Contains("TRANSALP") || txt.Contains("TENERE")) return "On-Off / Trail";
        if (cc >= 90 && cc <= 125 && (txt.Contains("WAVE") || txt.Contains("CRYPTON") || txt.Contains("SMASH") || txt.Contains("ZB") || txt.Contains("BLITZ") || txt.Contains("ENERGY") || txt.Contains("TRIP") || txt.Contains("OKN") || txt.Contains("TANGO") || txt.Contains("SLALOM") || txt.Contains(" P ") || txt.Contains("BIZ") || txt.Contains("LD"))) return "CUB 110";
        if (cc <= 125) return "Calle 125";
        if (cc <= 165) return "Calle 150";
        if (cc <= 260) return "Calle 200-250";
        if (cc <= 550) return "Naked / Trail 250-500";
        return "Alta Cilindrada 600+";
    }

    public static void Run(string xlsxPath, string motosJsonPath, string motosBundlePath) {
        var ser = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
        var doc = ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(motosJsonPath, Encoding.UTF8));
        var list = (System.Collections.ArrayList)doc["motos"];
        var existing = new Dictionary<string, Dictionary<string, object>>();
        foreach (Dictionary<string, object> m in list) {
            existing[Convert.ToString(m["id"])] = m;
        }

        int added = 0;
        int yearsUpdatedRef = 0;
        var addedSamples = new List<string>();

        using (var zip = ZipFile.OpenRead(xlsxPath)) {
            var ss = new List<string>();
            var sse = zip.GetEntry("xl/sharedStrings.xml");
            if (sse != null) {
                using (var s = sse.Open()) using (var r = XmlReader.Create(s)) {
                    while (r.Read()) if (r.NodeType == XmlNodeType.Element && r.LocalName == "si") {
                        var sb = new StringBuilder();
                        using (var sub = r.ReadSubtree()) while (sub.Read()) if (sub.NodeType == XmlNodeType.Element && sub.LocalName == "t") sb.Append(sub.ReadElementContentAsString());
                        ss.Add(sb.ToString());
                    }
                }
            }
            var wb = new XmlDocument(); using (var s = zip.GetEntry("xl/workbook.xml").Open()) wb.Load(s);
            var rels = new XmlDocument(); using (var s = zip.GetEntry("xl/_rels/workbook.xml.rels").Open()) rels.Load(s);
            var rmap = new Dictionary<string,string>();
            foreach (XmlNode n in rels.GetElementsByTagName("Relationship")) rmap[n.Attributes["Id"].Value] = n.Attributes["Target"].Value;

            foreach (XmlNode sh in wb.GetElementsByTagName("sheet")) {
                if (sh.Attributes["name"].Value != "MODELOS MOTOS") continue;
                string tgt = rmap[sh.Attributes["r:id"].Value].TrimStart('/');
                if (!tgt.StartsWith("xl/")) tgt = "xl/" + tgt;
                using (var s = zip.GetEntry(tgt).Open()) using (var r = XmlReader.Create(s)) {
                    while (r.Read()) if (r.NodeType == XmlNodeType.Element && r.LocalName == "row") {
                        var cols = new Dictionary<int, string>();
                        using (var sub = r.ReadSubtree()) while (sub.Read()) if (sub.NodeType == XmlNodeType.Element && sub.LocalName == "c") {
                            int ci = ColIndex(sub.GetAttribute("r") ?? "");
                            string t = sub.GetAttribute("t");
                            string v = "";
                            using (var cs = sub.ReadSubtree()) while (cs.Read()) if (cs.NodeType == XmlNodeType.Element && (cs.LocalName == "v" || cs.LocalName == "t")) { v = cs.ReadElementContentAsString(); break; }
                            int idx;
                            if (t == "s" && int.TryParse(v, out idx) && idx < ss.Count) v = ss[idx];
                            cols[ci] = v.Trim();
                        }
                        string rawId = cols.ContainsKey(0) ? cols[0] : "";
                        int idn;
                        if (!int.TryParse(rawId, out idn) || idn <= 0 || idn >= 20000) continue;
                        string id = idn.ToString("D5");

                        string mk = (cols.ContainsKey(1) ? cols[1] : "").Trim().ToUpperInvariant();
                        string md = (cols.ContainsKey(2) ? cols[2] : "").Trim().ToUpperInvariant();
                        string vr = (cols.ContainsKey(3) ? cols[3] : "-").Trim().ToUpperInvariant();
                        if (string.IsNullOrEmpty(vr)) vr = "-";
                        int cc = 0;
                        if (cols.ContainsKey(4)) int.TryParse(Regex.Replace(cols[4], @"[^\d]", ""), out cc);
                        string mt = (cols.ContainsKey(5) ? cols[5] : "4T").Trim().ToUpperInvariant();
                        if (string.IsNullOrEmpty(mt)) mt = "4T";

                        int d = 0, h = 0;
                        if (cols.ContainsKey(6)) int.TryParse(cols[6], out d);
                        if (cols.ContainsKey(7)) int.TryParse(cols[7], out h);
                        if (d < 1970 || d > 2030) d = 0;
                        if (h < 1970 || h > 2030) h = 0;

                        if (existing.ContainsKey(id)) {
                            // Si es referencia y le faltaban años, completar desde el Excel
                            var cur = existing[id];
                            if (Convert.ToString(cur["nivel"]) != "auditada" && d > 0 && h > 0) {
                                var an = (Dictionary<string, object>)cur["anios"];
                                if (an["desde"] == null || an["hasta"] == null) {
                                    an["desde"] = d;
                                    an["hasta"] = h;
                                    yearsUpdatedRef++;
                                }
                            }
                            continue;
                        }

                        if (string.IsNullOrEmpty(mk) || string.IsNullOrEmpty(md)) continue;

                        string estado = (d >= 2024) ? "lanzamiento" : ((h >= 2025) ? "vigente" : "discontinuada");
                        string seg = InferSegmento(mk, md, vr, cc, mt);

                        var nueva = new Dictionary<string, object> {
                            { "id", id },
                            { "marca", mk },
                            { "modelo", md },
                            { "version", vr },
                            { "cc", cc },
                            { "motor", mt },
                            { "segmento", seg },
                            { "anios", new Dictionary<string, object> {
                                { "desde", d > 0 ? (object)d : null },
                                { "hasta", h > 0 ? (object)h : null },
                                { "cortes", new List<object>() }
                            }},
                            { "estado", estado },
                            { "nivel", "referencia" },
                            { "certeza", "C2" },
                            { "fuente", "MODELOS Y AÑOS DE MOTOS 12-26.xlsx (DNRPA 2026)" },
                            { "equivalentes", new List<string>() },
                            { "specs", new Dictionary<string, object> {
                                { "rodado", new Dictionary<string, string> { { "cubierta_del", "" }, { "cubierta_tras", "" }, { "llanta_del", "" }, { "llanta_tras", "" }, { "montaje", "" } } },
                                { "motor", new Dictionary<string, string> { { "arquitectura", "" }, { "cilindrada_real", cc > 0 ? cc + " cc (" + mt + ")" : "" }, { "cilindro_diametro", "" }, { "perno_piston", "" }, { "altura_cilindro", "" }, { "refrigeracion", "" }, { "alimentacion", "" } } },
                                { "frenos", new Dictionary<string, string> { { "delantero", "" }, { "trasero", "" } } },
                                { "transmision", new Dictionary<string, string> { { "paso", "" }, { "relacion", "" }, { "anclaje_corona", "" }, { "eje_pinon", "" }, { "embrague", "" } } },
                                { "opticas", new Dictionary<string, string> { { "faro_del", "" }, { "faro_tras", "" }, { "exclusiones", "" } } },
                                { "electricos", new Dictionary<string, string> { { "encendido", "" }, { "estator", "" }, { "bateria", "" }, { "bujia", "" } } },
                                { "filtros", new Dictionary<string, string> { { "filtro_aire", "" }, { "filtro_aceite", "" }, { "cables", "" } } }
                            }},
                            { "notas", "Alta desde MODELOS Y AÑOS DE MOTOS 12-26.xlsx (motos nuevas DNRPA 2026)." }
                        };

                        list.Add(nueva);
                        existing[id] = nueva;
                        added++;
                        if (addedSamples.Count < 15) addedSamples.Add(string.Format("{0} | {1} {2} {3} {4}cc ({5}-{6})", id, mk, md, vr, cc, d, h));
                    }
                }
            }
        }

        doc["version"] = "2.6.0";
        doc["actualizado"] = DateTime.Now.ToString("yyyy-MM-dd");
        string jsonOut = ser.Serialize(doc);
        File.WriteAllText(motosJsonPath, jsonOut, new UTF8Encoding(false));
        File.WriteAllText(motosBundlePath, "window.MOTOS_DATA = " + jsonOut + ";\n", new UTF8Encoding(false));

        Console.WriteLine("Total motos en motos.json ahora: " + list.Count);
        Console.WriteLine("Motos NUEVAS agregadas: " + added);
        Console.WriteLine("Referencias a las que se les completaron años: " + yearsUpdatedRef);
        foreach (var s in addedSamples) Console.WriteLine("  + " + s);
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.IO.Compression,System.IO.Compression.FileSystem,System.Xml,System.Web.Extensions
[ModelSync]::Run($xlsxPath, $motosJsonPath, $motosBundlePath)
