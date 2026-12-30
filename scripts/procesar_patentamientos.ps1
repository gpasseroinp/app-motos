# Procesa Patentamientos.xlsx + CSVs mensuales DNRPA (Catalogacion)
# Genera data/patentamientos.json + data/patentamientos.bundle.js
# y enriquece campos vacios de motos.json con Caract patent (sin tocar auditadas)

$ErrorActionPreference = 'Stop'
$baseDir = 'c:\Users\gpassero\Desktop\intercap\app-motos'
$catDir  = Join-Path $baseDir 'Catalogacion-20261230T110222Z-1-001\Catalogacion'
$patXlsx = Join-Path $catDir 'Patentamientos.xlsx'
$motosJsonPath   = Join-Path $baseDir 'data\motos.json'
$motosBundlePath = Join-Path $baseDir 'data\motos.bundle.js'
$patJsonPath     = Join-Path $baseDir 'data\patentamientos.json'
$patBundlePath   = Join-Path $baseDir 'data\patentamientos.bundle.js'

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

public class PatProcessor {
    public class PatAgg {
        public string Descripc;
        public string Marca = "";
        public string Modelo = "";
        public int Cc = 0;
        public long Hist = 0;
        public long Y2026 = 0;
        public int MinYear = 9999;
        public int MaxYear = 0;
        public string IdMoto = "";
    }

    public class CaractInfo {
        public string Segmento = "";
        public string CubDel = "";
        public string CubTras = "";
        public string Camaras = "";
        public string Paso = "";
        public string Largo = "";
        public string Combustible = "";
        public string Refrigeracion = "";
        public string FrenoDel = "";
        public string FrenoTras = "";
    }

    static string Norm(string s) {
        if (string.IsNullOrWhiteSpace(s)) return "";
        s = s.Trim().ToUpperInvariant();
        s = Regex.Replace(s, @"\s+", " ");
        return s;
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

    static int ColIndex(string cellRef) {
        int col = 0;
        foreach (char c in cellRef) {
            if (c >= 'A' && c <= 'Z') col = col * 26 + (c - 'A' + 1);
            else break;
        }
        return col - 1;
    }

    static int ExcelSerialToYear(string val) {
        double d;
        if (double.TryParse(val, NumberStyles.Any, CultureInfo.InvariantCulture, out d) && d > 20000 && d < 60000) {
            return new DateTime(1899, 12, 30).AddDays(d).Year;
        }
        DateTime dt;
        if (DateTime.TryParse(val, CultureInfo.InvariantCulture, DateTimeStyles.None, out dt)) return dt.Year;
        return 0;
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
                            if (sub.NodeType == XmlNodeType.Element && sub.LocalName == "t") {
                                sb.Append(sub.ReadElementContentAsString());
                            }
                        }
                    }
                    ss.Add(sb.ToString());
                }
            }
        }
        return ss;
    }

    static Dictionary<string, string> GetSheetPaths(ZipArchive zip) {
        var wb = new XmlDocument();
        using (var s = zip.GetEntry("xl/workbook.xml").Open()) wb.Load(s);
        var rels = new XmlDocument();
        using (var s = zip.GetEntry("xl/_rels/workbook.xml.rels").Open()) rels.Load(s);
        var relMap = new Dictionary<string, string>();
        foreach (XmlNode n in rels.GetElementsByTagName("Relationship")) {
            relMap[n.Attributes["Id"].Value] = n.Attributes["Target"].Value;
        }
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
                                string rRef = sub.GetAttribute("r") ?? "";
                                int col = ColIndex(rRef);
                                string t = sub.GetAttribute("t");
                                string v = "";
                                using (var cs = sub.ReadSubtree()) {
                                    while (cs.Read()) {
                                        if (cs.NodeType == XmlNodeType.Element && (cs.LocalName == "v" || cs.LocalName == "t")) {
                                            v = cs.ReadElementContentAsString();
                                            break;
                                        }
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

    static string[] SplitCsvLine(string line) {
        var res = new List<string>();
        var sb = new StringBuilder();
        bool inQuotes = false;
        for (int i = 0; i < line.Length; i++) {
            char c = line[i];
            if (c == '"') {
                if (inQuotes && i + 1 < line.Length && line[i + 1] == '"') { sb.Append('"'); i++; }
                else inQuotes = !inQuotes;
            } else if (c == ';' && !inQuotes) {
                res.Add(sb.ToString());
                sb.Clear();
            } else {
                sb.Append(c);
            }
        }
        res.Add(sb.ToString());
        return res.ToArray();
    }

    static bool IsEmptySpec(string v) {
        if (string.IsNullOrWhiteSpace(v)) return true;
        string u = v.Trim().ToLowerInvariant();
        return u == "-" || u == "—" || u == "sin dato" || u == "a confirmar" || u == "n/d" || u == "null";
    }

    public static void Run(string patXlsx, string catDir, string motosJsonPath, string motosBundlePath, string patJsonPath, string patBundlePath) {
        var concMap = new Dictionary<string, string>(); // norm(descripc) -> idMoto
        var aggs = new Dictionary<string, PatAgg>();    // norm(descripc) -> PatAgg
        var caracts = new Dictionary<string, CaractInfo>(); // norm(descripc) -> CaractInfo

        Console.WriteLine("1) Leyendo Patentamientos.xlsx...");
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
                Console.WriteLine("   Conciliacion: " + concMap.Count + " vinculos");
            }

            if (sheets.ContainsKey("Patentamiento_Periodo (4)")) {
                long rows = 0;
                IterateSheet(zip, sheets["Patentamiento_Periodo (4)"], ss, (rIdx, row) => {
                    if (rIdx == 1) return;
                    string desc = Norm(Get(row, 0));
                    if (desc.Length == 0) return;
                    rows++;
                    long cant = 0;
                    double cd;
                    if (double.TryParse(Get(row, 1), NumberStyles.Any, CultureInfo.InvariantCulture, out cd)) cant = (long)Math.Round(cd);
                    int yr = ExcelSerialToYear(Get(row, 2));
                    string id = PadId(Get(row, 5));

                    PatAgg a;
                    if (!aggs.TryGetValue(desc, out a)) {
                        a = new PatAgg { Descripc = desc };
                        aggs[desc] = a;
                    }
                    a.Hist += cant;
                    if (yr == 2026) a.Y2026 += cant;
                    if (yr >= 1980 && yr <= 2030) {
                        if (yr < a.MinYear) a.MinYear = yr;
                        if (yr > a.MaxYear) a.MaxYear = yr;
                    }
                    if (string.IsNullOrEmpty(a.IdMoto) && id.Length > 0 && id != "00000") a.IdMoto = id;
                });
                Console.WriteLine("   Historico (Patentamiento_Periodo): " + rows + " filas -> " + aggs.Count + " descripciones");
            }

            if (sheets.ContainsKey("Caract patent")) {
                var colMap = new Dictionary<string, int>();
                int emptyStreak = 0;
                IterateSheet(zip, sheets["Caract patent"], ss, (rIdx, row) => {
                    if (emptyStreak > 200) return;
                    if (rIdx == 1) {
                        foreach (var kv in row) colMap[kv.Value.Trim().ToLowerInvariant()] = kv.Key;
                        return;
                    }
                    string desc = Norm(Get(row, 0));
                    if (desc.Length == 0) { emptyStreak++; return; }
                    emptyStreak = 0;
                    int cSeg, cDel, cTras, cCam, cPaso, cLar, cComb, cRef, cFDel, cFTras;
                    var ci = new CaractInfo();
                    if (colMap.TryGetValue("segmento", out cSeg)) ci.Segmento = Get(row, cSeg);
                    if (colMap.TryGetValue("cubierta delantera", out cDel)) ci.CubDel = Get(row, cDel);
                    if (colMap.TryGetValue("cubierta trasera", out cTras)) ci.CubTras = Get(row, cTras);
                    if (colMap.TryGetValue("cámaras", out cCam) || colMap.TryGetValue("camaras", out cCam)) ci.Camaras = Get(row, cCam);
                    if (colMap.TryGetValue("paso cadena", out cPaso)) ci.Paso = Get(row, cPaso);
                    if (colMap.TryGetValue("largo cadena", out cLar)) ci.Largo = Get(row, cLar);
                    if (colMap.TryGetValue("combustible", out cComb)) ci.Combustible = Get(row, cComb);
                    if (colMap.TryGetValue("refrigeración", out cRef) || colMap.TryGetValue("refrigeracion", out cRef)) ci.Refrigeracion = Get(row, cRef);
                    if (colMap.TryGetValue("freno delantero", out cFDel)) ci.FrenoDel = Get(row, cFDel);
                    if (colMap.TryGetValue("freno trasero", out cFTras)) ci.FrenoTras = Get(row, cFTras);
                    if (!string.IsNullOrEmpty(ci.CubDel) || !string.IsNullOrEmpty(ci.CubTras) || !string.IsNullOrEmpty(ci.Paso) || !string.IsNullOrEmpty(ci.FrenoDel)) {
                        caracts[desc] = ci;
                    }
                });
                Console.WriteLine("   Caract patent: " + caracts.Count + " modelos con datos tecnicos");
            }
        }

        Console.WriteLine("2) Leyendo CSVs mensuales 2026...");
        var csvFiles = Directory.GetFiles(catDir, "Copia de Patentamiento detalle *.csv");
        Array.Sort(csvFiles);
        var mesesCargados = new List<string>();
        var enc = Encoding.GetEncoding(28591);
        long totalCsvRows = 0;

        foreach (var file in csvFiles) {
            var mMatch = Regex.Match(Path.GetFileName(file), @"(\d{6})");
            if (mMatch.Success) {
                string ym = mMatch.Groups[1].Value;
                mesesCargados.Add(ym.Substring(0,4) + "-" + ym.Substring(4,2));
            }
            using (var sr = new StreamReader(file, enc)) {
                string header = sr.ReadLine();
                if (header == null) continue;
                var hCols = SplitCsvLine(header);
                int iMarca = -1, iMod = -1, iFecha = -1, iCc = -1, iAnio = -1;
                for (int i = 0; i < hCols.Length; i++) {
                    string h = hCols[i].Trim().ToLowerInvariant();
                    if (h == "mca_autom") iMarca = i;
                    else if (h == "x_modelo") iMod = i;
                    else if (h == "f_inscripcion_inicial") iFecha = i;
                    else if (h == "n_cilindrada") iCc = i;
                    else if (h == "n_anio_automotor") iAnio = i;
                }
                if (iMarca < 0 || iMod < 0) continue;
                string line;
                while ((line = sr.ReadLine()) != null) {
                    if (string.IsNullOrWhiteSpace(line)) continue;
                    var cols = SplitCsvLine(line);
                    if (cols.Length <= Math.Max(iMarca, iMod)) continue;
                    string marca = Norm(cols[iMarca]);
                    string mod = Norm(cols[iMod]);
                    if (marca.Length == 0) continue;
                    string desc = Norm(marca + " " + mod);
                    totalCsvRows++;

                    PatAgg a;
                    if (!aggs.TryGetValue(desc, out a)) {
                        a = new PatAgg { Descripc = desc };
                        aggs[desc] = a;
                    }
                    if (string.IsNullOrEmpty(a.Marca)) a.Marca = marca;
                    if (string.IsNullOrEmpty(a.Modelo)) a.Modelo = mod;
                    if (iCc >= 0 && iCc < cols.Length && a.Cc == 0) {
                        int ccVal;
                        if (int.TryParse(cols[iCc].Trim(), out ccVal) && ccVal > 0 && ccVal < 3000) a.Cc = ccVal;
                    }
                    int yr = 2026;
                    if (iFecha >= 0 && iFecha < cols.Length) {
                        var ym = Regex.Match(cols[iFecha], @"(20\d{2})");
                        if (ym.Success) yr = int.Parse(ym.Groups[1].Value);
                    }
                    a.Hist += 1;
                    if (yr == 2026) a.Y2026 += 1;
                    if (yr < a.MinYear) a.MinYear = yr;
                    if (yr > a.MaxYear) a.MaxYear = yr;
                }
            }
        }
        Console.WriteLine("   CSVs 2026: " + totalCsvRows + " patentamientos en " + mesesCargados.Count + " meses");

        Console.WriteLine("3) Cruzando con motos.json...");
        var ser = new JavaScriptSerializer();
        ser.MaxJsonLength = int.MaxValue;
        var motosDoc = ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(motosJsonPath, Encoding.UTF8));
        var motosList = (System.Collections.ArrayList)motosDoc["motos"];

        var validIds = new Dictionary<string, Dictionary<string, object>>();
        var nameToId = new Dictionary<string, string>();
        var compactToId = new Dictionary<string, string>();
        var brandTokenMap = new Dictionary<string, List<Tuple<string, HashSet<string>, int>>>();

        foreach (Dictionary<string, object> m in motosList) {
            string id = Convert.ToString(m["id"]);
            validIds[id] = m;
            string mk = Convert.ToString(m["marca"]);
            string md = Convert.ToString(m["modelo"]);
            string vr = Convert.ToString(m["version"]);
            if (vr == "-") vr = "";
            int ccInt = 0;
            int.TryParse(Convert.ToString(m["cc"]), out ccInt);
            string cc = ccInt > 0 ? ccInt.ToString() : "";

            string[] keys = new string[] {
                NormKey(mk + " " + md),
                NormKey(mk + " " + md + " " + vr),
                NormKey(mk + " " + md + " " + cc),
                NormKey(mk + " " + md + " " + cc + " " + vr),
                NormKey(mk + " " + md + " " + vr + " " + cc)
            };
            foreach (string k in keys) {
                if (string.IsNullOrEmpty(k)) continue;
                if (!nameToId.ContainsKey(k)) nameToId[k] = id;
                string ck = k.Replace(" ", "");
                if (!compactToId.ContainsKey(ck)) compactToId[ck] = id;
            }

            string bKey = NormKey(mk);
            if (!string.IsNullOrEmpty(bKey)) {
                var tokSet = new HashSet<string>(NormKey(md + " " + vr + " " + cc).Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries));
                if (!brandTokenMap.ContainsKey(bKey)) brandTokenMap[bKey] = new List<Tuple<string, HashSet<string>, int>>();
                brandTokenMap[bKey].Add(Tuple.Create(id, tokSet, ccInt));
            }
        }

        var porId = new Dictionary<string, Dictionary<string, object>>();
        var sinCatalogar = new List<Dictionary<string, object>>();
        int enrichedMotos = 0;
        var enrichedIds = new HashSet<string>();

        foreach (var kv in aggs) {
            var a = kv.Value;
            string matchedId = "";
            if (!string.IsNullOrEmpty(a.IdMoto) && validIds.ContainsKey(a.IdMoto)) {
                matchedId = a.IdMoto;
            } else {
                string cid;
                if (concMap.TryGetValue(a.Descripc, out cid) && validIds.ContainsKey(cid)) {
                    matchedId = cid;
                } else {
                    string nk = NormKey(a.Descripc);
                    string ck = nk.Replace(" ", "");
                    if (nameToId.TryGetValue(nk, out cid)) matchedId = cid;
                    else if (compactToId.TryGetValue(ck, out cid)) matchedId = cid;
                    else {
                        // Intento con separacion letra-numero (ej. GLH150 -> GLH 150, WAVE 110S -> WAVE 110 S)
                        string splitNum = Regex.Replace(nk, @"([A-Z])(\d)", "$1 $2");
                        splitNum = Regex.Replace(splitNum, @"(\d)([A-Z])", "$1 $2");
                        string[] parts = splitNum.Split(new char[] { ' ' }, StringSplitOptions.RemoveEmptyEntries);
                        if (parts.Length >= 2 && brandTokenMap.ContainsKey(parts[0])) {
                            var querySet = new HashSet<string>();
                            for (int pi = 1; pi < parts.Length; pi++) querySet.Add(parts[pi]);
                            foreach (var cand in brandTokenMap[parts[0]]) {
                                if (cand.Item2.Count > 0 && cand.Item2.SetEquals(querySet)) {
                                    matchedId = cand.Item1;
                                    break;
                                }
                            }
                        }
                    }
                }
            }

            CaractInfo ci = null;
            caracts.TryGetValue(a.Descripc, out ci);

            if (!string.IsNullOrEmpty(matchedId)) {
                Dictionary<string, object> rec;
                if (!porId.TryGetValue(matchedId, out rec)) {
                    rec = new Dictionary<string, object> {
                        { "hist", 0L },
                        { "y2026", 0L },
                        { "desde", a.MinYear < 9999 ? a.MinYear : 0 },
                        { "hasta", a.MaxYear },
                        { "acara", new List<string>() }
                    };
                    porId[matchedId] = rec;
                }
                rec["hist"] = Convert.ToInt64(rec["hist"]) + a.Hist;
                rec["y2026"] = Convert.ToInt64(rec["y2026"]) + a.Y2026;
                int curD = Convert.ToInt32(rec["desde"]);
                int curH = Convert.ToInt32(rec["hasta"]);
                if (a.MinYear < 9999 && (curD == 0 || a.MinYear < curD)) rec["desde"] = a.MinYear;
                if (a.MaxYear > curH) rec["hasta"] = a.MaxYear;
                var acaraList = (List<string>)rec["acara"];
                if (acaraList.Count < 4 && !acaraList.Contains(a.Descripc)) acaraList.Add(a.Descripc);

                // Enriquecer ficha de referencia con Caract patent (sin tocar auditadas)
                if (ci != null && !enrichedIds.Contains(matchedId)) {
                    var moto = validIds[matchedId];
                    string nivel = Convert.ToString(moto["nivel"]);
                    if (nivel != "auditada") {
                        var specs = (Dictionary<string, object>)moto["specs"];
                        var rod = (Dictionary<string, object>)specs["rodado"];
                        var mot = (Dictionary<string, object>)specs["motor"];
                        var fre = (Dictionary<string, object>)specs["frenos"];
                        var tra = (Dictionary<string, object>)specs["transmision"];
                        bool changed = false;
                        if (!string.IsNullOrEmpty(ci.CubDel) && IsEmptySpec(Convert.ToString(rod["cubierta_del"]))) { rod["cubierta_del"] = ci.CubDel; changed = true; }
                        if (!string.IsNullOrEmpty(ci.CubTras) && IsEmptySpec(Convert.ToString(rod["cubierta_tras"]))) { rod["cubierta_tras"] = ci.CubTras; changed = true; }
                        if (!string.IsNullOrEmpty(ci.Camaras) && IsEmptySpec(Convert.ToString(rod["montaje"]))) { rod["montaje"] = ci.Camaras; changed = true; }
                        if (!string.IsNullOrEmpty(ci.Paso) && IsEmptySpec(Convert.ToString(tra["paso"]))) { tra["paso"] = ci.Paso + (!string.IsNullOrEmpty(ci.Largo) ? " (" + ci.Largo + "L)" : ""); changed = true; }
                        if (!string.IsNullOrEmpty(ci.Combustible) && IsEmptySpec(Convert.ToString(mot["alimentacion"]))) { mot["alimentacion"] = ci.Combustible; changed = true; }
                        if (!string.IsNullOrEmpty(ci.Refrigeracion) && IsEmptySpec(Convert.ToString(mot["refrigeracion"]))) { mot["refrigeracion"] = ci.Refrigeracion; changed = true; }
                        if (!string.IsNullOrEmpty(ci.FrenoDel) && IsEmptySpec(Convert.ToString(fre["delantero"]))) { fre["delantero"] = ci.FrenoDel; changed = true; }
                        if (!string.IsNullOrEmpty(ci.FrenoTras) && IsEmptySpec(Convert.ToString(fre["trasero"]))) { fre["trasero"] = ci.FrenoTras; changed = true; }
                        if (changed) { enrichedMotos++; enrichedIds.Add(matchedId); }
                    }
                }
            } else if (a.Y2026 > 0) {
                string mk = a.Marca;
                string md = a.Modelo;
                if (string.IsNullOrEmpty(mk)) {
                    int sp = a.Descripc.IndexOf(' ');
                    if (sp > 0) { mk = a.Descripc.Substring(0, sp); md = a.Descripc.Substring(sp + 1).Trim(); }
                    else { mk = a.Descripc; md = ""; }
                }
                var item = new Dictionary<string, object> {
                    { "descripc", a.Descripc },
                    { "marca", mk },
                    { "modelo", md },
                    { "cc", a.Cc },
                    { "y2026", a.Y2026 },
                    { "hist", a.Hist },
                    { "desde", a.MinYear < 9999 ? a.MinYear : 2026 },
                    { "hasta", a.MaxYear > 0 ? a.MaxYear : 2026 }
                };
                if (ci != null) {
                    item["caract"] = new Dictionary<string, string> {
                        { "segmento", ci.Segmento },
                        { "cubierta_del", ci.CubDel },
                        { "cubierta_tras", ci.CubTras },
                        { "montaje", ci.Camaras },
                        { "paso", ci.Paso },
                        { "largo", ci.Largo },
                        { "alimentacion", ci.Combustible },
                        { "refrigeracion", ci.Refrigeracion },
                        { "freno_del", ci.FrenoDel },
                        { "freno_tras", ci.FrenoTras }
                    };
                }
                sinCatalogar.Add(item);
            }
        }

        sinCatalogar.Sort((x, y) => Convert.ToInt64(y["y2026"]).CompareTo(Convert.ToInt64(x["y2026"])));

        var patOut = new Dictionary<string, object> {
            { "actualizado", DateTime.Now.ToString("yyyy-MM-dd") },
            { "fuente", "DNRPA / Qlik Catalogacion (Historico + CSVs " + string.Join(", ", mesesCargados.ToArray()) + ")" },
            { "meses_2026", mesesCargados },
            { "total_vinculadas", porId.Count },
            { "total_sin_catalogar", sinCatalogar.Count },
            { "por_id", porId },
            { "sin_catalogar", sinCatalogar }
        };

        string patJson = ser.Serialize(patOut);
        File.WriteAllText(patJsonPath, patJson, new UTF8Encoding(false));
        File.WriteAllText(patBundlePath, "window.PATENTAMIENTOS_DATA = " + patJson + ";\n", new UTF8Encoding(false));

        if (enrichedMotos > 0) {
            motosDoc["version"] = "2.5.0";
            motosDoc["actualizado"] = DateTime.Now.ToString("yyyy-MM-dd");
            string motosJsonOut = ser.Serialize(motosDoc);
            File.WriteAllText(motosJsonPath, motosJsonOut, new UTF8Encoding(false));
            File.WriteAllText(motosBundlePath, "window.MOTOS_DATA = " + motosJsonOut + ";\n", new UTF8Encoding(false));
        }

        Console.WriteLine("=== RESUMEN ===");
        Console.WriteLine("Motos vinculadas con patentamientos: " + porId.Count);
        Console.WriteLine("Motos patentadas 2026 SIN catalogar: " + sinCatalogar.Count);
        Console.WriteLine("Fichas enriquecidas desde Caract patent: " + enrichedMotos);
        Console.WriteLine("Top 10 sin catalogar en 2026:");
        for (int i = 0; i < Math.Min(10, sinCatalogar.Count); i++) {
            var it = sinCatalogar[i];
            Console.WriteLine(string.Format("  {0,2}. {1} ({2} cc) -> {3} en 2026 (hist: {4})", i+1, it["descripc"], it["cc"], it["y2026"], it["hist"]));
        }
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.IO.Compression,System.IO.Compression.FileSystem,System.Xml,System.Web.Extensions
[PatProcessor]::Run($patXlsx, $catDir, $motosJsonPath, $motosBundlePath, $patJsonPath, $patBundlePath)
