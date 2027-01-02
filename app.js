// e-biz INTERCAP · Fichas Técnicas de Motos AR (v2 — JSON unificado + Importar/Exportar Excel)
(function () {
  const CFG = window.APP_CONFIG || { MOSTRAR_SKUS_ERP: false, ANIO_MIN: 1970, ANIO_MAX: 2027 };
  const STORAGE_KEY = "intercap_motos_json_v2_11";
  const PAGE_SIZE = 60;

  let allMotos = [];
  let filteredMotos = [];
  let validExcelIds = new Set();
  let selectedForExport = new Set();
  let pendingImport = null;
  let patData = { actualizado: "", fuente: "", meses_2026: [], por_id: {}, sin_catalogar: [] };

  const state = {
    query: "",
    marca: "",
    estado: "",
    segmento: "",
    anio: "",
    motor: "",
    page: 1,
    activeId: null,
    activeTab: "resumen",
    skuFilter: ""
  };

  const el = {
    logoReset: document.getElementById("logoReset"),
    searchInput: document.getElementById("searchInput"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    btnNuevaMoto: document.getElementById("btnNuevaMoto"),
    btnImportar: document.getElementById("btnImportar"),
    btnExportar: document.getElementById("btnExportar"),
    btnPatentamientos: document.getElementById("btnPatentamientos"),
    kpiSinCatalogar: document.getElementById("kpiSinCatalogar"),
    kpiSeleccion: document.getElementById("kpiSeleccion"),
    filterMarca: document.getElementById("filterMarca"),
    filterEstado: document.getElementById("filterEstado"),
    filterSegmento: document.getElementById("filterSegmento"),
    filterAnio: document.getElementById("filterAnio"),
    filterMotor: document.getElementById("filterMotor"),
    btnResetFiltros: document.getElementById("btnResetFiltros"),
    resultCount: document.getElementById("resultCount"),
    chkSelectVisible: document.getElementById("chkSelectVisible"),
    btnClearSelection: document.getElementById("btnClearSelection"),
    motoList: document.getElementById("motoList"),
    btnPrevPage: document.getElementById("btnPrevPage"),
    btnNextPage: document.getElementById("btnNextPage"),
    pageInfo: document.getElementById("pageInfo"),
    detailWorkspace: document.getElementById("detailWorkspace"),
    // Export modal
    exportBackdrop: document.getElementById("exportBackdrop"),
    btnCloseExport: document.getElementById("btnCloseExport"),
    exportScopeText: document.getElementById("exportScopeText"),
    btnExpXlsxFichas: document.getElementById("btnExpXlsxFichas"),
    btnExpXlsxERP: document.getElementById("btnExpXlsxERP"),
    btnExpJson: document.getElementById("btnExpJson"),
    // Import modal
    importBackdrop: document.getElementById("importBackdrop"),
    btnCloseImport: document.getElementById("btnCloseImport"),
    inputImportFile: document.getElementById("inputImportFile"),
    importPreview: document.getElementById("importPreview"),
    importActions: document.getElementById("importActions"),
    btnCancelImport: document.getElementById("btnCancelImport"),
    btnConfirmImport: document.getElementById("btnConfirmImport"),
    btnResetLocal: document.getElementById("btnResetLocal"),
    // Edit modal
    editBackdrop: document.getElementById("editBackdrop"),
    editModalTitle: document.getElementById("editModalTitle"),
    btnCloseEdit: document.getElementById("btnCloseEdit"),
    btnCancelEdit: document.getElementById("btnCancelEdit"),
    motoForm: document.getElementById("motoForm"),
    formYearsPreview: document.getElementById("formYearsPreview"),
    btnAddEvoRow: document.getElementById("btnAddEvoRow"),
    evoEditorList: document.getElementById("evoEditorList"),
    // Lightbox
    imgLightbox: document.getElementById("imgLightbox"),
    btnCloseLightbox: document.getElementById("btnCloseLightbox"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    // Patentamientos modal
    patBackdrop: document.getElementById("patBackdrop"),
    btnClosePat: document.getElementById("btnClosePat"),
    patSourceInfo: document.getElementById("patSourceInfo"),
    patStatsInfo: document.getElementById("patStatsInfo"),
    inputPatCsv: document.getElementById("inputPatCsv"),
    btnExpSinCatalogar: document.getElementById("btnExpSinCatalogar"),
    patSearchInput: document.getElementById("patSearchInput"),
    chkPatConCaract: document.getElementById("chkPatConCaract"),
    patTableBody: document.getElementById("patTableBody"),
    toast: document.getElementById("toast")
  };

  function formatYearsERP(desde, hasta) {
    const d = parseInt(desde, 10);
    const h = parseInt(hasta, 10);
    if (!d && !h) return "";
    if (d && !h) return String(d);
    if (!d && h) return String(h);
    const s = Math.min(d, h), e = Math.max(d, h);
    if (e - s > 60) return `${s}-${e}`;
    const arr = [];
    for (let y = s; y <= e; y++) arr.push(y);
    return arr.join("-");
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.toast.hidden = true; }, 2500);
  }

  function copyText(text, label) {
    if (!text) return showToast("Sin datos para copiar");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label || "Copiado"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(label || "Copiado");
    }
  }

  function normText(str) {
    return String(str ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function normalizeMoto(m) {
    const anios = m.anios || { desde: m.desde ?? null, hasta: m.hasta ?? null, cortes: [] };
    const desde = anios.desde ? parseInt(anios.desde, 10) : null;
    const hasta = anios.hasta ? parseInt(anios.hasta, 10) : null;
    const specs = m.specs || {};
    const out = {
      id: String(m.id || "").trim().toUpperCase(),
      marca: String(m.marca || "").trim().toUpperCase(),
      modelo: String(m.modelo || "").trim().toUpperCase(),
      version: String(m.version || "-").trim() || "-",
      cc: parseInt(m.cc, 10) || 0,
      motor: String(m.motor || "4T").trim().toUpperCase(),
      segmento: String(m.segmento || "Sin clasificar").trim(),
      anios: { desde, hasta, cortes: Array.isArray(anios.cortes) ? anios.cortes : [] },
      estado: String(m.estado || "").trim(),
      nivel: m.nivel === "auditada" ? "auditada" : "referencia",
      certeza: String(m.certeza || "").trim(),
      fuente: String(m.fuente || "").trim(),
      equivalentes: Array.isArray(m.equivalentes) ? m.equivalentes : [],
      specs: {
        rodado: specs.rodado || {},
        motor: specs.motor || {},
        frenos: specs.frenos || {},
        transmision: specs.transmision || {},
        opticas: specs.opticas || {},
        electricos: specs.electricos || {},
        filtros: specs.filtros || {}
      },
      evolucion: Array.isArray(m.evolucion) ? m.evolucion : [],
      notas: String(m.notas || "").trim()
    };
    out._aniosERP = formatYearsERP(desde, hasta);
    const idShort = out.id.replace(/^0+/, "");
    const ccTag = out.cc ? `${out.cc} ${out.cc}cc ${out.modelo}${out.cc}` : "";
    const cortesAnios = out.anios.cortes.map(c => formatYearsERP(c.desde, c.hasta)).join(" ");
    // Índice de búsqueda normalizado sin tildes y sin SKUs ERP
    out._search = normText([
      out.id, idShort, out.marca, out.modelo, `${out.marca}${out.modelo}`,
      out.version, ccTag, out.segmento, out._aniosERP, cortesAnios, out.notas,
      Object.values(out.specs).map(s => Object.values(s || {}).join(" ")).join(" ")
    ].join(" "));
    return out;
  }

  function stripInternal(m) {
    const { _aniosERP, _search, ...clean } = m;
    return clean;
  }

  function loadData() {
    const baseData = (window.MOTOS_DATA && Array.isArray(window.MOTOS_DATA.motos))
      ? window.MOTOS_DATA.motos
      : [];
    validExcelIds = new Set(baseData.map(m => String(m.id)));

    let sourceList = baseData;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.motos) && parsed.motos.length > 0) {
          sourceList = parsed.motos;
        }
      }
    } catch (e) { console.warn(e); }

    allMotos = sourceList.map(normalizeMoto);
    sortMotos();

    if (window.PATENTAMIENTOS_DATA && typeof window.PATENTAMIENTOS_DATA === "object") {
      patData = {
        actualizado: window.PATENTAMIENTOS_DATA.actualizado || "",
        fuente: window.PATENTAMIENTOS_DATA.fuente || "",
        meses_2026: Array.isArray(window.PATENTAMIENTOS_DATA.meses_2026) ? [...window.PATENTAMIENTOS_DATA.meses_2026] : [],
        por_id: { ...(window.PATENTAMIENTOS_DATA.por_id || {}) },
        sin_catalogar: Array.isArray(window.PATENTAMIENTOS_DATA.sin_catalogar) ? [...window.PATENTAMIENTOS_DATA.sin_catalogar] : []
      };
    }
    updatePatKpi();

    // Soporte opcional para API futura (SIOMAA / Qlik / ERP)
    if (CFG.PATENTAMIENTOS_API_URL) {
      fetch(CFG.PATENTAMIENTOS_API_URL)
        .then(r => r.ok ? r.json() : null)
        .then(data => {
          if (data && data.por_id) {
            patData = data;
            updatePatKpi();
            if (state.activeId) renderDetail(state.activeId, state.activeTab);
          }
        })
        .catch(err => console.warn("No se pudo leer PATENTAMIENTOS_API_URL:", err));
    }
  }

  function updatePatKpi() {
    if (!el.kpiSinCatalogar) return;
    const n = (patData.sin_catalogar || []).length;
    el.kpiSinCatalogar.textContent = n.toLocaleString("es-AR");
    el.kpiSinCatalogar.hidden = n === 0;
  }

  function getPatForMoto(id) {
    return (patData && patData.por_id && patData.por_id[id]) ? patData.por_id[id] : null;
  }

  function getSkuCount(id) {
    return (window.SKUS_POR_MOTO && Array.isArray(window.SKUS_POR_MOTO[id])) ? window.SKUS_POR_MOTO[id].length : 0;
  }

  function sortMotos() {
    allMotos.sort((a, b) => {
      if (a.nivel !== b.nivel) return a.nivel === "auditada" ? -1 : 1;
      if (a.marca !== b.marca) return a.marca.localeCompare(b.marca);
      if (a.modelo !== b.modelo) return a.modelo.localeCompare(b.modelo);
      return a.id.localeCompare(b.id);
    });
  }

  function saveData() {
    const payload = {
      version: CFG.VERSION || "2.0.0",
      actualizado: new Date().toISOString().slice(0, 10),
      motos: allMotos.map(stripInternal)
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn("No se pudo guardar en localStorage (límite de espacio), descargá motos.json:", e);
    }
  }

  function populateSelects() {
    const marcas = [...new Set(allMotos.map(m => m.marca).filter(Boolean))].sort();
    el.filterMarca.innerHTML = `<option value="">Marca (${marcas.length})</option>` +
      marcas.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join("");

    const segs = [...new Set(allMotos.map(m => m.segmento).filter(Boolean))].sort();
    el.filterSegmento.innerHTML = `<option value="">Segmento</option>` +
      segs.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
  }

  function updateSelectionUI() {
    const n = selectedForExport.size;
    el.kpiSeleccion.textContent = n;
    el.kpiSeleccion.hidden = n === 0;
    el.btnClearSelection.hidden = n === 0;
  }

  function applyFilters() {
    const q = normText(state.query.trim());
    const anio = parseInt(state.anio, 10);
    el.btnClearSearch.hidden = !q;

    const tokens = q ? q.split(/[\s,]+/).filter(Boolean) : [];

    filteredMotos = allMotos.filter(m => {
      if (state.marca && m.marca !== state.marca) return false;
      if (state.segmento && m.segmento !== state.segmento) return false;
      if (state.motor && m.motor !== state.motor) return false;
      if (state.estado === "auditada" && m.nivel !== "auditada") return false;
      if (state.estado === "sin_sku" && getSkuCount(m.id) > 0) return false;
      if (state.estado === "con_sku" && getSkuCount(m.id) === 0) return false;
      if (state.estado === "seleccion" && !selectedForExport.has(m.id)) return false;
      if (state.estado === "pat2026") {
        const p = getPatForMoto(m.id);
        if (!p || !p.y2026) return false;
      }
      if ((state.estado === "vigente" || state.estado === "lanzamiento" || state.estado === "discontinuada") && m.estado !== state.estado) return false;
      if (anio && (!m.anios.desde || !m.anios.hasta || anio < m.anios.desde || anio > m.anios.hasta)) return false;
      if (tokens.length) {
        for (const t of tokens) {
          // Si el token es un año de 4 dígitos, comprobar también por rango desde..hasta
          if (/^(19|20)\d{2}$/.test(t)) {
            const y = parseInt(t, 10);
            const inRange = m.anios.desde && m.anios.hasta && y >= m.anios.desde && y <= m.anios.hasta;
            if (!inRange && !m._search.includes(t)) return false;
          } else if (!m._search.includes(t)) {
            return false;
          }
        }
      }
      return true;
    });

    if (state.estado === "pat2026") {
      filteredMotos.sort((a, b) => {
        const pa = getPatForMoto(a.id)?.y2026 || 0;
        const pb = getPatForMoto(b.id)?.y2026 || 0;
        return pb - pa;
      });
    }

    state.page = 1;
    // Si la moto abierta ya no está en los resultados filtrados, abrir automáticamente la primera coincidencia
    if (filteredMotos.length > 0 && !filteredMotos.some(m => m.id === state.activeId)) {
      renderDetail(filteredMotos[0].id, state.activeTab);
    }
    renderList();
  }

  function renderList() {
    const total = filteredMotos.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * PAGE_SIZE;
    const slice = filteredMotos.slice(start, start + PAGE_SIZE);

    el.resultCount.textContent = `${total.toLocaleString("es-AR")} motos`;
    el.pageInfo.textContent = `${state.page} / ${totalPages}`;
    el.btnPrevPage.disabled = state.page <= 1;
    el.btnNextPage.disabled = state.page >= totalPages;
    el.chkSelectVisible.checked = slice.length > 0 && slice.every(m => selectedForExport.has(m.id));

    if (!slice.length) {
      const yearMatch = state.query.match(/\b(19|20)\d{2}\b/);
      if (yearMatch) {
        const withoutYear = state.query.replace(/\b(19|20)\d{2}\b/g, "").replace(/\s+/g, " ").trim();
        el.motoList.innerHTML = `
          <div class="muted small" style="padding:18px 12px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;">
            <span>Sin coincidencias exactas para <strong>${esc(yearMatch[0])}</strong>.</span>
            ${withoutYear ? `<button class="btn btn-ghost btn-sm" id="btnRetryWithoutYear">Buscar "${esc(withoutYear)}" sin año</button>` : ""}
          </div>
        `;
        const retryBtn = document.getElementById("btnRetryWithoutYear");
        if (retryBtn) {
          retryBtn.addEventListener("click", () => {
            state.query = withoutYear;
            el.searchInput.value = withoutYear;
            applyFilters();
          });
        }
      } else {
        el.motoList.innerHTML = `<div class="muted small" style="padding:20px;text-align:center;">Sin resultados.</div>`;
      }
      return;
    }

    el.motoList.innerHTML = slice.map(m => {
      const ver = m.version && m.version !== "-" ? ` ${m.version}` : "";
      const ccStr = m.cc ? ` ${m.cc}` : "";
      const isAct = m.id === state.activeId;
      const isSel = selectedForExport.has(m.id);
      const yrs = (m.anios.desde && m.anios.hasta) ? `${m.anios.desde}–${m.anios.hasta}` : "";
      const pat = getPatForMoto(m.id);
      const patChip = (state.estado === "pat2026" && pat && pat.y2026)
        ? ` · <strong>${pat.y2026.toLocaleString("es-AR")}</strong> pat.`
        : "";
      return `
        <div class="moto-row ${isAct ? "active" : ""}" data-id="${esc(m.id)}">
          <input type="checkbox" class="moto-row-chk" data-chk-id="${esc(m.id)}" ${isSel ? "checked" : ""} />
          <div class="moto-row-main">
            <div class="moto-row-name">${esc(m.marca)} ${esc(m.modelo)}${esc(ver)}${esc(ccStr)}</div>
            <div class="moto-row-sub">
              <span class="id-tag">${esc(m.id)}</span>
              <span>${esc(yrs)}${patChip}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderRows(rows) {
    const valid = rows.filter(([, v]) => v);
    if (!valid.length) return `<div class="spec-row"><span class="muted">Sin datos cargados en esta sección.</span></div>`;
    return valid.map(([l, v]) => `
      <div class="spec-row">
        <span class="spec-lbl">${esc(l)}</span>
        <span class="spec-val">${esc(v)}</span>
      </div>
    `).join("");
  }

  function renderDetail(id, tab) {
    const m = allMotos.find(x => x.id === id);
    if (!m) return;
    state.activeId = id;
    if (tab) state.activeTab = tab;

    const ver = m.version && m.version !== "-" ? ` ${m.version}` : "";
    const ccStr = m.cc ? ` ${m.cc} cc` : "";
    const s = m.specs;

    const estTag = m.estado === "vigente"
      ? `<span class="tag t-green">Vigente</span>`
      : m.estado === "lanzamiento"
        ? `<span class="tag t-purple">Lanzamiento</span>`
        : m.estado === "discontinuada"
          ? `<span class="tag t-muted">Discontinuada</span>`
          : "";

    const refTag = m.nivel === "referencia" ? `<span class="tag t-ref">Referencia</span>` : "";
    const pat = getPatForMoto(m.id);
    const patTag = pat
      ? `<span class="tag t-pat" title="DNRPA/ACARA · Histórico: ${(pat.hist || 0).toLocaleString("es-AR")} | 2026: ${(pat.y2026 || 0).toLocaleString("es-AR")} | Años DNRPA: ${pat.desde || "?"}–${pat.hasta || "?"}">📊 ${pat.y2026 ? `${pat.y2026.toLocaleString("es-AR")} en 2026` : `${(pat.hist || 0).toLocaleString("es-AR")} hist.`}</span>`
      : "";

    const tabData = {
      resumen: [
        ["Rodado delantero", s.rodado.cubierta_del],
        ["Rodado trasero", s.rodado.cubierta_tras],
        ["Cilindro", s.motor.cilindro_diametro || s.motor.cilindrada_real],
        ["Freno delantero", s.frenos.delantero],
        ["Transmisión", s.transmision.relacion || s.transmision.paso]
      ],
      rodado: [
        ["Cubierta delantera", s.rodado.cubierta_del],
        ["Cubierta trasera", s.rodado.cubierta_tras],
        ["Llanta delantera", s.rodado.llanta_del],
        ["Llanta trasera", s.rodado.llanta_tras],
        ["Montaje (TT / TL)", s.rodado.montaje]
      ],
      motor: [
        ["Arquitectura", s.motor.arquitectura],
        ["Cilindrada real", s.motor.cilindrada_real],
        ["Diámetro × Carrera", s.motor.cilindro_diametro],
        ["Perno de pistón", s.motor.perno_piston],
        ["Refrigeración", s.motor.refrigeracion],
        ["Alimentación", s.motor.alimentacion]
      ],
      frenos: [
        ["Freno delantero", s.frenos.delantero],
        ["Freno trasero", s.frenos.trasero]
      ],
      transmision: [
        ["Paso cadena / CVT", s.transmision.paso],
        ["Relación", s.transmision.relacion],
        ["Anclaje corona", s.transmision.anclaje_corona],
        ["Eje piñón", s.transmision.eje_pinon],
        ["Embrague", s.transmision.embrague]
      ],
      opticas: [
        ["Faro delantero", s.opticas.faro_del],
        ["Faro trasero", s.opticas.faro_tras],
        ["Exclusiones", s.opticas.exclusiones]
      ],
      electricos: [
        ["Encendido", s.electricos.encendido],
        ["Estator / Regulador", s.electricos.estator],
        ["Batería", s.electricos.bateria],
        ["Bujía", s.electricos.bujia],
        ["Filtro de aire", s.filtros.filtro_aire],
        ["Filtro de aceite", s.filtros.filtro_aceite],
        ["Cables", s.filtros.cables]
      ]
    };

    const tabsMeta = [
      ["resumen", "Resumen"],
      ["rodado", "Rodado"],
      ["motor", "Motor"],
      ["frenos", "Frenos"],
      ["transmision", "Transmisión"],
      ["opticas", "Ópticas"],
      ["electricos", "Eléctricos"],
      ["evolucion", `Evolución${m.evolucion.length ? ` (${m.evolucion.length})` : ""}`]
    ];

    function renderEvolucionTab() {
      const list = m.evolucion || [];
      const qGoogle = encodeURIComponent(`${m.marca} ${m.modelo}${ver}${m.cc ? " " + m.cc : ""} moto argentina`);
      const googleUrl = `https://www.google.com/search?tbm=isch&q=${qGoogle}`;
      if (!list.length) {
        return `
          <div class="spec-row" style="grid-template-columns:1fr;text-align:center;padding:22px 12px;">
            <div class="muted" style="margin-bottom:10px;">Todavía no hay foto cargada para esta moto.</div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <a class="btn btn-indigo btn-sm" href="${googleUrl}" target="_blank" rel="noopener" style="text-decoration:none;">🔍 Ver fotos en Google Imágenes</a>
              <button type="button" class="btn btn-ghost btn-sm" id="btnAddEvoFromTab">＋ Cargar foto y cambios por año</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="evo-list">
          ${list.map((ev, idx) => `
            <div class="evo-card">
              <div class="evo-thumb-box">
                ${ev.foto
                  ? `<img src="${esc(ev.foto)}" alt="${esc(ev.titulo || m.modelo)}" data-zoom-evo="${idx}" loading="lazy" />`
                  : `<a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(`${m.marca} ${m.modelo} ${ev.anios || ""} moto`)}" target="_blank" rel="noopener" style="color:var(--indigo);font-weight:600;text-decoration:none;">🔍 Buscar foto<br>${esc(ev.anios || "")}</a>`}
              </div>
              <div class="evo-body">
                <div class="evo-head">
                  <span class="tag t-indigo">${esc(ev.anios || "—")}</span>
                  <span class="evo-title">${esc(ev.titulo || "Generación")}</span>
                </div>
                <div class="evo-changes">${esc(ev.cambios || "Sin detalle de cambios.")}</div>
              </div>
            </div>
          `).join("")}
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
            <a class="btn btn-ghost btn-sm" href="${googleUrl}" target="_blank" rel="noopener" style="text-decoration:none;">🔍 Más fotos por año en Google</a>
          </div>
        </div>
      `;
    }

    const skusMap = (CFG.MOSTRAR_SKUS_ERP && window.SKUS_POR_MOTO) ? window.SKUS_POR_MOTO : null;
    const motoSkus = skusMap && Array.isArray(skusMap[m.id]) ? skusMap[m.id] : [];
    if (CFG.MOSTRAR_SKUS_ERP) {
      tabsMeta.push(["skus", `SKUs (${motoSkus.length})`]);
    }

    function renderSkusTab() {
      if (!motoSkus.length) {
        return `<div class="spec-row"><span class="muted">Sin SKUs vinculados en Resultados.xlsx para esta moto.</span></div>`;
      }
      const q = normText(state.skuFilter || "");
      const list = q
        ? motoSkus.filter(x => normText(`${x[0]} ${x[1]} ${x[2]} ${x[3]} ${x[4]} ${x[5]}`).includes(q))
        : motoSkus;
      return `
        <div class="sku-toolbar">
          <span class="muted small">Mostrando <strong>${list.length}</strong> de ${motoSkus.length} SKUs (clic en el código para copiar)</span>
          <input type="text" class="sku-filter-input" id="skuFilterInput" value="${esc(state.skuFilter)}" placeholder="Filtrar SKU, rubro, marca..." />
        </div>
        <div class="sku-table-wrap">
          <table class="sku-table">
            <thead>
              <tr>
                <th>Tipo</th>
                <th>SKU</th>
                <th>Producto / Rubro</th>
                <th>Marca</th>
                <th>Descripción</th>
                <th>Años</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(x => `
                <tr>
                  <td class="muted">${esc(x[0])}</td>
                  <td><code style="cursor:pointer;" data-copy="${esc(x[1])}" title="Copiar SKU">${esc(x[1])}</code></td>
                  <td><strong>${esc(x[2] || "—")}</strong></td>
                  <td>${esc(x[3] || "—")}</td>
                  <td>${esc(x[4] || "—")}</td>
                  <td class="muted" style="white-space:nowrap;">${esc(x[5] || "—")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    const cortes = m.anios.cortes || [];
    const equivs = (m.equivalentes || []).map(eid => allMotos.find(x => x.id === eid)).filter(Boolean);
    const hasExtra = Boolean(m.notas || cortes.length || equivs.length || m.fuente || pat);

    const extraHtml = hasExtra
      ? `<details class="extra-details">
          <summary>Ver detalle${cortes.length ? ` (${cortes.length} cortes por pieza)` : ""}</summary>
          <div class="extra-details-body">
            ${pat ? `<div><strong>Patentamientos DNRPA/ACARA:</strong> ${(pat.hist || 0).toLocaleString("es-AR")} históricas · <strong>${(pat.y2026 || 0).toLocaleString("es-AR")}</strong> en 2026${pat.desde && pat.hasta ? ` (registrada ${pat.desde}–${pat.hasta})` : ""}${pat.acara && pat.acara.length ? `<br><span class="muted small">Denominación ACARA: ${esc(pat.acara.join(" / "))}</span>` : ""}</div>` : ""}
            ${m.notas ? `<div><strong>Notas:</strong> ${esc(m.notas)}</div>` : ""}
            ${cortes.length ? `
              <div>
                <strong>Cortes de año por pieza:</strong>
                <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px;">
                  ${cortes.map(c => {
                    const cStr = formatYearsERP(c.desde, c.hasta);
                    return `
                      <div class="corte-row">
                        <div>
                          <div class="corte-name">${esc(c.pieza)}</div>
                          <div class="corte-yrs">${esc(cStr)}</div>
                        </div>
                        <button class="btn btn-ghost btn-sm" data-copy="${esc(cStr)}">Copiar</button>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>` : ""}
            ${equivs.length ? `
              <div>
                <strong>Modelos equivalentes (${equivs.length}):</strong>
                <div class="equiv-chips" style="margin-top:6px;">
                  ${equivs.map(eq => `<button class="equiv-chip" data-goto-id="${esc(eq.id)}">${esc(eq.id)} · ${esc(eq.marca)} ${esc(eq.modelo)}</button>`).join("")}
                </div>
              </div>` : ""}
            ${m.fuente ? `<div class="muted small">Fuente: ${esc(m.fuente)}</div>` : ""}
          </div>
        </details>`
      : "";

    el.detailWorkspace.innerHTML = `
      <section class="ficha-header">
        <div class="ficha-top">
          <div>
            <div class="ficha-meta-row">
              <span class="tag t-indigo" style="cursor:pointer;" data-copy="${esc(m.id)}" title="Copiar ID">ID ${esc(m.id)}</span>
              ${estTag}
              ${refTag}
              ${patTag}
              <span class="muted small">${esc(m.segmento)} · ${esc(m.motor)}</span>
            </div>
            <h1 class="ficha-title">${esc(m.marca)} ${esc(m.modelo)}${esc(ver)}${esc(ccStr)}</h1>
          </div>
          <div class="ficha-header-right">
            ${(() => {
              const firstPhoto = (m.evolucion || []).find(ev => ev.foto);
              return firstPhoto
                ? `<img class="ficha-header-thumb" src="${esc(firstPhoto.foto)}" alt="${esc(m.modelo)}" title="Ver foto en grande" id="headerThumbZoom" />`
                : "";
            })()}
            <button class="btn btn-ghost btn-sm" id="btnEditCurrent">✏️ Editar</button>
          </div>
        </div>

        <div class="years-bar">
          <div class="years-bar-info">
            <div class="years-bar-lbl">Años ERP${m.anios.desde && m.anios.hasta ? ` (${m.anios.desde}–${m.anios.hasta})` : ""}</div>
            <div class="years-bar-code">${m._aniosERP ? esc(m._aniosERP) : "Sin años cargados"}</div>
          </div>
          <button class="btn btn-indigo btn-sm" data-copy="${esc(m._aniosERP)}" ${!m._aniosERP ? "disabled" : ""}>Copiar años</button>
        </div>
      </section>

      <div class="ficha-tabs">
        ${tabsMeta.map(([k, lbl]) => `<button class="ftab ${state.activeTab === k ? "active" : ""}" data-tab="${k}">${lbl}</button>`).join("")}
      </div>

      <section class="spec-panel">
        ${state.activeTab === "skus" && CFG.MOSTRAR_SKUS_ERP
          ? renderSkusTab()
          : state.activeTab === "evolucion"
            ? renderEvolucionTab()
            : renderRows(tabData[state.activeTab] || tabData.resumen)}
      </section>

      ${extraHtml}
    `;

    const skuInp = document.getElementById("skuFilterInput");
    if (skuInp) {
      skuInp.addEventListener("input", () => {
        state.skuFilter = skuInp.value;
        const pos = skuInp.selectionStart;
        renderDetail(id, "skus");
        const nextInp = document.getElementById("skuFilterInput");
        if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(pos, pos); }
      });
    }

    el.detailWorkspace.querySelectorAll("[data-copy]").forEach(b => {
      b.addEventListener("click", () => copyText(b.dataset.copy, "Copiado al portapapeles"));
    });
    el.detailWorkspace.querySelectorAll("[data-tab]").forEach(b => {
      b.addEventListener("click", () => renderDetail(id, b.dataset.tab));
    });
    el.detailWorkspace.querySelectorAll("[data-goto-id]").forEach(b => {
      b.addEventListener("click", () => { renderDetail(b.dataset.gotoId, "resumen"); renderList(); });
    });
    const btnEdit = document.getElementById("btnEditCurrent");
    if (btnEdit) btnEdit.addEventListener("click", () => openEditModal(m));
    const btnAddEvoFromTab = document.getElementById("btnAddEvoFromTab");
    if (btnAddEvoFromTab) btnAddEvoFromTab.addEventListener("click", () => openEditModal(m));
    const headerThumb = document.getElementById("headerThumbZoom");
    if (headerThumb) {
      headerThumb.addEventListener("click", () => {
        const firstPhoto = (m.evolucion || []).find(ev => ev.foto);
        if (firstPhoto) openLightbox(firstPhoto.foto, `${m.marca} ${m.modelo} · ${firstPhoto.anios} — ${firstPhoto.titulo}`);
      });
    }
    el.detailWorkspace.querySelectorAll("[data-zoom-evo]").forEach(img => {
      img.addEventListener("click", () => {
        const ev = (m.evolucion || [])[parseInt(img.dataset.zoomEvo, 10)];
        if (ev && ev.foto) openLightbox(ev.foto, `${m.marca} ${m.modelo} · ${ev.anios} — ${ev.titulo}`);
      });
    });
  }

  // ==================== EXPORTAR EXCEL (SheetJS) Y JSON ====================
  function getExportTarget() {
    if (selectedForExport.size > 0) return allMotos.filter(m => selectedForExport.has(m.id));
    return filteredMotos;
  }

  function writeTextWorkbook(aoa, sheetName, filename) {
    if (typeof window.XLSX === "undefined") return showToast("SheetJS no disponible");
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    // Forzar TODAS las celdas a Texto (@) preservando ceros iniciales
    const range = XLSX.utils.decode_range(ws["!ref"]);
    for (let R = range.s.r; R <= range.e.r; R++) {
      for (let C = range.s.c; C <= range.e.c; C++) {
        const addr = XLSX.utils.encode_cell({ r: R, c: C });
        if (!ws[addr]) ws[addr] = { t: "s", v: "", z: "@" };
        else { ws[addr].t = "s"; ws[addr].v = String(ws[addr].v ?? ""); ws[addr].z = "@"; }
      }
    }
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
    XLSX.writeFile(wb, filename);
  }

  function exportXlsxFichas() {
    const target = getExportTarget();
    if (!target.length) return showToast("No hay motos para exportar");
    const headers = [
      "ID Moto", "Marca", "Modelo", "Versión", "CC", "Motor", "Segmento",
      "Año Desde", "Año Hasta", "Años (Separados por \"-\")", "Estado", "Nivel", "Certeza",
      "Cubierta Delantera", "Cubierta Trasera", "Llanta Delantera", "Llanta Trasera", "Montaje",
      "Arquitectura", "Cilindrada Real", "Diámetro x Carrera", "Perno Pistón", "Refrigeración", "Alimentación",
      "Freno Delantero", "Freno Trasero",
      "Paso Transmisión", "Relación", "Anclaje Corona", "Eje Piñón", "Embrague",
      "Faro Delantero", "Faro Trasero", "Exclusiones Ópticas",
      "Encendido", "Estator", "Batería", "Bujía", "Filtro Aire", "Filtro Aceite", "Cables", "Notas"
    ];
    const aoa = [headers];
    for (const m of target) {
      const s = m.specs;
      aoa.push([
        m.id, m.marca, m.modelo, m.version, m.cc ? String(m.cc) : "", m.motor, m.segmento,
        m.anios.desde ? String(m.anios.desde) : "", m.anios.hasta ? String(m.anios.hasta) : "", m._aniosERP,
        m.estado, m.nivel, m.certeza,
        s.rodado.cubierta_del || "", s.rodado.cubierta_tras || "", s.rodado.llanta_del || "", s.rodado.llanta_tras || "", s.rodado.montaje || "",
        s.motor.arquitectura || "", s.motor.cilindrada_real || "", s.motor.cilindro_diametro || "", s.motor.perno_piston || "", s.motor.refrigeracion || "", s.motor.alimentacion || "",
        s.frenos.delantero || "", s.frenos.trasero || "",
        s.transmision.paso || "", s.transmision.relacion || "", s.transmision.anclaje_corona || "", s.transmision.eje_pinon || "", s.transmision.embrague || "",
        s.opticas.faro_del || "", s.opticas.faro_tras || "", s.opticas.exclusiones || "",
        s.electricos.encendido || "", s.electricos.estator || "", s.electricos.bateria || "", s.electricos.bujia || "",
        s.filtros.filtro_aire || "", s.filtros.filtro_aceite || "", s.filtros.cables || "", m.notas || ""
      ]);
    }
    writeTextWorkbook(aoa, "Fichas", `intercap_fichas_motos_${new Date().toISOString().slice(0, 10)}.xlsx`);
    el.exportBackdrop.hidden = true;
    showToast(`Exportadas ${target.length} fichas a Excel (.xlsx)`);
  }

  function exportXlsxAniosERP() {
    const target = getExportTarget();
    if (!target.length) return showToast("No hay motos para exportar");
    const aoa = [["ID Moto", "Descripción", "Años ( Separados por \"-\")"]];
    for (const m of target) {
      const ver = m.version && m.version !== "-" ? ` ${m.version}` : "";
      const cc = m.cc ? ` ${m.cc}` : "";
      aoa.push([m.id, `${m.marca} ${m.modelo}${ver}${cc}`.trim(), m._aniosERP]);
    }
    writeTextWorkbook(aoa, "Hoja1", `intercap_anios_erp_${new Date().toISOString().slice(0, 10)}.xlsx`);
    el.exportBackdrop.hidden = true;
    showToast(`Exportados ${target.length} modelos para ERP (.xlsx)`);
  }

  function exportJson() {
    const payload = {
      version: CFG.VERSION || "2.0.0",
      actualizado: new Date().toISOString().slice(0, 10),
      motos: allMotos.map(stripInternal)
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "motos.json";
    a.click();
    URL.revokeObjectURL(url);
    el.exportBackdrop.hidden = true;
    showToast("Descargado motos.json");
  }

  // ==================== IMPORTAR EXCEL O JSON CON VALIDACIÓN ====================
  function validateIncomingMotos(rows) {
    const errors = [];
    const seen = new Set();
    const existingMap = new Map(allMotos.map(m => [m.id, m]));
    const parsedMotos = [];
    let nuevas = 0, modificadas = 0;

    rows.forEach((raw, idx) => {
      const rowNum = idx + 2;
      let id = String(raw.id || "").trim().toUpperCase();
      if (/^\d{1,5}$/.test(id)) id = id.padStart(5, "0");

      if (!/^(\d{5}|NEW\d{2,4})$/.test(id)) {
        errors.push(`Fila ${rowNum}: ID Moto inválido ("${id}"). Debe tener 5 dígitos.`);
        return;
      }
      if (seen.has(id)) {
        errors.push(`Fila ${rowNum}: ID Moto duplicado (${id}).`);
        return;
      }
      seen.add(id);

      if (!validExcelIds.has(id) && !id.startsWith("NEW")) {
        errors.push(`Fila ${rowNum}: ID ${id} no existe en MODELOS Y AÑOS DE MOTOS.xlsx.`);
        return;
      }

      const d = raw.anios?.desde ? parseInt(raw.anios.desde, 10) : null;
      const h = raw.anios?.hasta ? parseInt(raw.anios.hasta, 10) : null;
      if (d && (d < CFG.ANIO_MIN || d > CFG.ANIO_MAX)) {
        errors.push(`Fila ${rowNum} (${id}): Año Desde ${d} fuera de rango (${CFG.ANIO_MIN}–${CFG.ANIO_MAX}).`);
        return;
      }
      if (h && (h < CFG.ANIO_MIN || h > CFG.ANIO_MAX)) {
        errors.push(`Fila ${rowNum} (${id}): Año Hasta ${h} fuera de rango (${CFG.ANIO_MIN}–${CFG.ANIO_MAX}).`);
        return;
      }
      if (d && h && d > h) {
        errors.push(`Fila ${rowNum} (${id}): Año Desde (${d}) es mayor que Año Hasta (${h}).`);
        return;
      }
      if (raw._rawYearsStr && /(^-|-$|--)/.test(raw._rawYearsStr.trim())) {
        errors.push(`Fila ${rowNum} (${id}): Guion suelto en cadena de años ("${raw._rawYearsStr}").`);
        return;
      }

      const norm = normalizeMoto({ ...raw, id });
      parsedMotos.push(norm);
      if (existingMap.has(id)) modificadas++;
      else nuevas++;
    });

    return { parsedMotos, nuevas, modificadas, errors };
  }

  function handleImportFile(file) {
    if (!file) return;
    const isJson = file.name.toLowerCase().endsWith(".json");
    const reader = new FileReader();

    reader.onload = (ev) => {
      try {
        let incoming = [];
        if (isJson) {
          const parsed = JSON.parse(ev.target.result);
          incoming = Array.isArray(parsed) ? parsed : (parsed.motos || []);
        } else {
          if (typeof window.XLSX === "undefined") return showToast("SheetJS no cargado");
          const wb = XLSX.read(new Uint8Array(ev.target.result), { type: "array" });
          const ws = wb.Sheets[wb.SheetNames[0]];
          const jsonRows = XLSX.utils.sheet_to_json(ws, { defval: "", raw: false });
          incoming = jsonRows.map(r => {
            const yearsStr = String(r['Años (Separados por "-")'] || r['Años ( Separados por "-")'] || "").trim();
            let d = parseInt(r["Año Desde"], 10) || null;
            let h = parseInt(r["Año Hasta"], 10) || null;
            if ((!d || !h) && yearsStr) {
              const nums = yearsStr.split("-").map(x => parseInt(x, 10)).filter(n => n >= 1970 && n <= 2035);
              if (nums.length) { d = d || Math.min(...nums); h = h || Math.max(...nums); }
            }
            return {
              id: r["ID Moto"] || r["Id"] || r["id"],
              marca: r["Marca"], modelo: r["Modelo"], version: r["Versión"] || "-",
              cc: r["CC"] || r["Cilindrada"], motor: r["Motor"] || "4T", segmento: r["Segmento"] || "",
              anios: { desde: d, hasta: h, cortes: [] },
              _rawYearsStr: yearsStr,
              estado: r["Estado"] || "", nivel: r["Nivel"] || "auditada", certeza: r["Certeza"] || "C2",
              fuente: `Importado de ${file.name}`,
              specs: {
                rodado: { cubierta_del: r["Cubierta Delantera"], cubierta_tras: r["Cubierta Trasera"], llanta_del: r["Llanta Delantera"], llanta_tras: r["Llanta Trasera"], montaje: r["Montaje"] },
                motor: { arquitectura: r["Arquitectura"], cilindrada_real: r["Cilindrada Real"], cilindro_diametro: r["Diámetro x Carrera"], perno_piston: r["Perno Pistón"], refrigeracion: r["Refrigeración"], alimentacion: r["Alimentación"] },
                frenos: { delantero: r["Freno Delantero"], trasero: r["Freno Trasero"] },
                transmision: { paso: r["Paso Transmisión"], relacion: r["Relación"], anclaje_corona: r["Anclaje Corona"], eje_pinon: r["Eje Piñón"], embrague: r["Embrague"] },
                opticas: { faro_del: r["Faro Delantero"], faro_tras: r["Faro Trasero"], exclusiones: r["Exclusiones Ópticas"] },
                electricos: { encendido: r["Encendido"], estator: r["Estator"], bateria: r["Batería"], bujia: r["Bujía"] },
                filtros: { filtro_aire: r["Filtro Aire"], filtro_aceite: r["Filtro Aceite"], cables: r["Cables"] }
              },
              notas: r["Notas"] || ""
            };
          });
        }

        const res = validateIncomingMotos(incoming);
        pendingImport = { ...res, isFullReplace: isJson && res.parsedMotos.length >= 1000 };

        el.importPreview.innerHTML = `
          <div class="import-summary">
            <div><strong>Archivo:</strong> ${esc(file.name)} (${incoming.length} filas leídas)</div>
            <div>• Motos válidas a actualizar: <strong>${res.modificadas}</strong> · Nuevas: <strong>${res.nuevas}</strong></div>
            <div>• Errores de validación: <strong style="color:${res.errors.length ? "var(--red)" : "var(--green)"}">${res.errors.length}</strong></div>
            ${res.errors.length ? `<div class="import-errors">${res.errors.slice(0, 15).map(e => `<div>• ${esc(e)}</div>`).join("")}${res.errors.length > 15 ? `<div>... y ${res.errors.length - 15} errores más.</div>` : ""}</div>` : ""}
          </div>
        `;
        el.importPreview.hidden = false;
        el.importActions.hidden = res.parsedMotos.length === 0;
      } catch (err) {
        showToast("Error leyendo el archivo: " + err.message);
      }
    };

    if (isJson) reader.readAsText(file);
    else reader.readAsArrayBuffer(file);
  }

  function applyPendingImport() {
    if (!pendingImport || !pendingImport.parsedMotos.length) return;
    if (pendingImport.isFullReplace) {
      allMotos = pendingImport.parsedMotos;
    } else {
      const map = new Map(allMotos.map(m => [m.id, m]));
      for (const m of pendingImport.parsedMotos) {
        const prev = map.get(m.id);
        if (prev) {
          // Conservar cortes y equivalentes si no vinieron en el Excel plano
          if (!m.anios.cortes.length && prev.anios.cortes.length) m.anios.cortes = prev.anios.cortes;
          if (!m.equivalentes.length && prev.equivalentes.length) m.equivalentes = prev.equivalentes;
        }
        map.set(m.id, m);
      }
      allMotos = [...map.values()];
    }
    sortMotos();
    saveData();
    populateSelects();
    applyFilters();
    if (state.activeId) renderDetail(state.activeId, state.activeTab);
    el.importBackdrop.hidden = true;
    showToast(`Importadas ${pendingImport.parsedMotos.length} motos. Podés descargar el motos.json actualizado en Exportar.`);
    pendingImport = null;
  }

  // ==================== PATENTAMIENTOS DNRPA / ACARA ====================
  function renderPatModal() {
    if (!el.patTableBody) return;
    const list = patData.sin_catalogar || [];
    const vinc = Object.keys(patData.por_id || {}).length;
    el.patSourceInfo.textContent = patData.fuente
      ? `${patData.fuente} (act. ${patData.actualizado || "—"})`
      : "Sin datos precargados. Podés subir un CSV mensual de DNRPA.";
    el.patStatsInfo.innerHTML = `<strong>${list.length.toLocaleString("es-AR")}</strong> modelos patentados en 2026 sin catalogar · <strong>${vinc.toLocaleString("es-AR")}</strong> motos vinculadas`;

    const q = normText(el.patSearchInput.value || "");
    const onlyCaract = el.chkPatConCaract.checked;
    const filtered = list.filter(it => {
      if (onlyCaract && !it.caract) return false;
      if (q && !normText(`${it.descripc} ${it.marca} ${it.modelo} ${it.cc}`).includes(q)) return false;
      return true;
    });

    if (!filtered.length) {
      el.patTableBody.innerHTML = `<tr><td colspan="6" class="muted" style="text-align:center;padding:18px;">Sin modelos para mostrar con ese filtro.</td></tr>`;
      return;
    }

    const slice = filtered.slice(0, 200);
    el.patTableBody.innerHTML = slice.map((it, idx) => {
      const yrs = it.desde && it.hasta ? `${it.desde}–${it.hasta}` : "2026";
      const hasC = it.caract ? ` <span class="tag t-pat" title="Incluye medidas de Caract patent">Ficha</span>` : "";
      return `
        <tr>
          <td><strong>${esc(it.descripc)}</strong>${hasC}</td>
          <td class="muted">${it.cc ? `${it.cc} cc` : "—"}</td>
          <td><strong>${(it.y2026 || 0).toLocaleString("es-AR")}</strong></td>
          <td class="muted">${(it.hist || 0).toLocaleString("es-AR")}</td>
          <td class="muted" style="white-space:nowrap;">${esc(yrs)}</td>
          <td><button type="button" class="btn btn-lime btn-sm" data-alta-pat="${idx}">＋ Alta</button></td>
        </tr>
      `;
    }).join("") + (filtered.length > 200 ? `<tr><td colspan="6" class="muted small" style="text-align:center;padding:10px;">Mostrando los primeros 200 de ${filtered.length.toLocaleString("es-AR")} resultados. Usá el buscador para filtrar.</td></tr>` : "");

    el.patTableBody.querySelectorAll("[data-alta-pat]").forEach(btn => {
      btn.addEventListener("click", () => {
        const it = slice[parseInt(btn.dataset.altaPat, 10)];
        if (!it) return;
        el.patBackdrop.hidden = true;
        openEditModalFromPat(it);
      });
    });
  }

  function openEditModalFromPat(it) {
    openEditModal(null);
    const f = el.motoForm;
    f.marca.value = it.marca || "";
    f.modelo.value = it.modelo || "";
    f.version.value = "-";
    f.cc.value = it.cc || "";
    f.desde.value = it.desde || 2026;
    f.hasta.value = Math.max(it.hasta || 2026, 2026);
    f.estado.value = "lanzamiento";
    f.certeza.value = "C2";
    const c = it.caract || {};
    if (c.segmento) f.segmento.value = c.segmento;
    if (c.cubierta_del) f.cubierta_del.value = c.cubierta_del;
    if (c.cubierta_tras) f.cubierta_tras.value = c.cubierta_tras;
    if (c.montaje) f.montaje.value = c.montaje;
    if (c.paso) f.paso.value = c.paso + (c.largo ? ` (${c.largo}L)` : "");
    if (c.alimentacion) f.alimentacion.value = c.alimentacion;
    if (c.refrigeracion) f.refrigeracion.value = c.refrigeracion;
    if (c.freno_del) f.freno_del.value = c.freno_del;
    if (c.freno_tras) f.freno_tras.value = c.freno_tras;
    f.notas.value = `Alta desde DNRPA/ACARA (${it.descripc}) · ${it.y2026} patentadas en 2026.`;
    updateFormYearsPreview();
  }

  function exportSinCatalogarXlsx() {
    const list = patData.sin_catalogar || [];
    if (!list.length) return showToast("No hay modelos sin catalogar para exportar");
    const aoa = [[
      "Modelo DNRPA / ACARA", "Marca", "Modelo", "CC", "Patentadas 2026", "Histórico",
      "Año Desde", "Año Hasta", "Cubierta Del.", "Cubierta Tras.", "Montaje", "Paso Cadena", "Freno Del.", "Freno Tras."
    ]];
    for (const it of list) {
      const c = it.caract || {};
      aoa.push([
        it.descripc, it.marca, it.modelo, it.cc ? String(it.cc) : "",
        String(it.y2026 || 0), String(it.hist || 0),
        String(it.desde || 2026), String(it.hasta || 2026),
        c.cubierta_del || "", c.cubierta_tras || "", c.montaje || "",
        c.paso ? `${c.paso}${c.largo ? ` (${c.largo}L)` : ""}` : "",
        c.freno_del || "", c.freno_tras || ""
      ]);
    }
    writeTextWorkbook(aoa, "SinCatalogar", `intercap_patentamientos_sin_catalogar_${new Date().toISOString().slice(0, 10)}.xlsx`);
    showToast(`Exportados ${list.length} modelos sin catalogar (.xlsx)`);
  }

  function handlePatCsvUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = ev.target.result;
        const lines = text.split(/\r?\n/);
        if (lines.length < 2) return showToast("CSV vacío");
        const sep = lines[0].includes(";") ? ";" : ",";
        const headers = lines[0].split(sep).map(h => h.replace(/^"|"$/g, "").trim().toLowerCase());
        const iMarca = headers.indexOf("mca_autom");
        const iMod = headers.indexOf("x_modelo");
        const iCc = headers.indexOf("n_cilindrada");
        const iFecha = headers.indexOf("f_inscripcion_inicial");
        if (iMarca < 0 || iMod < 0) return showToast("El CSV debe tener columnas mca_autom y x_modelo (formato DNRPA)");

        // Mapa rápido de motos existentes en catálogo
        const compactMap = new Map();
        for (const m of allMotos) {
          const v = m.version === "-" ? "" : m.version;
          const cc = m.cc ? String(m.cc) : "";
          [
            `${m.marca} ${m.modelo}`,
            `${m.marca} ${m.modelo} ${v}`,
            `${m.marca} ${m.modelo} ${cc}`,
            `${m.marca} ${m.modelo} ${cc} ${v}`,
            `${m.marca} ${m.modelo} ${v} ${cc}`
          ].forEach(k => {
            const ck = normText(k).replace(/[^a-z0-9]/g, "");
            if (ck && !compactMap.has(ck)) compactMap.set(ck, m.id);
          });
        }

        const agg = new Map();
        let rowsCount = 0;
        for (let i = 1; i < lines.length; i++) {
          const ln = lines[i];
          if (!ln) continue;
          const cols = ln.split(sep);
          const mk = (cols[iMarca] || "").replace(/^"|"$/g, "").trim().toUpperCase();
          const md = (cols[iMod] || "").replace(/^"|"$/g, "").trim().toUpperCase();
          if (!mk) continue;
          rowsCount++;
          const desc = `${mk} ${md}`.replace(/\s+/g, " ").trim();
          let a = agg.get(desc);
          if (!a) { a = { descripc: desc, marca: mk, modelo: md, cc: 0, count: 0, yr: 2026 }; agg.set(desc, a); }
          a.count++;
          if (!a.cc && iCc >= 0 && cols[iCc]) {
            const ccVal = parseInt(cols[iCc].replace(/^"|"$/g, ""), 10);
            if (ccVal > 0 && ccVal < 3000) a.cc = ccVal;
          }
          if (iFecha >= 0 && cols[iFecha]) {
            const ym = cols[iFecha].match(/(20\d{2})/);
            if (ym) a.yr = parseInt(ym[1], 10);
          }
        }

        const sinMap = new Map((patData.sin_catalogar || []).map(x => [x.descripc, x]));
        let nuevasDetectadas = 0;
        for (const a of agg.values()) {
          const ck = normText(a.descripc).replace(/[^a-z0-9]/g, "");
          const matchedId = compactMap.get(ck);
          if (matchedId) {
            if (!patData.por_id[matchedId]) patData.por_id[matchedId] = { hist: 0, y2026: 0, desde: a.yr, hasta: a.yr, acara: [a.descripc] };
            patData.por_id[matchedId].hist += a.count;
            if (a.yr === 2026) patData.por_id[matchedId].y2026 += a.count;
            if (a.yr > patData.por_id[matchedId].hasta) patData.por_id[matchedId].hasta = a.yr;
          } else {
            let ex = sinMap.get(a.descripc);
            if (ex) {
              ex.y2026 += a.count;
              ex.hist += a.count;
              if (!ex.cc && a.cc) ex.cc = a.cc;
            } else {
              ex = { descripc: a.descripc, marca: a.marca, modelo: a.modelo, cc: a.cc, y2026: a.count, hist: a.count, desde: a.yr, hasta: a.yr };
              sinMap.set(a.descripc, ex);
              nuevasDetectadas++;
            }
          }
        }

        patData.sin_catalogar = [...sinMap.values()].sort((x, y) => (y.y2026 || 0) - (x.y2026 || 0));
        patData.fuente = `${patData.fuente ? patData.fuente + " + " : ""}${file.name}`;
        updatePatKpi();
        renderPatModal();
        if (state.activeId) renderDetail(state.activeId, state.activeTab);
        showToast(`CSV procesado: ${rowsCount.toLocaleString("es-AR")} patentamientos · ${nuevasDetectadas} modelos nuevos`);
      } catch (err) {
        showToast("Error leyendo CSV: " + err.message);
      }
    };
    reader.readAsText(file, "ISO-8859-1");
  }

  // ==================== MODAL EDICIÓN / ALTA ====================
  function updateFormYearsPreview() {
    el.formYearsPreview.textContent = formatYearsERP(el.motoForm.desde.value, el.motoForm.hasta.value) || "—";
  }

  function openLightbox(src, caption) {
    if (!el.imgLightbox) return;
    el.lightboxImg.src = src;
    el.lightboxCaption.textContent = caption || "";
    el.imgLightbox.hidden = false;
  }

  function addEvoEditorRow(ev) {
    if (!el.evoEditorList) return;
    const item = ev || { anios: "", titulo: "", cambios: "", foto: "" };
    const div = document.createElement("div");
    div.className = "evo-editor-row";
    div.innerHTML = `
      <div class="evo-editor-top">
        <label>Años (ej. 2018–2023)<input type="text" class="evo-in-anios" value="${esc(item.anios)}" placeholder="2024–2026" /></label>
        <label>Generación / Título<input type="text" class="evo-in-titulo" value="${esc(item.titulo)}" placeholder="ej. Restyling Full LED" /></label>
        <button type="button" class="btn btn-danger-outline btn-sm evo-btn-del" title="Quitar">✕</button>
      </div>
      <label>Cambios en repuestos / estética<input type="text" class="evo-in-cambios" value="${esc(item.cambios)}" placeholder="ej. Cambia óptica delantera a LED, tablero digital y ficha eléctrica" /></label>
      <div class="evo-photo-row">
        <label>URL de foto (o subir imagen)<input type="text" class="evo-in-foto" value="${esc(item.foto)}" placeholder="https://... o img/motos/..." /></label>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer;flex-direction:row;">
          📷 Subir foto
          <input type="file" class="evo-in-file" accept="image/*" hidden />
        </label>
      </div>
    `;
    div.querySelector(".evo-btn-del").addEventListener("click", () => div.remove());
    div.querySelector(".evo-in-file").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evLoad) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 720;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          div.querySelector(".evo-in-foto").value = canvas.toDataURL("image/jpeg", 0.78);
          showToast("Imagen optimizada y lista para guardar");
        };
        img.src = evLoad.target.result;
      };
      reader.readAsDataURL(file);
    });
    el.evoEditorList.appendChild(div);
  }

  function readEvoEditorRows() {
    if (!el.evoEditorList) return [];
    const rows = [];
    el.evoEditorList.querySelectorAll(".evo-editor-row").forEach(div => {
      const anios = div.querySelector(".evo-in-anios").value.trim();
      const titulo = div.querySelector(".evo-in-titulo").value.trim();
      const cambios = div.querySelector(".evo-in-cambios").value.trim();
      const foto = div.querySelector(".evo-in-foto").value.trim();
      if (anios || titulo || cambios || foto) rows.push({ anios, titulo, cambios, foto });
    });
    return rows;
  }

  function openEditModal(moto) {
    const f = el.motoForm;
    f.reset();
    if (el.evoEditorList) el.evoEditorList.innerHTML = "";
    const isNew = !moto;
    el.editModalTitle.textContent = isNew ? "Agregar nueva moto" : `Editar · ${moto.id} (${moto.marca} ${moto.modelo})`;
    f.dataset.mode = isNew ? "new" : "edit";

    if (isNew) {
      f.id.readOnly = false;
      f.id.value = "NEW" + String(allMotos.filter(m => m.id.startsWith("NEW")).length + 1).padStart(2, "0");
      f.estado.value = "lanzamiento";
      f.certeza.value = "C2";
      f.desde.value = 2025;
      f.hasta.value = 2027;
    } else {
      f.id.readOnly = true;
      f.id.value = moto.id;
      f.marca.value = moto.marca;
      f.modelo.value = moto.modelo;
      f.version.value = moto.version || "-";
      f.cc.value = moto.cc || "";
      f.motor.value = moto.motor || "4T";
      f.segmento.value = moto.segmento || "";
      f.desde.value = moto.anios.desde || "";
      f.hasta.value = moto.anios.hasta || "";
      f.estado.value = moto.estado || "vigente";
      f.certeza.value = ["C1", "C2", "C3", "C4"].includes(moto.certeza) ? moto.certeza : "C2";
      const s = moto.specs;
      f.cubierta_del.value = s.rodado.cubierta_del || "";
      f.cubierta_tras.value = s.rodado.cubierta_tras || "";
      f.llanta_del.value = s.rodado.llanta_del || "";
      f.llanta_tras.value = s.rodado.llanta_tras || "";
      f.montaje.value = s.rodado.montaje || "";
      f.arquitectura.value = s.motor.arquitectura || "";
      f.cilindrada_real.value = s.motor.cilindrada_real || "";
      f.cilindro_diametro.value = s.motor.cilindro_diametro || "";
      f.perno_piston.value = s.motor.perno_piston || "";
      f.refrigeracion.value = s.motor.refrigeracion || "";
      f.alimentacion.value = s.motor.alimentacion || "";
      f.freno_del.value = s.frenos.delantero || "";
      f.freno_tras.value = s.frenos.trasero || "";
      f.paso.value = s.transmision.paso || "";
      f.relacion.value = s.transmision.relacion || "";
      f.anclaje_corona.value = s.transmision.anclaje_corona || "";
      f.embrague.value = s.transmision.embrague || "";
      f.faro_del.value = s.opticas.faro_del || "";
      f.faro_tras.value = s.opticas.faro_tras || "";
      f.exclusiones.value = s.opticas.exclusiones || "";
      f.encendido.value = s.electricos.encendido || "";
      f.bateria.value = s.electricos.bateria || "";
      f.bujia.value = s.electricos.bujia || "";
      f.filtro_aceite.value = s.filtros.filtro_aceite || "";
      f.notas.value = moto.notas || "";
      (moto.evolucion || []).forEach(ev => addEvoEditorRow(ev));
    }
    updateFormYearsPreview();
    el.editBackdrop.hidden = false;
  }

  function resetFilters() {
    state.query = ""; state.marca = ""; state.estado = ""; state.segmento = ""; state.anio = ""; state.motor = "";
    el.searchInput.value = ""; el.filterMarca.value = ""; el.filterEstado.value = "";
    el.filterSegmento.value = ""; el.filterAnio.value = ""; el.filterMotor.value = "";
    applyFilters();
  }

  function bindEvents() {
    el.logoReset.addEventListener("click", resetFilters);
    el.btnResetFiltros.addEventListener("click", resetFilters);
    el.searchInput.addEventListener("input", () => { state.query = el.searchInput.value; applyFilters(); });
    el.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        state.query = el.searchInput.value;
        applyFilters();
        if (filteredMotos.length > 0) {
          renderDetail(filteredMotos[0].id, state.activeTab);
          renderList();
        }
      }
    });
    el.btnClearSearch.addEventListener("click", () => { state.query = ""; el.searchInput.value = ""; applyFilters(); });
    el.filterMarca.addEventListener("change", () => { state.marca = el.filterMarca.value; applyFilters(); });
    el.filterEstado.addEventListener("change", () => { state.estado = el.filterEstado.value; applyFilters(); });
    el.filterSegmento.addEventListener("change", () => { state.segmento = el.filterSegmento.value; applyFilters(); });
    el.filterAnio.addEventListener("input", () => { state.anio = el.filterAnio.value; applyFilters(); });
    el.filterMotor.addEventListener("change", () => { state.motor = el.filterMotor.value; applyFilters(); });

    el.btnPrevPage.addEventListener("click", () => { if (state.page > 1) { state.page--; renderList(); } });
    el.btnNextPage.addEventListener("click", () => {
      if (state.page < Math.ceil(filteredMotos.length / PAGE_SIZE)) { state.page++; renderList(); }
    });

    el.motoList.addEventListener("click", (e) => {
      const chk = e.target.closest(".moto-row-chk");
      if (chk) {
        if (chk.checked) selectedForExport.add(chk.dataset.chkId);
        else selectedForExport.delete(chk.dataset.chkId);
        updateSelectionUI();
        return;
      }
      const row = e.target.closest(".moto-row");
      if (row) { state.skuFilter = ""; renderDetail(row.dataset.id, "resumen"); renderList(); }
    });

    el.chkSelectVisible.addEventListener("change", () => {
      const start = (state.page - 1) * PAGE_SIZE;
      for (const m of filteredMotos.slice(start, start + PAGE_SIZE)) {
        if (el.chkSelectVisible.checked) selectedForExport.add(m.id);
        else selectedForExport.delete(m.id);
      }
      updateSelectionUI();
      renderList();
    });

    el.btnClearSelection.addEventListener("click", () => { selectedForExport.clear(); updateSelectionUI(); renderList(); });

    // Patentamientos modal
    if (el.btnPatentamientos) {
      el.btnPatentamientos.addEventListener("click", () => {
        el.patSearchInput.value = "";
        renderPatModal();
        el.patBackdrop.hidden = false;
      });
      el.btnClosePat.addEventListener("click", () => { el.patBackdrop.hidden = true; });
      el.patSearchInput.addEventListener("input", renderPatModal);
      el.chkPatConCaract.addEventListener("change", renderPatModal);
      el.btnExpSinCatalogar.addEventListener("click", exportSinCatalogarXlsx);
      el.inputPatCsv.addEventListener("change", (e) => {
        handlePatCsvUpload(e.target.files[0]);
        e.target.value = "";
      });
    }

    // Export modal
    el.btnExportar.addEventListener("click", () => {
      const n = getExportTarget().length;
      el.exportScopeText.textContent = selectedForExport.size > 0
        ? `Exportando ${n} motos seleccionadas.`
        : `Exportando ${n.toLocaleString("es-AR")} motos visibles con los filtros actuales.`;
      el.exportBackdrop.hidden = false;
    });
    el.btnCloseExport.addEventListener("click", () => { el.exportBackdrop.hidden = true; });
    el.btnExpXlsxFichas.addEventListener("click", exportXlsxFichas);
    el.btnExpXlsxERP.addEventListener("click", exportXlsxAniosERP);
    el.btnExpJson.addEventListener("click", exportJson);

    // Import modal
    el.btnImportar.addEventListener("click", () => {
      el.inputImportFile.value = "";
      el.importPreview.hidden = true;
      el.importActions.hidden = true;
      pendingImport = null;
      el.importBackdrop.hidden = false;
    });
    el.btnCloseImport.addEventListener("click", () => { el.importBackdrop.hidden = true; });
    el.btnCancelImport.addEventListener("click", () => { el.importBackdrop.hidden = true; });
    el.inputImportFile.addEventListener("change", (e) => handleImportFile(e.target.files[0]));
    el.btnConfirmImport.addEventListener("click", applyPendingImport);
    el.btnResetLocal.addEventListener("click", () => {
      if (!confirm("¿Restaurar los datos originales y borrar las ediciones de este navegador?")) return;
      localStorage.removeItem(STORAGE_KEY);
      loadData();
      populateSelects();
      applyFilters();
      if (allMotos[0]) renderDetail(allMotos[0].id, "resumen");
      el.importBackdrop.hidden = true;
      showToast("Datos restaurados");
    });

    // Edit modal
    el.btnNuevaMoto.addEventListener("click", () => openEditModal(null));
    el.btnCloseEdit.addEventListener("click", () => { el.editBackdrop.hidden = true; });
    el.btnCancelEdit.addEventListener("click", () => { el.editBackdrop.hidden = true; });
    if (el.btnAddEvoRow) el.btnAddEvoRow.addEventListener("click", () => addEvoEditorRow());
    if (el.btnCloseLightbox) el.btnCloseLightbox.addEventListener("click", () => { el.imgLightbox.hidden = true; });
    if (el.imgLightbox) el.imgLightbox.addEventListener("click", (e) => { if (e.target === el.imgLightbox) el.imgLightbox.hidden = true; });
    el.motoForm.desde.addEventListener("input", updateFormYearsPreview);
    el.motoForm.hasta.addEventListener("input", updateFormYearsPreview);

    el.motoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = el.motoForm;
      const id = f.id.value.trim().toUpperCase();
      const d = parseInt(f.desde.value, 10) || null;
      const h = parseInt(f.hasta.value, 10) || null;
      if (d && h && d > h) return showToast("Año Desde no puede ser mayor que Año Hasta");

      const prev = allMotos.find(x => x.id === id);
      if (f.dataset.mode === "new" && prev) return showToast(`El ID ${id} ya existe`);

      const updated = normalizeMoto({
        id,
        marca: f.marca.value,
        modelo: f.modelo.value,
        version: f.version.value || "-",
        cc: f.cc.value,
        motor: f.motor.value,
        segmento: f.segmento.value || "Sin clasificar",
        anios: { desde: d, hasta: h, cortes: prev?.anios?.cortes || [] },
        estado: f.estado.value,
        nivel: "auditada",
        certeza: f.certeza.value,
        fuente: "Editado por usuario",
        equivalentes: prev?.equivalentes || [],
        specs: {
          rodado: { cubierta_del: f.cubierta_del.value.trim(), cubierta_tras: f.cubierta_tras.value.trim(), llanta_del: f.llanta_del.value.trim(), llanta_tras: f.llanta_tras.value.trim(), montaje: f.montaje.value.trim() },
          motor: { arquitectura: f.arquitectura.value.trim(), cilindrada_real: f.cilindrada_real.value.trim(), cilindro_diametro: f.cilindro_diametro.value.trim(), perno_piston: f.perno_piston.value.trim(), refrigeracion: f.refrigeracion.value.trim(), alimentacion: f.alimentacion.value.trim() },
          frenos: { delantero: f.freno_del.value.trim(), trasero: f.freno_tras.value.trim() },
          transmision: { paso: f.paso.value.trim(), relacion: f.relacion.value.trim(), anclaje_corona: f.anclaje_corona.value.trim(), eje_pinon: prev?.specs?.transmision?.eje_pinon || "", embrague: f.embrague.value.trim() },
          opticas: { faro_del: f.faro_del.value.trim(), faro_tras: f.faro_tras.value.trim(), exclusiones: f.exclusiones.value.trim() },
          electricos: { encendido: f.encendido.value.trim(), estator: prev?.specs?.electricos?.estator || "", bateria: f.bateria.value.trim(), bujia: f.bujia.value.trim() },
          filtros: { filtro_aire: prev?.specs?.filtros?.filtro_aire || "", filtro_aceite: f.filtro_aceite.value.trim(), cables: prev?.specs?.filtros?.cables || "" }
        },
        evolucion: readEvoEditorRows(),
        notas: f.notas.value.trim()
      });

      if (prev) {
        const idx = allMotos.findIndex(x => x.id === id);
        allMotos[idx] = updated;
      } else {
        allMotos.push(updated);
      }
      sortMotos();
      saveData();
      populateSelects();
      applyFilters();
      el.editBackdrop.hidden = true;
      renderDetail(id, "resumen");
      renderList();
      showToast(`Ficha ${id} guardada`);
    });

    // Atajos teclado
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === "Escape") {
        el.exportBackdrop.hidden = true;
        el.importBackdrop.hidden = true;
        el.editBackdrop.hidden = true;
        if (el.patBackdrop) el.patBackdrop.hidden = true;
        if (el.imgLightbox) el.imgLightbox.hidden = true;
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName) && el.editBackdrop.hidden && (!el.patBackdrop || el.patBackdrop.hidden)) {
        if (!filteredMotos.length) return;
        const idx = filteredMotos.findIndex(m => m.id === state.activeId);
        const nextIdx = e.key === "ArrowDown" ? Math.min(filteredMotos.length - 1, idx + 1) : Math.max(0, idx - 1);
        if (filteredMotos[nextIdx]) {
          e.preventDefault();
          state.page = Math.floor(nextIdx / PAGE_SIZE) + 1;
          renderDetail(filteredMotos[nextIdx].id, state.activeTab);
          renderList();
        }
      }
    });
  }

  // Init
  loadData();
  populateSelects();
  updateSelectionUI();
  applyFilters();
  bindEvents();

  const initial = allMotos.find(m => m.id === "00204") || allMotos[0];
  if (initial) {
    renderDetail(initial.id, "resumen");
    renderList();
  }
})();
