# Scrapea fotos reales de motos 0km en Argentina (Motozuni + Urquiza Motos + Yamaha AR)
# y las vincula de forma segura en app-motos/data/motos.json y data/motos.bundle.js

$ErrorActionPreference = 'Stop'
$baseDir     = 'c:\Users\gpassero\Desktop\intercap\app-motos'
$motosJson   = Join-Path $baseDir 'data\motos.json'
$motosBundle = Join-Path $baseDir 'data\motos.bundle.js'
$tmpMz       = Join-Path $env:TEMP 'motozuni_motos.html'
$tmpUq       = Join-Path $env:TEMP 'urquiza_sitemap.xml'
$ua          = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'

Write-Host "1) Descargando catalogos AR (Motozuni + Urquiza Motos)..."
curl.exe -s --max-time 25 -L -A $ua "https://motozuni.com/motos" -o $tmpMz
curl.exe -s --max-time 25 -L -A $ua "https://urquizamotos.com.ar/sitemap.xml" -o $tmpUq

$code = @'
using System;
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using System.Collections.Generic;
using System.Globalization;
using System.Web.Script.Serialization;

public class FotoScraper {
    static string NormKey(string s) {
        if (string.IsNullOrWhiteSpace(s)) return "";
        string formD = s.Trim().ToUpperInvariant().Normalize(NormalizationForm.FormD);
        var sb = new StringBuilder();
        foreach (char c in formD) {
            if (CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark) {
                if (char.IsLetterOrDigit(c)) sb.Append(c);
                else sb.Append(' ');
            }
        }
        return Regex.Replace(sb.ToString(), @"\s+", " ").Trim();
    }

    static HashSet<string> Tokens(string s) {
        string n = NormKey(s);
        // Separar letra-numero (ej. XR150L -> XR 150 L, TRK502X -> TRK 502 X)
        n = Regex.Replace(n, @"([A-Z])(\d)", "$1 $2");
        n = Regex.Replace(n, @"(\d)([A-Z])", "$1 $2");
        var stop = new HashSet<string> {
            "WEB","PDER","PIZQ","FREN","TRAS","NE","AZ","RO","GR","BL","AR","VE","AM","NA","PL","DO",
            "0KM","MOTO","MOTOS","NUEVA","NEW","FULL","BASE","STD","AD","RT","LT","SD","CBS","ABS","EFI","FI","INYECCION","CON","SIN","DE","LA","EL","Y"
        };
        var res = new HashSet<string>();
        foreach (var t in n.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries)) {
            if (t.Length == 0) continue;
            if (stop.Contains(t)) continue;
            res.Add(t);
        }
        return res;
    }

    static string ExtractSlugFromUrl(string url) {
        int lastSlash = url.LastIndexOf('/');
        string fn = lastSlash >= 0 ? url.Substring(lastSlash + 1) : url;
        fn = Regex.Replace(fn, @"\.(webp|png|jpg|jpeg)$", "", RegexOptions.IgnoreCase);
        // Quitar prefijo numerico de SKU web (ej. 100118-bajaj-boxer-ct-100-WEB-NE-PDER)
        fn = Regex.Replace(fn, @"^\d{4,7}[-_]", "");
        // Quitar sufijo -WEB-...
        fn = Regex.Replace(fn, @"[-_]WEB.*$", "", RegexOptions.IgnoreCase);
        return fn.Replace("-", " ").Replace("_", " ").Trim();
    }

    public static void Run(string mzPath, string uqPath, string motosJsonPath, string motosBundlePath) {
        var candidates = new List<Tuple<string, string, HashSet<string>, string>>(); // slug, url, tokens, source

        if (File.Exists(mzPath)) {
            string html = File.ReadAllText(mzPath, Encoding.UTF8);
            var seen = new HashSet<string>();
            foreach (Match m in Regex.Matches(html, @"https://i\.ibb\.co/[^""'\s\\>]+?\.(?:webp|png|jpg|jpeg)")) {
                string u = m.Value;
                if (!seen.Add(u)) continue;
                string slug = ExtractSlugFromUrl(u);
                if (slug.Length < 4) continue;
                candidates.Add(Tuple.Create(slug, u, Tokens(slug), "Motozuni AR"));
            }
        }

        if (File.Exists(uqPath)) {
            string xml = File.ReadAllText(uqPath, Encoding.UTF8);
            var seenU = new HashSet<string>();
            var brandsStart = new HashSet<string> {
                "honda","yamaha","bajaj","benelli","gilera","motomel","zanella","corven","guerrero","keller",
                "mondial","siam","ika","voge","cfmoto","suzuki","kawasaki","ktm","husqvarna","beta","royal",
                "hero","tvs","morini","sym","kymco","vespa","aprilia","ducati","triumph","bmw","harley","qjmotor","lifan","brava","appia","okinoi","sunra"
            };
            foreach (Match blk in Regex.Matches(xml, @"<url>(.*?)</url>", RegexOptions.Singleline)) {
                string b = blk.Groups[1].Value;
                var lm = Regex.Match(b, @"<loc>([^<]+)</loc>");
                var im = Regex.Match(b, @"<image:loc>([^<]+)</image:loc>");
                if (!lm.Success || !im.Success) continue;
                string loc = lm.Groups[1].Value.ToLowerInvariant();
                string img = im.Groups[1].Value;
                if (!loc.Contains("/productos/")) continue;
                if (loc.Contains("original-um") || loc.Contains("-um/") || loc.Contains("repuesto")) continue;
                string slug = loc.TrimEnd('/');
                slug = slug.Substring(slug.LastIndexOf('/') + 1);
                string firstWord = slug.Split('-')[0];
                // En Urquiza Motos, las motos enteras 0km SIEMPRE empiezan con la marca (ej. /productos/honda-wave-110s/)
                // mientras que los repuestos empiezan con el nombre de la pieza (ej. /productos/faro-trasero-..., /productos/carburador-...)
                if (!brandsStart.Contains(firstWord)) continue;
                if (!seenU.Add(img)) continue;
                string cleanSlug = slug.Replace("-", " ");
                if (cleanSlug.Length < 4) continue;
                candidates.Add(Tuple.Create(cleanSlug, img, Tokens(cleanSlug), "Urquiza Motos AR"));
            }
        }

        Console.WriteLine("2) Candidatos con foto extraidos: " + candidates.Count);

        var ser = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
        var doc = ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(motosJsonPath, Encoding.UTF8));
        var list = (System.Collections.ArrayList)doc["motos"];

        int matched = 0;
        var samples = new List<string>();

        foreach (Dictionary<string, object> m in list) {
            string id = Convert.ToString(m["id"]);
            string marca = Convert.ToString(m["marca"]).Trim().ToUpperInvariant();
            string modelo = Convert.ToString(m["modelo"]).Trim().ToUpperInvariant();
            string version = Convert.ToString(m["version"]).Trim().ToUpperInvariant();
            if (version == "-") version = "";
            int cc = 0; int.TryParse(Convert.ToString(m["cc"]), out cc);
            string ccStr = cc > 0 ? cc.ToString() : "";

            // Solo motos vigentes, lanzamiento, auditadas o con año hasta >= 2018 (no pegar fotos 2026 a motos de 1985!)
            var an = (Dictionary<string, object>)m["anios"];
            int hasta = an["hasta"] != null ? Convert.ToInt32(an["hasta"]) : 0;
            int desde = an["desde"] != null ? Convert.ToInt32(an["desde"]) : 0;
            string nivel = Convert.ToString(m["nivel"]);
            if (hasta > 0 && hasta < 2018 && nivel != "auditada") continue;

            var mTokens = Tokens(marca + " " + modelo + " " + version + " " + ccStr);
            if (mTokens.Count < 2) continue;

            string brandTok = NormKey(marca).Split(' ')[0];
            bool isTuningMoto = (modelo + " " + version).Contains("TUNING") || (modelo + " " + version).Contains("TUNNING");
            bool isXMoto = Regex.IsMatch(" " + modelo + " " + version + " ", @"\bX\b");

            Tuple<string, string, HashSet<string>, string> best = null;
            double bestScore = 0;

            foreach (var c in candidates) {
                if (!c.Item3.Contains(brandTok)) continue;
                bool isTuningCand = c.Item1.ToUpperInvariant().Contains("TUNING") || c.Item1.ToUpperInvariant().Contains("TUNNING");
                if (isTuningMoto != isTuningCand) continue;
                // No mezclar TRK 502 base con TRK 502 X
                if (modelo.Contains("TRK")) {
                    bool isXCand = Regex.IsMatch(" " + c.Item1.ToUpperInvariant() + " ", @"\bX\b");
                    if (isXMoto != isXCand) continue;
                }
                // Si la moto tiene cilindrada > 0, exigir coincidencia de cilindrada en candidato (o aproximada 107/110, 149/150, 294/300)
                if (cc >= 50) {
                    bool hasCc = c.Item3.Contains(ccStr);
                    if (!hasCc) {
                        // Aceptar 110 <-> 107/109, 150 <-> 149, 200 <-> 199, 250 <-> 249, 300 <-> 294
                        if (cc == 110 && (c.Item3.Contains("107") || c.Item3.Contains("109"))) hasCc = true;
                        else if (cc == 150 && c.Item3.Contains("149")) hasCc = true;
                        else if (cc == 200 && c.Item3.Contains("199")) hasCc = true;
                        else if (cc == 250 && c.Item3.Contains("249")) hasCc = true;
                        else if (cc == 300 && c.Item3.Contains("294")) hasCc = true;
                    }
                    if (!hasCc) continue;
                }

                // Calcular interseccion de tokens (excluyendo marca y cc para exigir match real de modelo!)
                int common = 0;
                int modelCommon = 0;
                foreach (var t in mTokens) {
                    if (c.Item3.Contains(t)) {
                        common++;
                        if (t != brandTok && t != ccStr) modelCommon++;
                    }
                }
                if (modelCommon == 0) continue; // Debe coincidir al menos 1 palabra real del modelo!

                double jaccard = (double)common / (double)(mTokens.Count + c.Item3.Count - common);
                double coverage = (double)common / (double)mTokens.Count;
                double score = jaccard * 0.6 + coverage * 0.4;
                if (c.Item4 == "Motozuni AR") score += 0.05; // Preferir fotos limpias fondo blanco de Motozuni

                if (score > bestScore && coverage >= 0.65 && jaccard >= 0.45) {
                    bestScore = score;
                    best = c;
                }
            }

            if (best != null) {
                var evo = m.ContainsKey("evolucion") && m["evolucion"] is System.Collections.ArrayList
                    ? (System.Collections.ArrayList)m["evolucion"]
                    : new System.Collections.ArrayList();

                if (evo.Count > 0) {
                    // Asignar foto a la ultima generacion si no tiene foto
                    var lastGen = (Dictionary<string, object>)evo[evo.Count - 1];
                    if (string.IsNullOrWhiteSpace(Convert.ToString(lastGen["foto"]))) {
                        lastGen["foto"] = best.Item2;
                        matched++;
                    }
                } else {
                    string aniosLbl = (desde > 0 && hasta > 0) ? (desde == hasta ? desde.ToString() : desde + "–" + hasta) : "Actual AR";
                    evo.Add(new Dictionary<string, object> {
                        { "anios", aniosLbl },
                        { "titulo", marca + " " + modelo + (version != "" ? " " + version : "") + (cc > 0 ? " " + cc : "") },
                        { "cambios", "Foto de referencia comercial Argentina (" + best.Item4 + ")." },
                        { "foto", best.Item2 }
                    });
                    m["evolucion"] = evo;
                    matched++;
                }
                if (samples.Count < 25) samples.Add(string.Format("{0} | {1} {2} {3} {4}cc <= [{5}] ({6:0.00})", id, marca, modelo, version, cc, best.Item1, bestScore));
            }
        }

        doc["version"] = "2.10.0";
        doc["actualizado"] = DateTime.Now.ToString("yyyy-MM-dd");
        string jsonOut = ser.Serialize(doc);
        File.WriteAllText(motosJsonPath, jsonOut, new UTF8Encoding(false));
        File.WriteAllText(motosBundlePath, "window.MOTOS_DATA = " + jsonOut + ";\n", new UTF8Encoding(false));

        Console.WriteLine("3) Motos vinculadas con foto real AR: " + matched);
        foreach (var s in samples) Console.WriteLine("  + " + s);
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Web.Extensions
[FotoScraper]::Run($tmpMz, $tmpUq, $motosJson, $motosBundle)
Remove-Item $tmpMz, $tmpUq -ErrorAction SilentlyContinue
