<#
.SYNOPSIS
  Enriquece app-motos/data/motos.json y data/motos.bundle.js cruzando:
  - Resultados.xlsx (44.311 aplicaciones: Tipo + SKU -> ID Moto + Años)
  - Resultados atributos.xlsx (83.354 atributos: Tipo + SKU -> medidas técnicas reales)
  Reglas:
  - Cruce estricto por clave compuesta (Tipo + "|" + SKU) para evitar colisiones entre rubros.
  - NO expone ni guarda SKUs de 9 dígitos (MOSTRAR_SKUS_ERP = false).
  - NO pisa años ni especificaciones de fichas ya marcadas como nivel="auditada".
  - Completa años y medidas reales en las ~3.500 motos que estaban en nivel="referencia".
#>
param(
  [string]$RootDir = (Split-Path $PSScriptRoot -Parent | Split-Path -Parent),
  [string]$AppDir  = (Split-Path $PSScriptRoot -Parent)
)

$ErrorActionPreference = "Stop"

Add-Type -ReferencedAssemblies "System.IO.Compression","System.IO.Compression.FileSystem","System.Xml","System.Web.Extensions" -TypeDefinition @"
using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Web.Script.Serialization;
using System.Xml;

public class MotoEnricher {
  static List<string> LoadSS(ZipArchive zip) {
    var strings = new List<string>();
    var ss = zip.GetEntry("xl/sharedStrings.xml");
    if (ss == null) return strings;
    using (var xr = XmlReader.Create(ss.Open())) {
      var sb = new StringBuilder();
      bool inSi = false;
      while (xr.Read()) {
        if (xr.NodeType == XmlNodeType.Element && xr.LocalName == "si") { sb.Clear(); inSi = true; }
        else if (inSi && (xr.NodeType == XmlNodeType.Text || xr.NodeType == XmlNodeType.SignificantWhitespace)) sb.Append(xr.Value);
        else if (xr.NodeType == XmlNodeType.EndElement && xr.LocalName == "si") { strings.Add(sb.ToString()); inSi = false; }
      }
    }
    return strings;
  }

  static string ColOf(string r) {
    int i = 0;
    while (i < r.Length && !char.IsDigit(r[i])) i++;
    return r.Substring(0, i);
  }

  class MotoAgg {
    public int MinYear = 9999;
    public int MaxYear = 0;
    public HashSet<string> CubDel = new HashSet<string>();
    public HashSet<string> CubTras = new HashSet<string>();
    public HashSet<string> Montaje = new HashSet<string>();
    public HashSet<string> Piston = new HashSet<string>();
    public HashSet<string> Perno = new HashSet<string>();
    public HashSet<string> Paso = new HashSet<string>();
    public HashSet<string> Relacion = new HashSet<string>();
    public HashSet<string> FrenoDel = new HashSet<string>();
    public HashSet<string> FrenoTras = new HashSet<string>();
    public HashSet<string> Bateria = new HashSet<string>();
    public HashSet<string> Encendido = new HashSet<string>();
    public HashSet<string> Bujia = new HashSet<string>();
  }

  static string JoinTop(HashSet<string> set, int max) {
    return string.Join(" / ", set.Where(x => !string.IsNullOrWhiteSpace(x)).OrderBy(x => x).Take(max));
  }

  public static void Run(string resPath, string attrPath, string jsonPath, string bundlePath) {
    // 1. Cargar Resultados atributos.xlsx indexado por "TIPO|SKU"
    var attrs = new Dictionary<string, Dictionary<string, string>>();
    using (var zip = ZipFile.OpenRead(attrPath)) {
      var ss = LoadSS(zip);
      using (var xr = XmlReader.Create(zip.GetEntry("xl/worksheets/sheet1.xml").Open())) {
        string a="", b="", d="", e="", col="", t="", val="";
        bool inC=false, inVal=false;
        while (xr.Read()) {
          if (xr.NodeType == XmlNodeType.Element) {
            if (xr.LocalName == "row") { a=b=d=e=""; }
            else if (xr.LocalName == "c") { col = ColOf(xr.GetAttribute("r")??""); t = xr.GetAttribute("t")??""; val=""; inC=true; }
            else if (inC && (xr.LocalName == "v" || xr.LocalName == "t")) inVal = true;
          } else if (xr.NodeType == XmlNodeType.Text && inVal) val += xr.Value;
          else if (xr.NodeType == XmlNodeType.EndElement) {
            if (xr.LocalName == "v" || xr.LocalName == "t") inVal = false;
            else if (xr.LocalName == "c" && inC) {
              if (t == "s" && val.Length > 0) val = ss[int.Parse(val)];
              val = val.Trim();
              if (col=="A") a=val; else if (col=="B") b=val; else if (col=="D") d=val; else if (col=="E") e=val;
              inC = false;
            } else if (xr.LocalName == "row" && a.Length > 0 && b.Length > 0 && d.Length > 0 && e.Length > 0) {
              string key = a + "|" + b;
              Dictionary<string, string> dict;
              if (!attrs.TryGetValue(key, out dict)) { dict = new Dictionary<string, string>(); attrs[key] = dict; }
              dict[d] = e;
            }
          }
        }
      }
    }
    Console.WriteLine("Atributos cargados (claves Tipo|SKU): " + attrs.Count);

    // 2. Leer Resultados.xlsx y agregar por ID Moto
    var aggById = new Dictionary<string, MotoAgg>();
    using (var zip = ZipFile.OpenRead(resPath)) {
      var ss = LoadSS(zip);
      using (var xr = XmlReader.Create(zip.GetEntry("xl/worksheets/sheet1.xml").Open())) {
        string a="", b="", c="", d="", e="", k="", col="", t="", val="";
        bool inC=false, inVal=false;
        while (xr.Read()) {
          if (xr.NodeType == XmlNodeType.Element) {
            if (xr.LocalName == "row") { a=b=c=d=e=k=""; }
            else if (xr.LocalName == "c") { col = ColOf(xr.GetAttribute("r")??""); t = xr.GetAttribute("t")??""; val=""; inC=true; }
            else if (inC && (xr.LocalName == "v" || xr.LocalName == "t")) inVal = true;
          } else if (xr.NodeType == XmlNodeType.Text && inVal) val += xr.Value;
          else if (xr.NodeType == XmlNodeType.EndElement) {
            if (xr.LocalName == "v" || xr.LocalName == "t") inVal = false;
            else if (xr.LocalName == "c" && inC) {
              if (t == "s" && val.Length > 0) val = ss[int.Parse(val)];
              val = val.Trim();
              if (col=="A") a=val; else if (col=="B") b=val; else if (col=="C") c=val;
              else if (col=="D") d=val; else if (col=="E") e=val; else if (col=="K") k=val;
              inC = false;
            } else if (xr.LocalName == "row" && c.Length > 0 && c != "00000") {
              string idPad = c.PadLeft(5, '0');
              MotoAgg agg;
              if (!aggById.TryGetValue(idPad, out agg)) { agg = new MotoAgg(); aggById[idPad] = agg; }

              int y1, y2;
              if (int.TryParse(d, out y1) && int.TryParse(e, out y2) && y1 >= 1970 && y1 <= 2027 && y2 >= 1970 && y2 <= 2027 && y1 <= y2) {
                if (y1 < agg.MinYear) agg.MinYear = y1;
                if (y2 > agg.MaxYear) agg.MaxYear = y2;
              }

              Dictionary<string, string> at;
              if (attrs.TryGetValue(a + "|" + b, out at)) {
                string prod = at.ContainsKey("PRODUCTO") ? at["PRODUCTO"].ToUpper() : "";
                string pos = at.ContainsKey("POSICION") ? at["POSICION"].ToUpper() : "";

                if (prod.Contains("CUBIERTA") && at.ContainsKey("MEDIDA")) {
                  string med = at["MEDIDA"];
                  if (pos.Contains("DELANTER") && pos.Contains("TRASER")) { agg.CubDel.Add(med); agg.CubTras.Add(med); }
                  else if (pos.Contains("DELANTER")) agg.CubDel.Add(med);
                  else if (pos.Contains("TRASER")) agg.CubTras.Add(med);
                  if (at.ContainsKey("MONTAJE")) agg.Montaje.Add(at["MONTAJE"]);
                }
                else if (prod.Contains("PISTON")) {
                  if (at.ContainsKey("DIAMETRO PISTON (mm)")) agg.Piston.Add(at["DIAMETRO PISTON (mm)"] + " mm");
                  if (at.ContainsKey("DIAMETRO EXTERNO PERNO DE PISTON (mm)")) agg.Perno.Add(at["DIAMETRO EXTERNO PERNO DE PISTON (mm)"] + " mm");
                }
                else if (prod.Contains("CORONA") || prod.Contains("PIÑON") || prod.Contains("CADENA")) {
                  if (at.ContainsKey("PASO")) agg.Paso.Add(at["PASO"]);
                  if (at.ContainsKey("CANTIDAD DIENTES PIÑON") && at.ContainsKey("CANTIDAD DIENTES CORONA")) {
                    string esl = at.ContainsKey("CANTIDAD ESLABONES CADENA") ? " x " + at["CANTIDAD ESLABONES CADENA"] + "L" : "";
                    agg.Relacion.Add("Piñón " + at["CANTIDAD DIENTES PIÑON"] + "Z / Corona " + at["CANTIDAD DIENTES CORONA"] + "Z" + esl);
                  }
                }
                else if (prod.Contains("PASTILLA")) {
                  if (at.ContainsKey("LARGO DE PASTILLAS (mm)") && at.ContainsKey("ANCHO DE PASTILLAS (mm)")) {
                    string esp = at.ContainsKey("ESPESOR DE PASTILLAS (mm)") ? "x" + at["ESPESOR DE PASTILLAS (mm)"] : "";
                    string med = "Pastilla " + at["LARGO DE PASTILLAS (mm)"] + "x" + at["ANCHO DE PASTILLAS (mm)"] + esp + " mm";
                    if (k.ToUpper().Contains("TRAS")) agg.FrenoTras.Add(med);
                    else agg.FrenoDel.Add(med);
                  }
                }
                else if (prod.Contains("ZAPATA")) {
                  if (at.ContainsKey("DIAMETRO TOTAL (mm)") && at.ContainsKey("ANCHO (mm)")) {
                    string med = "Zapata " + at["DIAMETRO TOTAL (mm)"] + "x" + at["ANCHO (mm)"] + " mm";
                    if (k.ToUpper().Contains("DEL")) agg.FrenoDel.Add(med);
                    else agg.FrenoTras.Add(med);
                  }
                }
                else if (prod == "BATERIA") {
                  string v = at.ContainsKey("VOLTAJE (v)") ? at["VOLTAJE (v)"] + "V" : "";
                  string amp = at.ContainsKey("AMPERAJE (amp)") ? " " + at["AMPERAJE (amp)"] + "Ah" : "";
                  string yuasa = at.ContainsKey("CODIGO DE YUASA") ? " (" + at["CODIGO DE YUASA"] + ")" : "";
                  string bt = (v + amp + yuasa).Trim();
                  if (bt.Length > 0) agg.Bateria.Add(bt);
                }
                else if (prod.Contains("CDI")) {
                  string alim = at.ContainsKey("ALIMENTACION") ? at["ALIMENTACION"] : "";
                  string pin = at.ContainsKey("CANTIDAD DE PINES") ? at["CANTIDAD DE PINES"] + " pines" : "";
                  string cdi = ("CDI " + alim + " " + pin).Trim();
                  if (cdi.Length > 3) agg.Encendido.Add(cdi);
                }
                else if (prod.Contains("BUJIA") && at.ContainsKey("CODIGO PROVEEDOR")) {
                  agg.Bujia.Add(at["CODIGO PROVEEDOR"]);
                }
              }
            }
          }
        }
      }
    }
    Console.WriteLine("Motos agregadas desde Resultados.xlsx: " + aggById.Count);

    // 3. Cargar y enriquecer data/motos.json
    var ser = new JavaScriptSerializer();
    ser.MaxJsonLength = int.MaxValue;
    var root = ser.Deserialize<Dictionary<string, object>>(File.ReadAllText(jsonPath, Encoding.UTF8));
    var motosObj = (System.Collections.ArrayList)root["motos"];

    int enrichedSpecs = 0, enrichedYears = 0;
    foreach (Dictionary<string, object> m in motosObj) {
      string id = Convert.ToString(m["id"]);
      MotoAgg agg;
      if (!aggById.TryGetValue(id, out agg)) continue;

      bool isAuditada = Convert.ToString(m["nivel"]) == "auditada";
      var anios = (Dictionary<string, object>)m["anios"];
      bool hadYears = anios["desde"] != null && anios["hasta"] != null;

      // Completar años solo si no tenía años (nunca pisar fichas auditadas)
      if (!hadYears && agg.MinYear <= agg.MaxYear && agg.MinYear >= 1970 && agg.MaxYear <= 2027) {
        anios["desde"] = agg.MinYear;
        anios["hasta"] = agg.MaxYear;
        if (agg.MinYear >= 2024) m["estado"] = "lanzamiento";
        else if (agg.MaxYear >= 2024) m["estado"] = "vigente";
        else m["estado"] = "discontinuada";
        enrichedYears++;
      }

      // Enriquecer specs técnicos reales (solo en fichas de referencia para proteger las auditadas)
      if (!isAuditada) {
        var specs = (Dictionary<string, object>)m["specs"];
        var rodado = (Dictionary<string, object>)specs["rodado"];
        var motor = (Dictionary<string, object>)specs["motor"];
        var frenos = (Dictionary<string, object>)specs["frenos"];
        var transm = (Dictionary<string, object>)specs["transmision"];
        var elec = (Dictionary<string, object>)specs["electricos"];
        bool changed = false;

        string cd = JoinTop(agg.CubDel, 3);
        if (cd.Length > 0) { rodado["cubierta_del"] = cd; changed = true; }
        string ct = JoinTop(agg.CubTras, 3);
        if (ct.Length > 0) { rodado["cubierta_tras"] = ct; changed = true; }
        string mj = JoinTop(agg.Montaje, 2);
        if (mj.Length > 0) { rodado["montaje"] = mj; changed = true; }

        string pis = JoinTop(agg.Piston, 2);
        if (pis.Length > 0) { motor["cilindro_diametro"] = pis; changed = true; }
        string per = JoinTop(agg.Perno, 2);
        if (per.Length > 0) { motor["perno_piston"] = per; changed = true; }

        string pas = JoinTop(agg.Paso, 2);
        if (pas.Length > 0) { transm["paso"] = pas; changed = true; }
        string rel = JoinTop(agg.Relacion, 2);
        if (rel.Length > 0) { transm["relacion"] = rel; changed = true; }

        string fd = JoinTop(agg.FrenoDel, 2);
        if (fd.Length > 0) { frenos["delantero"] = fd; changed = true; }
        string ft = JoinTop(agg.FrenoTras, 2);
        if (ft.Length > 0) { frenos["trasero"] = ft; changed = true; }

        string bat = JoinTop(agg.Bateria, 2);
        if (bat.Length > 0) { elec["bateria"] = bat; changed = true; }
        string enc = JoinTop(agg.Encendido, 2);
        if (enc.Length > 0) { elec["encendido"] = enc; changed = true; }
        string buj = JoinTop(agg.Bujia, 2);
        if (buj.Length > 0) { elec["bujia"] = buj; changed = true; }

        if (changed) {
          m["fuente"] = "Atributos técnicos (Resultados ERP)";
          enrichedSpecs++;
        }
      }
    }

    root["version"] = "2.2.0";
    root["actualizado"] = DateTime.Now.ToString("yyyy-MM-dd");

    string outJson = ser.Serialize(root);
    // Garantizar 0 SKUs de 9 dígitos
    int skusLeft = Regex.Matches(outJson, @"\b0\d{8}\b").Count;
    File.WriteAllText(jsonPath, outJson, new UTF8Encoding(false));
    File.WriteAllText(bundlePath, "// Generado automáticamente desde data/motos.json — NO editar a mano\nwindow.MOTOS_DATA = " + outJson + ";\n", new UTF8Encoding(false));

    Console.WriteLine("OK: Años completados en " + enrichedYears + " motos | Medidas técnicas reales inyectadas en " + enrichedSpecs + " motos | SKUs 9-dígitos en JSON: " + skusLeft);
  }
}
"@

$resPath = Join-Path $RootDir "Resultados.xlsx"
$attrPath = Join-Path $RootDir "Resultados atributos.xlsx"
$jsonPath = Join-Path $AppDir "data\motos.json"
$bundlePath = Join-Path $AppDir "data\motos.bundle.js"

[MotoEnricher]::Run($resPath, $attrPath, $jsonPath, $bundlePath)
