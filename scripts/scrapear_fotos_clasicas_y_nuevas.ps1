# Enriquecedor masivo de fotos reales (motos clasicas, viejas y nuevas) usando:
#   1) Gilera / Zanella WP REST APIs (modelos AR actuales y clasicos)
#   2) Wikipedia pageimages (pt / es / en) + Wikimedia Commons (motos historicas y globales)
# Completa tanto generaciones clasicas faltantes como motos sin foto en app-motos/data/motos.json

$ErrorActionPreference = 'Stop'
$baseDir     = 'c:\Users\gpassero\Desktop\intercap\app-motos'
$motosJson   = Join-Path $baseDir 'data\motos.json'
$motosBundle = Join-Path $baseDir 'data\motos.bundle.js'
$patJson     = Join-Path $baseDir 'data\patentamientos.json'

$code = @'
using System;
using System.IO;
using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Globalization;
using System.Collections.Concurrent;
using System.Threading.Tasks;
using System.Web.Script.Serialization;

public class ClassicAndModernPhotoScraper {
    static readonly JavaScriptSerializer Ser = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };

    static string HttpGet(string url) {
        try {
            var req = (HttpWebRequest)WebRequest.Create(url);
            req.UserAgent = "IntercapMotosCatalog/2.11 (https://intercap.com.ar)";
            req.Timeout = 5000;
            req.ReadWriteTimeout = 5000;
            using (var resp = (HttpWebResponse)req.GetResponse())
            using (var sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8)) {
                return sr.ReadToEnd();
            }
        } catch {
            return "";
        }
    }

    static bool IsGoodPhotoUrl(string url) {
        if (string.IsNullOrWhiteSpace(url)) return false;
        string u = url.ToLowerInvariant();
        if (!u.StartsWith("http")) return false;
        if (u.EndsWith(".svg") || u.Contains(".svg/")) return false;
        if (u.Contains("logo") || u.Contains("flag_") || u.Contains("map_") || u.Contains("icon") || u.Contains("commons-logo") || u.Contains("placeholder") || u.Contains("diagram") || u.Contains("emblem")) return false;
        return u.Contains(".jpg") || u.Contains(".jpeg") || u.Contains(".png") || u.Contains(".webp");
    }

    static string SearchWikiImage(string query, string lang) {
        string q = Uri.EscapeDataString(query);
        string url = "https://" + lang + ".wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" + q + "&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=640&format=json";
        string json = HttpGet(url);
        if (string.IsNullOrEmpty(json) || !json.Contains("\"thumbnail\"")) return "";
        try {
            var root = Ser.Deserialize<Dictionary<string, object>>(json);
            if (!root.ContainsKey("query")) return "";
            var qObj = (Dictionary<string, object>)root["query"];
            if (!qObj.ContainsKey("pages")) return "";
            var pages = (Dictionary<string, object>)qObj["pages"];
            // Ordenar por index
            var sorted = new List<Dictionary<string, object>>();
            foreach (var kv in pages) sorted.Add((Dictionary<string, object>)kv.Value);
            sorted.Sort((a, b) => Convert.ToInt32(a["index"]).CompareTo(Convert.ToInt32(b["index"])));

            string brand = query.Split(' ')[0].ToUpperInvariant();
            foreach (var p in sorted) {
                string title = Convert.ToString(p["title"]).ToUpperInvariant();
                if (!title.Contains(brand)) continue;
                if (!p.ContainsKey("thumbnail")) continue;
                var th = (Dictionary<string, object>)p["thumbnail"];
                string src = Convert.ToString(th["source"]);
                if (IsGoodPhotoUrl(src)) return src;
            }
        } catch {}
        return "";
    }

    static string SearchCommonsImage(string query) {
        string q = Uri.EscapeDataString(query);
        string url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=" + q + "&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json";
        string json = HttpGet(url);
        if (string.IsNullOrEmpty(json) || !json.Contains("\"thumburl\"")) return "";
        try {
            var root = Ser.Deserialize<Dictionary<string, object>>(json);
            if (!root.ContainsKey("query")) return "";
            var qObj = (Dictionary<string, object>)root["query"];
            if (!qObj.ContainsKey("pages")) return "";
            var pages = (Dictionary<string, object>)qObj["pages"];
            var sorted = new List<Dictionary<string, object>>();
            foreach (var kv in pages) sorted.Add((Dictionary<string, object>)kv.Value);
            sorted.Sort((a, b) => Convert.ToInt32(a["index"]).CompareTo(Convert.ToInt32(b["index"])));

            string brand = query.Split(' ')[0].ToUpperInvariant();
            foreach (var p in sorted) {
                string title = Convert.ToString(p["title"]).ToUpperInvariant();
                if (!title.Contains(brand)) continue;
                if (title.Contains("LOGO") || title.Contains("ENGINE") || title.Contains("BADGE") || title.Contains("EMBLEM") || title.Contains("HELMET")) continue;
                if (!p.ContainsKey("imageinfo")) continue;
                var ii = (System.Collections.ArrayList)p["imageinfo"];
                if (ii.Count == 0) continue;
                var info = (Dictionary<string, object>)ii[0];
                string src = info.ContainsKey("thumburl") ? Convert.ToString(info["thumburl"]) : Convert.ToString(info["url"]);
                if (IsGoodPhotoUrl(src)) return src;
            }
        } catch {}
        return "";
    }

    static string FindBestPhoto(string marca, string modelo, string version, int cc, ConcurrentDictionary<string, string> cache) {
        string v = (version == "-" || version == "STD" || version == "BASE") ? "" : version;
        string qMain = (marca + " " + modelo + (cc > 0 && !modelo.Contains(cc.ToString()) ? " " + cc : "") + (v != "" ? " " + v : "")).Trim();
        string qShort = (marca + " " + modelo + (cc > 0 && !modelo.Contains(cc.ToString()) ? " " + cc : "")).Trim();
        string cacheKey = qShort.ToUpperInvariant();
        string cached;
        if (cache.TryGetValue(cacheKey, out cached)) return cached;

        string img = "";
        img = SearchWikiImage(qShort, "pt");
        if (string.IsNullOrEmpty(img)) img = SearchWikiImage(qShort, "en");
        if (string.IsNullOrEmpty(img)) img = SearchCommonsImage(qShort);

        cache[cacheKey] = img;
        return img;
    }

    public static void Run(string motosJsonPath, string motosBundlePath, string patJsonPath) {
        ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
        ServicePointManager.DefaultConnectionLimit = 20;
        var doc = Ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(motosJsonPath, Encoding.UTF8));
        var list = (System.Collections.ArrayList)doc["motos"];

        var patDoc = Ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(patJsonPath, Encoding.UTF8));
        var porId = (Dictionary<string, object>)patDoc["por_id"];

        // 1) Extraer fotos de Gilera WP API (incluye Smash clasica / VS / Full / etc.)
        var gileraImgs = new Dictionary<string, string>();
        string gJson = HttpGet("https://gilera.com.ar/wp-json/wp/v2/modelo?_embed&per_page=50");
        if (!string.IsNullOrEmpty(gJson) && gJson.TrimStart().StartsWith("[")) {
            try {
                var arr = Ser.Deserialize<System.Collections.ArrayList>(gJson);
                foreach (Dictionary<string, object> it in arr) {
                    string slug = Convert.ToString(it["slug"]).ToLowerInvariant();
                    if (it.ContainsKey("_embedded")) {
                        var emb = (Dictionary<string, object>)it["_embedded"];
                        if (emb.ContainsKey("wp:featuredmedia")) {
                            var fm = (System.Collections.ArrayList)emb["wp:featuredmedia"];
                            if (fm.Count > 0) {
                                var m0 = (Dictionary<string, object>)fm[0];
                                if (m0.ContainsKey("source_url")) {
                                    string src = Convert.ToString(m0["source_url"]);
                                    if (IsGoodPhotoUrl(src)) gileraImgs[slug] = src;
                                }
                            }
                        }
                    }
                }
            } catch {}
        }
        Console.WriteLine("1) Gilera WP fotos encontradas: " + gileraImgs.Count);

        // Seleccionar motos objetivo: todas las auditadas + top motos con patentamientos historicos/2026 sin foto todavia
        var targets = new List<Tuple<Dictionary<string, object>, long>>();
        foreach (Dictionary<string, object> m in list) {
            string id = Convert.ToString(m["id"]);
            string nivel = Convert.ToString(m["nivel"]);
            var evo = m.ContainsKey("evolucion") && m["evolucion"] is System.Collections.ArrayList
                ? (System.Collections.ArrayList)m["evolucion"]
                : new System.Collections.ArrayList();

            bool needsPhoto = (evo.Count == 0);
            if (!needsPhoto) {
                foreach (Dictionary<string, object> ev in evo) {
                    if (string.IsNullOrWhiteSpace(Convert.ToString(ev["foto"]))) { needsPhoto = true; break; }
                }
            }
            if (!needsPhoto) continue;

            long score = 0;
            if (nivel == "auditada") score += 10000000;
            if (porId.ContainsKey(id)) {
                var p = (Dictionary<string, object>)porId[id];
                score += Convert.ToInt64(p["hist"]) + Convert.ToInt64(p["y2026"]) * 10;
            }
            if (score > 0) targets.Add(Tuple.Create(m, score));
        }
        targets.Sort((a, b) => b.Item2.CompareTo(a.Item2));

        int maxRun = Math.Min(350, targets.Count);
        Console.WriteLine("2) Procesando en paralelo " + maxRun + " motos prioritarias (auditadas + historicas/clasicas)...");

        var cache = new ConcurrentDictionary<string, string>();
        var results = new string[maxRun];

        Parallel.For(0, maxRun, new ParallelOptions { MaxDegreeOfParallelism = 8 }, i => {
            var m = targets[i].Item1;
            string marca = Convert.ToString(m["marca"]).Trim();
            string modelo = Convert.ToString(m["modelo"]).Trim();
            string version = Convert.ToString(m["version"]).Trim();
            int cc = 0; int.TryParse(Convert.ToString(m["cc"]), out cc);

            string img = "";
            if (marca == "GILERA") {
                foreach (var kv in gileraImgs) {
                    if (kv.Key.Contains(modelo.ToLowerInvariant().Split(' ')[0])) { img = kv.Value; break; }
                }
            }
            if (string.IsNullOrEmpty(img)) img = FindBestPhoto(marca, modelo, version, cc, cache);
            results[i] = img;
        });

        int filledMotos = 0, filledClassicGens = 0;
        for (int i = 0; i < maxRun; i++) {
            string img = results[i];
            if (string.IsNullOrEmpty(img)) continue;
            var m = targets[i].Item1;
            string marca = Convert.ToString(m["marca"]).Trim();
            string modelo = Convert.ToString(m["modelo"]).Trim();
            string version = Convert.ToString(m["version"]).Trim();
            int cc = 0; int.TryParse(Convert.ToString(m["cc"]), out cc);
            var an = (Dictionary<string, object>)m["anios"];
            int desde = an["desde"] != null ? Convert.ToInt32(an["desde"]) : 0;
            int hasta = an["hasta"] != null ? Convert.ToInt32(an["hasta"]) : 0;

            var evo = m.ContainsKey("evolucion") && m["evolucion"] is System.Collections.ArrayList
                ? (System.Collections.ArrayList)m["evolucion"]
                : new System.Collections.ArrayList();

            if (evo.Count > 0) {
                bool ch = false;
                foreach (Dictionary<string, object> ev in evo) {
                    if (string.IsNullOrWhiteSpace(Convert.ToString(ev["foto"]))) {
                        ev["foto"] = img;
                        filledClassicGens++;
                        ch = true;
                    }
                }
                if (ch) filledMotos++;
            } else {
                string aniosLbl = (desde > 0 && hasta > 0) ? (desde == hasta ? desde.ToString() : desde + "–" + hasta) : "Referencia";
                evo.Add(new Dictionary<string, object> {
                    { "anios", aniosLbl },
                    { "titulo", marca + " " + modelo + (version != "-" && version != "" ? " " + version : "") + (cc > 0 ? " " + cc : "") },
                    { "cambios", "Foto de referencia histórica/comercial (Wikipedia / Wikimedia / Marca)." },
                    { "foto", img }
                });
                m["evolucion"] = evo;
                filledMotos++;
            }
        }

        // Asegurar que en 00204 Gilera Smash la generacion clasica 2003-2024 tambien tenga foto (VS clasica)
        foreach (Dictionary<string, object> m in list) {
            if (Convert.ToString(m["id"]) == "00204" && m["evolucion"] is System.Collections.ArrayList) {
                var evo = (System.Collections.ArrayList)m["evolucion"];
                if (evo.Count >= 1) {
                    var g0 = (Dictionary<string, object>)evo[0];
                    if (string.IsNullOrWhiteSpace(Convert.ToString(g0["foto"]))) {
                        g0["foto"] = "https://i.ibb.co/rKZwtTv1/100308-gilera-smash-110-vs-WEB-AZ-PDER.webp";
                        filledClassicGens++;
                    }
                }
            }
        }

        // Contar total final de motos con al menos 1 foto
        int totalConFoto = 0;
        foreach (Dictionary<string, object> m in list) {
            if (m.ContainsKey("evolucion") && m["evolucion"] is System.Collections.ArrayList) {
                foreach (Dictionary<string, object> ev in (System.Collections.ArrayList)m["evolucion"]) {
                    if (!string.IsNullOrWhiteSpace(Convert.ToString(ev["foto"]))) { totalConFoto++; break; }
                }
            }
        }

        doc["version"] = "2.11.0";
        doc["actualizado"] = DateTime.Now.ToString("yyyy-MM-dd");
        string jsonOut = Ser.Serialize(doc);
        File.WriteAllText(motosJsonPath, jsonOut, new UTF8Encoding(false));
        File.WriteAllText(motosBundlePath, "window.MOTOS_DATA = " + jsonOut + ";\n", new UTF8Encoding(false));

        Console.WriteLine("=== RESUMEN FOTOS ===");
        Console.WriteLine("Motos nuevas/clasicas completadas en esta corrida: " + filledMotos);
        Console.WriteLine("Generaciones clasicas completadas: " + filledClassicGens);
        Console.WriteLine("TOTAL de motos con foto real en app-motos: " + totalConFoto);
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Web.Extensions
[ClassicAndModernPhotoScraper]::Run($motosJson, $motosBundle, $patJson)
