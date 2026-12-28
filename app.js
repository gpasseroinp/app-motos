// e-biz INTERCAP · Workbench Técnico de Motos y Repuestos AR
(function () {
  const STORAGE_KEY = "intercap_app_motos_custom_v1";
  const PAGE_SIZE = 60;

  let allMotos = [];
  let filteredMotos = [];
  let selectedForExport = new Set();
  let customStore = { overrides: {}, extras: [] };

  const state = {
    query: "",
    preset: "all",
    marca: "",
    segmento: "",
    anio: "",
    motor: "",
    page: 1,
    activeId: null,
    activeTab: "general",
    skuFilter: ""
  };

  const el = {
    kpiTotal: document.getElementById("kpiTotal"),
    kpiConSku: document.getElementById("kpiConSku"),
    kpiAuditadas: document.getElementById("kpiAuditadas"),
    kpiSeleccion: document.getElementById("kpiSeleccion"),
    logoReset: document.getElementById("logoReset"),
    searchInput: document.getElementById("searchInput"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    quickPills: document.getElementById("quickPills"),
    filterMarca: document.getElementById("filterMarca"),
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
    // Modals
    btnNuevaMoto: document.getElementById("btnNuevaMoto"),
    btnExportarERP: document.getElementById("btnExportarERP"),
    btnBackupJson: document.getElementById("btnBackupJson"),
    editBackdrop: document.getElementById("editBackdrop"),
    editModalTitle: document.getElementById("editModalTitle"),
    btnCloseEdit: document.getElementById("btnCloseEdit"),
    btnCancelEdit: document.getElementById("btnCancelEdit"),
    motoForm: document.getElementById("motoForm"),
    formPlataforma: document.getElementById("formPlataforma"),
    formYearsPreview: document.getElementById("formYearsPreview"),
    backupBackdrop: document.getElementById("backupBackdrop"),
    btnCloseBackup: document.getElementById("btnCloseBackup"),
    btnDownloadJson: document.getElementById("btnDownloadJson"),
    btnTriggerImportJson: document.getElementById("btnTriggerImportJson"),
    inputImportJson: document.getElementById("inputImportJson"),
    btnResetLocal: document.getElementById("btnResetLocal"),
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
    showToast._t = setTimeout(() => { el.toast.hidden = true; }, 2400);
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

  function loadCustomStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        customStore = { overrides: parsed.overrides || {}, extras: Array.isArray(parsed.extras) ? parsed.extras : [] };
      }
    } catch (e) { console.warn(e); }
  }

  function saveCustomStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customStore));
  }

  function mergeSpecs(base, ov1, ov2) {
    const secs = ["rodado", "motor", "frenos", "transmision", "electricos", "opticas", "filtros_cables"];
    const out = {};
    for (const s of secs) out[s] = Object.assign({}, base?.[s] || {}, ov1?.[s] || {}, ov2?.[s] || {});
    return out;
  }

  function buildCatalog() {
    const excelMotos = Array.isArray(window.CATALOGO_MOTOS_EXCEL) ? window.CATALOGO_MOTOS_EXCEL : [];
    const fichasPorId = window.FICHAS_POR_ID || {};
    const plataformas = window.PLATAFORMAS_BASE || {};
    const veniderasDefault = Array.isArray(window.MOTOS_VENIDERAS_DEFAULT) ? window.MOTOS_VENIDERAS_DEFAULT : [];
    const repuestosErp = window.REPUESTOS_ERP_POR_MOTO || {};
    const farosGiga = window.FAROS_GIGA_POR_ID || {};
    const corrAnios = window.CORRECCIONES_ANIOS_POR_ID || {};

    const byId = new Map();
    for (const m of excelMotos) byId.set(m.id, { ...m, origen: "excel" });
    for (const m of veniderasDefault) if (!byId.has(m.id)) byId.set(m.id, { ...m, origen: "venidera" });
    for (const m of customStore.extras) byId.set(m.id, { ...m, origen: "usuario" });

    const list = [];
    for (const raw of byId.values()) {
      const baseFicha = fichasPorId[raw.id] || null;
      const userOv = customStore.overrides[raw.id] || null;
      const corr = corrAnios[raw.id] || null;
      const specificRule = (!baseFicha && typeof window.buscarFichaEspecifica === "function")
        ? window.buscarFichaEspecifica(raw)
        : null;
      const autoClass = (!baseFicha && !specificRule && typeof window.clasificarMoto === "function")
        ? window.clasificarMoto(raw)
        : null;

      const platKey = (userOv && userOv.plataforma !== undefined)
        ? userOv.plataforma
        : ((baseFicha && baseFicha.plataforma) || raw.plataforma || (autoClass && autoClass.plataforma) || "");
      const plat = platKey ? plataformas[platKey] : null;

      const baseSpecs = specificRule ? specificRule.specs : plat;
      const specs = mergeSpecs(baseSpecs, baseFicha?.overrides || autoClass?.overrides || {}, userOv?.overrides || {});

      const rawParts = [
        ...(Array.isArray(repuestosErp[raw.id]) ? repuestosErp[raw.id] : []),
        ...(Array.isArray(farosGiga[raw.id]) ? farosGiga[raw.id] : [])
      ];
      const seenSkus = new Set();
      const erpParts = rawParts.filter(p => {
        const key = `${p.sku}|${p.rubro}`;
        if (seenSkus.has(p.sku) || seenSkus.has(key)) return false;
        seenSkus.add(p.sku);
        return true;
      });

      if (raw.cubiertas_erp && !baseFicha && !userOv && !specificRule) {
        specs.rodado.cubierta_del = `${raw.cubiertas_erp} (ERP Intercap)`;
      }

      // Prioridad estricta de años: 1) Edición usuario -> 2) Corrección auditada por ID -> 3) Ficha por ID -> 4) Regla unívoca -> 5) Excel
      const desde = (userOv && userOv.desde !== undefined)
        ? userOv.desde
        : (corr ? corr.desde : ((baseFicha && baseFicha.desde) || (specificRule && specificRule.desde) || raw.desde || null));
      const hasta = (userOv && userOv.hasta !== undefined)
        ? userOv.hasta
        : (corr ? corr.hasta : ((baseFicha && baseFicha.hasta) || (specificRule && specificRule.hasta) || raw.hasta || null));

      let estado = (userOv && userOv.estado) || (corr && corr.estado) || (baseFicha && baseFicha.estado) || (specificRule && specificRule.estado) || raw.estado || "";
      if (!estado && hasta) {
        if (desde >= 2024) estado = "lanzamiento";
        else if (hasta >= 2024) estado = "vigente";
        else estado = "discontinuada";
      }

      const isEspecifica = Boolean(baseFicha || specificRule || corr || userOv || raw.origen === "venidera");
      const nivelFicha = isEspecifica ? "especifica" : (erpParts.length > 0 ? "erp" : "plataforma");

      const baseNotas = (userOv && userOv.notas !== undefined) ? userOv.notas : (baseFicha?.notas || raw.notas || "");
      const notas = (corr && corr.nota_anio && !baseNotas.includes(corr.nota_anio))
        ? (baseNotas ? `${baseNotas} · ${corr.nota_anio}` : corr.nota_anio)
        : baseNotas;

      const moto = {
        id: raw.id,
        marca: (userOv?.marca || raw.marca || "").toUpperCase(),
        modelo: (userOv?.modelo || raw.modelo || "").toUpperCase(),
        version: (userOv?.version !== undefined ? userOv.version : (raw.version || "-")),
        cc: userOv?.cc !== undefined ? userOv.cc : (raw.cc || 0),
        motor: userOv?.motor || raw.motor || "4T",
        desde,
        hasta,
        añosERP: formatYearsERP(desde, hasta),
        estado,
        certeza: userOv?.certeza || corr?.certeza || baseFicha?.certeza || specificRule?.certeza || (erpParts.length > 0 ? "C1-ERP" : "Ref."),
        plataforma: platKey,
        plataformaNombre: specificRule ? specificRule.nombre : (plat ? plat.nombre : ""),
        segmento: specificRule ? specificRule.segmento : (plat ? plat.segmento : "Personalizada"),
        cortes_pieza: baseFicha?.cortes_pieza || [],
        equivalentes: baseFicha?.equivalentes || [],
        erpParts,
        notas,
        nivelFicha,
        isEspecifica,
        specs
      };

      const partsSearch = erpParts.map(p => `${p.sku} ${p.rubro} ${p.marca} ${p.desc} ${p.medida} ${p.equivs}`).join(" ");
      moto._search = [
        moto.id, moto.marca, moto.modelo, moto.version, moto.cc,
        moto.segmento, moto.añosERP, moto.notas, partsSearch,
        Object.values(specs).map(s => Object.values(s).join(" ")).join(" ")
      ].join(" ").toLowerCase();

      list.push(moto);
    }

    list.sort((a, b) => {
      const score = (x) => (x.isEspecifica ? 2 : 0) + (x.erpParts.length > 0 ? 1 : 0);
      if (score(b) !== score(a)) return score(b) - score(a);
      if (a.marca !== b.marca) return a.marca.localeCompare(b.marca);
      if (a.modelo !== b.modelo) return a.modelo.localeCompare(b.modelo);
      return a.id.localeCompare(b.id);
    });

    allMotos = list;
  }

  function populateSelects() {
    const marcas = [...new Set(allMotos.map(m => m.marca).filter(Boolean))].sort();
    el.filterMarca.innerHTML = `<option value="">Marca (${marcas.length})</option>` +
      marcas.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join("");

    const segs = [...new Set(allMotos.map(m => m.segmento).filter(Boolean))].sort();
    el.filterSegmento.innerHTML = `<option value="">Segmento</option>` +
      segs.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("");

    const plats = window.PLATAFORMAS_BASE || {};
    el.formPlataforma.innerHTML = `<option value="">(Personalizada / Sin plantilla)</option>` +
      Object.entries(plats).map(([k, p]) => `<option value="${k}">${esc(p.nombre)}</option>`).join("");
  }

  function updateKPIs() {
    el.kpiTotal.textContent = allMotos.length.toLocaleString("es-AR");
    el.kpiConSku.textContent = allMotos.filter(m => m.erpParts.length > 0).length.toLocaleString("es-AR");
    el.kpiAuditadas.textContent = allMotos.filter(m => m.isEspecifica).length.toLocaleString("es-AR");
    el.kpiSeleccion.textContent = selectedForExport.size;
    el.btnClearSelection.hidden = selectedForExport.size === 0;
  }

  function applyFilters() {
    const q = state.query.trim().toLowerCase();
    const anio = parseInt(state.anio, 10);
    el.btnClearSearch.hidden = !q;

    filteredMotos = allMotos.filter(m => {
      if (state.preset === "skus" && m.erpParts.length === 0) return false;
      if (state.preset === "auditadas" && !m.isEspecifica) return false;
      if (state.preset === "vigentes" && m.estado !== "vigente") return false;
      if (state.preset === "lanzamiento" && m.estado !== "lanzamiento") return false;
      if (state.preset === "seleccion" && !selectedForExport.has(m.id)) return false;
      if (state.marca && m.marca !== state.marca) return false;
      if (state.segmento && m.segmento !== state.segmento) return false;
      if (state.motor && m.motor !== state.motor) return false;
      if (anio && (!m.desde || !m.hasta || anio < m.desde || anio > m.hasta)) return false;
      if (q) {
        const tokens = q.split(/\s+/);
        for (const t of tokens) if (!m._search.includes(t)) return false;
      }
      return true;
    });

    state.page = 1;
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
      el.motoList.innerHTML = `<div class="muted small" style="padding:20px;text-align:center;">Sin resultados para estos filtros.</div>`;
      return;
    }

    el.motoList.innerHTML = slice.map(m => {
      const ver = m.version && m.version !== "-" ? ` ${m.version}` : "";
      const ccStr = m.cc ? ` ${m.cc}` : "";
      const isAct = m.id === state.activeId;
      const isSel = selectedForExport.has(m.id);
      const yrs = (m.desde && m.hasta) ? `${m.desde}–${m.hasta}` : "";
      return `
        <div class="moto-row ${isAct ? "active" : ""}" data-id="${esc(m.id)}">
          <input type="checkbox" class="moto-row-chk" data-chk-id="${esc(m.id)}" ${isSel ? "checked" : ""} />
          <div class="moto-row-main">
            <div class="moto-row-top">
              <span class="moto-row-name">${esc(m.marca)} ${esc(m.modelo)}${esc(ver)}${esc(ccStr)}</span>
              ${m.erpParts.length > 0 ? `<span class="sku-dot">${m.erpParts.length} SKUs</span>` : ""}
            </div>
            <div class="moto-row-sub">
              <span><span class="id-tag">${esc(m.id)}</span> · ${esc(m.segmento)}</span>
              <span>${esc(yrs)}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderSpecCard(title, icon, rows) {
    const valid = rows.filter(([, v]) => v);
    if (!valid.length) return "";
    return `
      <div class="spec-card">
        <h3><span>${icon}</span> ${esc(title)}</h3>
        ${valid.map(([l, v]) => `
          <div class="spec-row">
            <span class="spec-lbl">${esc(l)}</span>
            <span class="spec-val">${esc(v)}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderSkuTable(parts, filterText) {
    if (!parts.length) {
      return `<div class="alert alert-sky">Esta moto todavía no tiene SKUs vinculados en las planillas ERP cargadas (<code>004 - PARTES RUEDA</code>, <code>TITULOS</code> o <code>Faros GIGA</code>). Podés consultar todas sus medidas y códigos de catálogo en las tarjetas técnicas.</div>`;
    }
    const q = (filterText || "").trim().toLowerCase();
    const list = q
      ? parts.filter(p => `${p.sku} ${p.rubro} ${p.marca} ${p.desc} ${p.medida} ${p.equivs}`.toLowerCase().includes(q))
      : parts;

    return `
      <div class="sku-panel">
        <div class="sku-panel-head">
          <h3>🔧 SKUs ERP Intercap vinculados (${list.length} de ${parts.length})</h3>
          <input type="text" class="sku-filter-input" id="skuFilterInput" value="${esc(filterText || "")}" placeholder="Filtrar SKU, rubro, ORA, EBC..." />
        </div>
        <div class="sku-table-wrap">
          <table class="sku-table">
            <thead>
              <tr>
                <th>SKU ERP</th>
                <th>Rubro</th>
                <th>Marca</th>
                <th>Descripción</th>
                <th>Medida</th>
                <th>Equivalencias (ORA / Litton / Fras-le / EBC)</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(p => `
                <tr>
                  <td><code style="cursor:pointer;" data-copy="${esc(p.sku)}" title="Clic para copiar SKU">${esc(p.sku)}</code></td>
                  <td><span class="badge b-indigo-soft">${esc(p.rubro)}</span></td>
                  <td><strong>${esc(p.marca || "—")}</strong></td>
                  <td>${esc(p.desc)}</td>
                  <td class="muted">${esc(p.medida || "—")}</td>
                  <td class="muted">${esc(p.equivs || "—")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderDetail(id, tab) {
    const m = allMotos.find(x => x.id === id);
    if (!m) return;
    state.activeId = id;
    if (tab) state.activeTab = tab;

    const ver = m.version && m.version !== "-" ? ` ${m.version}` : "";
    const ccStr = m.cc ? ` · ${m.cc} cc` : "";
    const s = m.specs;
    const yearsCount = (m.desde && m.hasta) ? (Math.abs(m.hasta - m.desde) + 1) : 0;

    const estBadge = m.estado === "vigente"
      ? `<span class="badge b-green">Vigente 0km</span>`
      : m.estado === "lanzamiento"
        ? `<span class="badge b-purple">Lanzamiento 2024–2027</span>`
        : m.estado === "discontinuada"
          ? `<span class="badge b-muted">Discontinuada</span>`
          : "";

    const cortesHtml = (m.cortes_pieza && m.cortes_pieza.length)
      ? `<div class="cortes-grid">
          ${m.cortes_pieza.map(c => {
            const cStr = formatYearsERP(c.desde, c.hasta);
            return `
              <div class="corte-pill">
                <div>
                  <div class="corte-lbl">${esc(c.pieza)}</div>
                  <div class="corte-yrs">${esc(cStr)}</div>
                </div>
                <button class="btn btn-ghost btn-sm" data-copy="${esc(cStr)}">Copiar</button>
              </div>
            `;
          }).join("")}
        </div>`
      : "";

    const cards = {
      rodado: renderSpecCard("Rodado, Cubiertas y Llantas", "🛞", [
        ["Cubierta delantera", s.rodado.cubierta_del],
        ["Cubierta trasera", s.rodado.cubierta_tras],
        ["Llanta delantera", s.rodado.llanta_del],
        ["Llanta trasera", s.rodado.llanta_tras],
        ["Montaje (TT / TL)", s.rodado.montaje]
      ]),
      motor: renderSpecCard("Motor y Cilindro", "⚙️", [
        ["Arquitectura", s.motor.arquitectura],
        ["Cilindrada real", s.motor.cilindrada_real],
        ["Diámetro × Carrera", s.motor.cilindro_diametro],
        ["Perno pistón", s.motor.perno_piston],
        ["Altura / Cilindro", s.motor.altura_cilindro],
        ["Refrigeración", s.motor.refrigeracion],
        ["Alimentación", s.motor.alimentacion]
      ]),
      frenos: renderSpecCard("Frenos", "🛑", [
        ["Freno delantero", s.frenos.delantero],
        ["Freno trasero", s.frenos.trasero]
      ]),
      transmision: renderSpecCard("Transmisión y Embrague", "⛓️", [
        ["Paso cadena / CVT", s.transmision.paso],
        ["Relación (Riffel)", s.transmision.relacion],
        ["Anclaje corona", s.transmision.anclaje_corona],
        ["Eje piñón", s.transmision.eje_pinon],
        ["Embrague", s.transmision.embrague]
      ]),
      opticas: renderSpecCard("Luces, Ópticas y Faros", "💡", [
        ["Faro delantero", s.opticas.faro_del],
        ["Faro trasero", s.opticas.faro_tras],
        ["Exclusiones críticas", s.opticas.exclusiones]
      ]),
      electricos: renderSpecCard("Eléctricos, Bujía, Batería y Filtros", "⚡", [
        ["Encendido (Pietcard / ECU)", s.electricos.encendido],
        ["Estator / Regulador", s.electricos.estator],
        ["Batería (Yuasa)", s.electricos.bateria],
        ["Bujía (NGK)", s.electricos.bujia],
        ["Filtro de aire", s.filtros_cables.filtro_aire],
        ["Filtro de aceite (HF)", s.filtros_cables.filtro_aceite],
        ["Cables", s.filtros_cables.cables]
      ])
    };

    let tabBody = "";
    if (state.activeTab === "general") {
      tabBody = `
        <div class="bento-grid">${Object.values(cards).join("")}</div>
        ${m.erpParts.length > 0 ? renderSkuTable(m.erpParts, state.skuFilter) : ""}
      `;
    } else if (state.activeTab === "skus") {
      tabBody = renderSkuTable(m.erpParts, state.skuFilter);
    } else if (state.activeTab === "rodado_frenos") {
      const rfParts = m.erpParts.filter(p => /PASTILLA|ZAPATA|LLANTA|ARO|CUBIERTA|MAZA|FRENO/i.test(p.rubro));
      tabBody = `<div class="bento-grid">${cards.rodado}${cards.frenos}</div>${rfParts.length ? renderSkuTable(rfParts, "") : ""}`;
    } else if (state.activeTab === "motor_transm") {
      tabBody = `<div class="bento-grid">${cards.motor}${cards.transmision}</div>`;
    } else if (state.activeTab === "opticas_elec") {
      const opParts = m.erpParts.filter(p => /FARO|OPTICA/i.test(p.rubro));
      tabBody = `<div class="bento-grid">${cards.opticas}${cards.electricos}</div>${opParts.length ? renderSkuTable(opParts, "") : ""}`;
    }

    const equivs = (m.equivalentes || []).map(eid => allMotos.find(x => x.id === eid)).filter(Boolean);
    const equivHtml = equivs.length
      ? `<div class="equiv-card">
          <h3>⇄ Equivalencias / Misma plataforma en Argentina (${equivs.length})</h3>
          <div class="equiv-chips">
            ${equivs.map(eq => `
              <button class="equiv-chip" data-goto-id="${esc(eq.id)}">
                <code>${esc(eq.id)}</code> ${esc(eq.marca)} ${esc(eq.modelo)} ${eq.version !== "-" ? esc(eq.version) : ""} ${eq.cc ? eq.cc + "cc" : ""}
              </button>
            `).join("")}
          </div>
        </div>`
      : "";

    el.detailWorkspace.innerHTML = `
      <section class="hero-card">
        <div class="hero-top">
          <div>
            <div class="hero-badges">
              <span class="badge b-indigo" style="cursor:pointer;" data-copy="${esc(m.id)}" title="Copiar ID Moto">ID ${esc(m.id)}</span>
              <span class="badge b-lime">${esc(m.segmento)}</span>
              ${estBadge}
              <span class="badge b-amber">Certeza ${esc(m.certeza)}</span>
              <span class="badge b-muted">${esc(m.motor)}</span>
            </div>
            <h1 class="hero-title">${esc(m.marca)} ${esc(m.modelo)}${esc(ver)}${esc(ccStr)}</h1>
          </div>
          <div class="hero-actions">
            <button class="btn btn-ghost btn-sm" id="btnEditCurrent">✏️ Editar ficha</button>
            <button class="btn btn-indigo btn-sm" id="btnCopyRowERP">📋 Copiar ID + Años ERP</button>
          </div>
        </div>

        <div class="erp-years-strip">
          <div class="erp-years-head">
            <span><strong>Años vigentes en Argentina (formato ERP separado por <code>-</code>)</strong>${m.desde && m.hasta ? ` · ${m.desde} → ${m.hasta} (${yearsCount} años)` : " · Sin rango cargado"}</span>
            <button class="btn btn-indigo btn-sm" data-copy="${esc(m.añosERP)}" ${!m.añosERP ? "disabled" : ""}>Copiar años "-"</button>
          </div>
          <div class="erp-years-code">${m.añosERP ? esc(m.añosERP) : "Sin años definidos — hacé clic en Editar ficha para cargar Año Desde / Hasta"}</div>
          ${cortesHtml}
        </div>

        <div class="quick-specs">
          <div class="qspec">
            <div class="qspec-lbl">🛞 Rodado Del. / Tras.</div>
            <div class="qspec-val">${esc(s.rodado.cubierta_del || "—")} / ${esc(s.rodado.cubierta_tras || "—")}</div>
          </div>
          <div class="qspec">
            <div class="qspec-lbl">⚙️ Cilindro / Motor</div>
            <div class="qspec-val">${esc(s.motor.cilindro_diametro || s.motor.cilindrada_real || "—")}</div>
          </div>
          <div class="qspec">
            <div class="qspec-lbl">⛓️ Transmisión</div>
            <div class="qspec-val">${esc(s.transmision.paso || "—")}</div>
          </div>
          <div class="qspec">
            <div class="qspec-lbl">🔧 SKUs ERP Intercap</div>
            <div class="qspec-val">${m.erpParts.length > 0 ? `${m.erpParts.length} códigos vinculados` : "Catálogo técnico"}</div>
          </div>
        </div>
      </section>

      ${m.notas ? `<div class="alert alert-amber"><strong>Criterio Intercap AR:</strong> ${esc(m.notas)}</div>` : ""}
      ${m.nivelFicha === "plataforma" ? `<div class="alert alert-sky"><strong>Referencia por plataforma (${esc(m.plataformaNombre)}):</strong> Datos base según marca, segmento y cilindrada. Usá <strong>Editar ficha</strong> para auditar medidas específicas.</div>` : ""}

      <div class="detail-tabs">
        <button class="dtab ${state.activeTab === "general" ? "active" : ""}" data-tab="general">Vista General</button>
        <button class="dtab ${state.activeTab === "skus" ? "active" : ""}" data-tab="skus">SKUs ERP (${m.erpParts.length})</button>
        <button class="dtab ${state.activeTab === "rodado_frenos" ? "active" : ""}" data-tab="rodado_frenos">Rodado, Llantas y Frenos</button>
        <button class="dtab ${state.activeTab === "motor_transm" ? "active" : ""}" data-tab="motor_transm">Motor, Cilindro y Transmisión</button>
        <button class="dtab ${state.activeTab === "opticas_elec" ? "active" : ""}" data-tab="opticas_elec">Ópticas, Luces y Eléctricos</button>
      </div>

      ${tabBody}
      ${equivHtml}
    `;

    // Bind detail events
    el.detailWorkspace.querySelectorAll("[data-copy]").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, "Copiado al portapapeles"));
    });
    el.detailWorkspace.querySelectorAll("[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => renderDetail(id, btn.dataset.tab));
    });
    el.detailWorkspace.querySelectorAll("[data-goto-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.skuFilter = "";
        renderDetail(btn.dataset.gotoId, "general");
        renderList();
      });
    });

    const skuInp = document.getElementById("skuFilterInput");
    if (skuInp) {
      skuInp.addEventListener("input", () => {
        state.skuFilter = skuInp.value;
        const pos = skuInp.selectionStart;
        renderDetail(id, state.activeTab);
        const nextInp = document.getElementById("skuFilterInput");
        if (nextInp) { nextInp.focus(); nextInp.setSelectionRange(pos, pos); }
      });
    }

    const btnEdit = document.getElementById("btnEditCurrent");
    if (btnEdit) btnEdit.addEventListener("click", () => openEditModal(m));
    const btnCopyRow = document.getElementById("btnCopyRowERP");
    if (btnCopyRow) {
      btnCopyRow.addEventListener("click", () => {
        copyText(`${m.id}\t${m.marca} ${m.modelo}${ver} ${m.cc || ""}\t${m.añosERP}`, "Fila ID + Modelo + Años copiada para Excel");
      });
    }
  }

  // Modal Edición / Alta
  function updateFormYearsPreview() {
    el.formYearsPreview.textContent = formatYearsERP(el.motoForm.desde.value, el.motoForm.hasta.value) || "—";
  }

  function fillSpecsIntoForm(s) {
    const f = el.motoForm;
    f.cubierta_del.value = s?.rodado?.cubierta_del || "";
    f.cubierta_tras.value = s?.rodado?.cubierta_tras || "";
    f.llanta_del.value = s?.rodado?.llanta_del || "";
    f.llanta_tras.value = s?.rodado?.llanta_tras || "";
    f.montaje.value = s?.rodado?.montaje || "";
    f.arquitectura.value = s?.motor?.arquitectura || "";
    f.cilindrada_real.value = s?.motor?.cilindrada_real || "";
    f.cilindro_diametro.value = s?.motor?.cilindro_diametro || "";
    f.perno_piston.value = s?.motor?.perno_piston || "";
    f.altura_cilindro.value = s?.motor?.altura_cilindro || "";
    f.refrigeracion.value = s?.motor?.refrigeracion || "";
    f.alimentacion.value = s?.motor?.alimentacion || "";
    f.freno_del.value = s?.frenos?.delantero || "";
    f.freno_tras.value = s?.frenos?.trasero || "";
    f.paso.value = s?.transmision?.paso || "";
    f.relacion.value = s?.transmision?.relacion || "";
    f.anclaje_corona.value = s?.transmision?.anclaje_corona || "";
    f.eje_pinon.value = s?.transmision?.eje_pinon || "";
    f.embrague.value = s?.transmision?.embrague || "";
    f.faro_del.value = s?.opticas?.faro_del || "";
    f.faro_tras.value = s?.opticas?.faro_tras || "";
    f.exclusiones.value = s?.opticas?.exclusiones || "";
    f.encendido.value = s?.electricos?.encendido || "";
    f.estator.value = s?.electricos?.estator || "";
    f.bateria.value = s?.electricos?.bateria || "";
    f.bujia.value = s?.electricos?.bujia || "";
    f.filtro_aire.value = s?.filtros_cables?.filtro_aire || "";
    f.filtro_aceite.value = s?.filtros_cables?.filtro_aceite || "";
    f.cables.value = s?.filtros_cables?.cables || "";
  }

  function openEditModal(moto) {
    const f = el.motoForm;
    f.reset();
    const isNew = !moto;
    el.editModalTitle.textContent = isNew ? "Agregar nueva moto / venidera" : `Editar ficha · ${moto.id} (${moto.marca} ${moto.modelo})`;
    f.dataset.mode = isNew ? "new" : "edit";

    if (isNew) {
      f.id.readOnly = false;
      f.id.value = "NEW" + String(customStore.extras.length + 10).padStart(2, "0");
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
      f.desde.value = moto.desde || "";
      f.hasta.value = moto.hasta || "";
      f.estado.value = moto.estado || "vigente";
      f.certeza.value = (["C1", "C2", "C3", "C4"].includes(moto.certeza) ? moto.certeza : "C2");
      f.plataforma.value = moto.plataforma || "";
      f.notas.value = moto.notas || "";
      fillSpecsIntoForm(moto.specs);
    }

    updateFormYearsPreview();
    el.editBackdrop.hidden = false;
  }

  function exportCSV() {
    const target = selectedForExport.size > 0
      ? allMotos.filter(m => selectedForExport.has(m.id))
      : filteredMotos.slice(0, 500);
    if (!target.length) return showToast("No hay motos para exportar");

    const headers = [
      "ID Moto", "Marca", "Modelo", "Versión", "CC", "Motor",
      "Años ( Separados por \"-\")", "Estado", "Segmento", "SKUs ERP",
      "Cubierta Delantera", "Cubierta Trasera", "Cilindro", "Freno Del.", "Freno Tras.",
      "Transmisión", "Bujía", "Filtro Aceite", "Faro Delantero", "Faro Trasero"
    ];
    const cell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [headers.map(cell).join(";")];

    for (const m of target) {
      const s = m.specs;
      rows.push([
        m.id, m.marca, m.modelo, m.version, m.cc || "", m.motor,
        m.añosERP, m.estado, m.segmento, m.erpParts.map(p => p.sku).join(" | "),
        s.rodado.cubierta_del, s.rodado.cubierta_tras, s.motor.cilindro_diametro,
        s.frenos.delantero, s.frenos.trasero, s.transmision.relacion,
        s.electricos.bujia, s.filtros_cables.filtro_aceite,
        s.opticas.faro_del, s.opticas.faro_tras
      ].map(cell).join(";"));
    }

    const blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `intercap_motos_erp_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exportadas ${target.length} motos a CSV formato ERP`);
  }

  function resetFilters() {
    state.query = "";
    state.preset = "all";
    state.marca = "";
    state.segmento = "";
    state.anio = "";
    state.motor = "";
    el.searchInput.value = "";
    el.filterMarca.value = "";
    el.filterSegmento.value = "";
    el.filterAnio.value = "";
    el.filterMotor.value = "";
    el.quickPills.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.dataset.preset === "all"));
    applyFilters();
  }

  function bindEvents() {
    el.logoReset.addEventListener("click", resetFilters);
    el.btnResetFiltros.addEventListener("click", resetFilters);
    el.searchInput.addEventListener("input", () => { state.query = el.searchInput.value; applyFilters(); });
    el.btnClearSearch.addEventListener("click", () => { state.query = ""; el.searchInput.value = ""; applyFilters(); });

    el.quickPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      state.preset = btn.dataset.preset;
      el.quickPills.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p === btn));
      applyFilters();
    });

    el.filterMarca.addEventListener("change", () => { state.marca = el.filterMarca.value; applyFilters(); });
    el.filterSegmento.addEventListener("change", () => { state.segmento = el.filterSegmento.value; applyFilters(); });
    el.filterAnio.addEventListener("input", () => { state.anio = el.filterAnio.value; applyFilters(); });
    el.filterMotor.addEventListener("change", () => { state.motor = el.filterMotor.value; applyFilters(); });

    el.btnPrevPage.addEventListener("click", () => { if (state.page > 1) { state.page--; renderList(); } });
    el.btnNextPage.addEventListener("click", () => {
      const tp = Math.ceil(filteredMotos.length / PAGE_SIZE);
      if (state.page < tp) { state.page++; renderList(); }
    });

    el.motoList.addEventListener("click", (e) => {
      const chk = e.target.closest(".moto-row-chk");
      if (chk) {
        const cid = chk.dataset.chkId;
        if (chk.checked) selectedForExport.add(cid);
        else selectedForExport.delete(cid);
        updateKPIs();
        return;
      }
      const row = e.target.closest(".moto-row");
      if (row) {
        state.skuFilter = "";
        renderDetail(row.dataset.id, "general");
        renderList();
      }
    });

    el.chkSelectVisible.addEventListener("change", () => {
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = filteredMotos.slice(start, start + PAGE_SIZE);
      for (const m of slice) {
        if (el.chkSelectVisible.checked) selectedForExport.add(m.id);
        else selectedForExport.delete(m.id);
      }
      updateKPIs();
      renderList();
    });

    el.btnClearSelection.addEventListener("click", () => {
      selectedForExport.clear();
      updateKPIs();
      renderList();
    });

    // Atajos de teclado: "/" enfoca buscador, ↑/↓ navega motos
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === "Escape") {
        el.editBackdrop.hidden = true;
        el.backupBackdrop.hidden = true;
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT" && el.editBackdrop.hidden) {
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

    // Modals & Backup
    el.btnNuevaMoto.addEventListener("click", () => openEditModal(null));
    el.btnCloseEdit.addEventListener("click", () => { el.editBackdrop.hidden = true; });
    el.btnCancelEdit.addEventListener("click", () => { el.editBackdrop.hidden = true; });
    el.motoForm.desde.addEventListener("input", updateFormYearsPreview);
    el.motoForm.hasta.addEventListener("input", updateFormYearsPreview);
    el.formPlataforma.addEventListener("change", () => {
      const k = el.formPlataforma.value;
      if (k && window.PLATAFORMAS_BASE[k]) {
        fillSpecsIntoForm(window.PLATAFORMAS_BASE[k]);
        showToast("Plantilla aplicada");
      }
    });

    el.motoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = el.motoForm;
      const id = f.id.value.trim().toUpperCase();
      if (!id) return;

      const payload = {
        id,
        marca: f.marca.value.trim().toUpperCase(),
        modelo: f.modelo.value.trim().toUpperCase(),
        version: f.version.value.trim() || "-",
        cc: parseInt(f.cc.value, 10) || 0,
        motor: f.motor.value,
        desde: parseInt(f.desde.value, 10) || null,
        hasta: parseInt(f.hasta.value, 10) || null,
        estado: f.estado.value,
        certeza: f.certeza.value,
        plataforma: f.plataforma.value,
        notas: f.notas.value.trim(),
        overrides: {
          rodado: { cubierta_del: f.cubierta_del.value.trim(), cubierta_tras: f.cubierta_tras.value.trim(), llanta_del: f.llanta_del.value.trim(), llanta_tras: f.llanta_tras.value.trim(), montaje: f.montaje.value.trim() },
          motor: { arquitectura: f.arquitectura.value.trim(), cilindrada_real: f.cilindrada_real.value.trim(), cilindro_diametro: f.cilindro_diametro.value.trim(), perno_piston: f.perno_piston.value.trim(), altura_cilindro: f.altura_cilindro.value.trim(), refrigeracion: f.refrigeracion.value.trim(), alimentacion: f.alimentacion.value.trim() },
          frenos: { delantero: f.freno_del.value.trim(), trasero: f.freno_tras.value.trim() },
          transmision: { paso: f.paso.value.trim(), relacion: f.relacion.value.trim(), anclaje_corona: f.anclaje_corona.value.trim(), eje_pinon: f.eje_pinon.value.trim(), embrague: f.embrague.value.trim() },
          opticas: { faro_del: f.faro_del.value.trim(), faro_tras: f.faro_tras.value.trim(), exclusiones: f.exclusiones.value.trim() },
          electricos: { encendido: f.encendido.value.trim(), estator: f.estator.value.trim(), bateria: f.bateria.value.trim(), bujia: f.bujia.value.trim() },
          filtros_cables: { filtro_aire: f.filtro_aire.value.trim(), filtro_aceite: f.filtro_aceite.value.trim(), cables: f.cables.value.trim() }
        }
      };

      if (f.dataset.mode === "new") {
        if (allMotos.some(x => x.id === id)) return showToast(`El ID ${id} ya existe`);
        customStore.extras.push({ id: payload.id, marca: payload.marca, modelo: payload.modelo, version: payload.version, cc: payload.cc, motor: payload.motor, desde: payload.desde, hasta: payload.hasta });
      }
      customStore.overrides[id] = payload;
      saveCustomStore();
      buildCatalog();
      populateSelects();
      updateKPIs();
      applyFilters();
      el.editBackdrop.hidden = true;
      renderDetail(id, "general");
      renderList();
      showToast(`Ficha ${id} guardada`);
    });

    el.btnExportarERP.addEventListener("click", exportCSV);
    el.btnBackupJson.addEventListener("click", () => { el.backupBackdrop.hidden = false; });
    el.btnCloseBackup.addEventListener("click", () => { el.backupBackdrop.hidden = true; });
    el.btnDownloadJson.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(customStore, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `intercap_motos_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Respaldo JSON descargado");
    });
    el.btnTriggerImportJson.addEventListener("click", () => el.inputImportJson.click());
    el.inputImportJson.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          customStore = { overrides: parsed.overrides || {}, extras: Array.isArray(parsed.extras) ? parsed.extras : [] };
          saveCustomStore();
          buildCatalog();
          populateSelects();
          updateKPIs();
          applyFilters();
          el.backupBackdrop.hidden = true;
          showToast("Respaldo importado");
        } catch { showToast("Archivo JSON inválido"); }
      };
      reader.readAsText(file);
    });
    el.btnResetLocal.addEventListener("click", () => {
      if (!confirm("¿Restaurar los datos por defecto?")) return;
      localStorage.removeItem(STORAGE_KEY);
      customStore = { overrides: {}, extras: [] };
      buildCatalog();
      populateSelects();
      updateKPIs();
      applyFilters();
      el.backupBackdrop.hidden = true;
      showToast("Datos restaurados");
    });
  }

  // Init
  loadCustomStore();
  buildCatalog();
  populateSelects();
  updateKPIs();
  applyFilters();
  bindEvents();

  // Mostrar automáticamente Gilera Smash 110 (00204) o la primera moto al abrir
  const initial = allMotos.find(m => m.id === "00204") || allMotos[0];
  if (initial) {
    renderDetail(initial.id, "general");
    renderList();
  }
})();
