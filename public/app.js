const state = {
  regions: [],
  summary: null,
  map: null,
  heatLayer: null,
  markerLayer: null,
  overlayLayer: null,
  mapMode: "both",
};

const els = {
  diseaseType: document.getElementById("disease-type"),
  filterSido: document.getElementById("filter-sido"),
  targetSigun: document.getElementById("target-sigun"),
  affectedFarms: document.getElementById("affected-farms"),
  btnCalculate: document.getElementById("btn-calculate"),
  btnGeo: document.getElementById("btn-geo"),
  selectedChipBar: document.getElementById("selected-chip-bar"),
  kpiCull: document.getElementById("kpi-cull"),
  kpiCullSub: document.getElementById("kpi-cull-sub"),
  kpiVaccine: document.getElementById("kpi-vaccine"),
  kpiVials: document.getElementById("kpi-vials"),
  kpiResources: document.getElementById("kpi-resources"),
  kpiDisinfect: document.getElementById("kpi-disinfect"),
  kpiBudget: document.getElementById("kpi-budget"),
  kpiAdjacentCount: document.getElementById("kpi-adjacent-count"),
  weatherLocLabel: document.getElementById("weather-loc-label"),
  riskBadge: document.getElementById("risk-badge"),
  wTemp: document.getElementById("w-temp"),
  wWind: document.getElementById("w-wind"),
  wAir: document.getElementById("w-air"),
  wBestDays: document.getElementById("w-best-days"),
  forecastList: document.getElementById("forecast-list"),
  adjacentList: document.getElementById("adjacent-list"),
  chartSidoStack: document.getElementById("chart-sido-stack"),
  chartDonut: document.getElementById("chart-donut"),
  chartTop8: document.getElementById("chart-top8"),
  newsGrid: document.getElementById("news-grid"),
  ingestModal: document.getElementById("ingest-modal"),
  btnOpenIngest: document.getElementById("btn-open-ingest"),
  btnCloseIngest: document.getElementById("btn-close-ingest"),
  csvFileInput: document.getElementById("csv-file-input"),
  btnUploadCsv: document.getElementById("btn-upload-csv"),
  mafraKey: document.getElementById("mafra-key"),
  mafraGrid: document.getElementById("mafra-grid"),
  mafraMode: document.getElementById("mafra-mode"),
  btnRunMafra: document.getElementById("btn-run-mafra"),
  ingestStatus: document.getElementById("ingest-status"),
};

function initEffects() {
  window.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
    document.documentElement.style.setProperty("--my", `${e.clientY}px`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function initMap() {
  state.map = L.map("map", { zoomControl: true }).setView([36.4, 127.8], 7);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18,
  }).addTo(state.map);

  state.markerLayer = L.layerGroup().addTo(state.map);
  state.overlayLayer = L.layerGroup().addTo(state.map);
}

function renderMapData() {
  if (!state.map) return;

  if (state.heatLayer) {
    state.map.removeLayer(state.heatLayer);
    state.heatLayer = null;
  }
  state.markerLayer.clearLayers();

  const maxHeads = Math.max(...state.regions.map((r) => r.total_heads), 1);
  const heatPoints = state.regions.map((r) => [r.lat, r.lon, Math.max(0.2, r.total_heads / maxHeads)]);

  if (state.mapMode === "both" || state.mapMode === "heat") {
    state.heatLayer = L.heatLayer(heatPoints, { radius: 26, blur: 18, maxZoom: 10 }).addTo(state.map);
  }

  if (state.mapMode === "both" || state.mapMode === "markers") {
    state.regions.forEach((r) => {
      const marker = L.circleMarker([r.lat, r.lon], {
        radius: Math.max(5, Math.min(12, Math.sqrt(r.total_heads / 2000))),
        fillColor: "#0071e3",
        color: "#ffffff",
        weight: 1.5,
        fillOpacity: 0.85,
      });
      marker.bindPopup(
        `<strong>${r.sido} ${r.sigun}</strong><br/>한우: ${r.hanwoo_heads.toLocaleString()}두<br/>육우: ${r.beef_heads.toLocaleString()}두`
      );
      marker.on("click", () => {
        els.targetSigun.value = r.sigun;
        runCalculation();
      });
      marker.addTo(state.markerLayer);
    });
  }
}

async function loadRegions() {
  const sido = els.filterSido.value;
  const url = sido ? `/api/regions?sido=${encodeURIComponent(sido)}` : "/api/regions";
  const res = await fetch(url);
  const data = await res.json();
  state.regions = data.regions || [];
  state.summary = data.summary || null;

  if (els.filterSido.options.length <= 1 && state.summary?.bySido) {
    state.summary.bySido.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.sido;
      opt.textContent = item.sido;
      els.filterSido.appendChild(opt);
    });
  }

  const prevSigun = els.targetSigun.value;
  els.targetSigun.innerHTML = "";
  state.regions.forEach((r) => {
    const opt = document.createElement("option");
    opt.value = r.sigun;
    opt.textContent = `${r.sigun} (${r.sido.replace(/특별자치도|특별자치시|광역시|도/g, "")} · ${r.total_heads.toLocaleString()}두)`;
    els.targetSigun.appendChild(opt);
  });
  if (prevSigun && state.regions.some((r) => r.sigun === prevSigun)) {
    els.targetSigun.value = prevSigun;
  }

  renderBiCharts();
  renderMapData();
}

function renderBiCharts() {
  if (!state.summary) return;
  const { bySido, totalHanwoo, totalBeef, top8 } = state.summary;

  // 1. Sido Stacked Bar
  els.chartSidoStack.innerHTML = "";
  const maxSido = Math.max(...bySido.map((s) => s.totalHeads), 1);
  bySido.forEach((s) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const hPct = (s.hanwooHeads / maxSido) * 100;
    const bPct = (s.beefHeads / maxSido) * 100;
    row.innerHTML = `
      <span>${s.sido.replace(/특별자치도|특별자치시|광역시/g, "")}</span>
      <div class="bar-track">
        <div class="bar-hanwoo" style="width:${hPct}%"></div>
        <div class="bar-beef" style="width:${bPct}%"></div>
      </div>
      <strong>${(s.totalHeads / 10000).toFixed(1)}만</strong>
    `;
    els.chartSidoStack.appendChild(row);
  });

  // 2. Donut
  const total = Math.max(totalHanwoo + totalBeef, 1);
  const hanwooPct = Math.round((totalHanwoo / total) * 1000) / 10;
  const beefPct = Math.round((100 - hanwooPct) * 10) / 10;
  const deg = (hanwooPct / 100) * 360;
  els.chartDonut.innerHTML = `
    <div style="width:156px;height:156px;border-radius:50%;background:conic-gradient(#0071e3 0deg ${deg}deg, #34c759 ${deg}deg 360deg);display:grid;place-items:center;">
      <div style="width:94px;height:94px;border-radius:50%;background:#ffffff;display:grid;place-items:center;text-align:center;">
        <div><strong style="font-size:1.1rem;">${(total / 10000).toFixed(1)}만</strong><div style="font-size:0.7rem;color:#6e6e73;">총 사육두수</div></div>
      </div>
    </div>
    <div class="donut-legend">
      <span><strong style="color:#0071e3;">●</strong> 한우 ${hanwooPct}%</span>
      <span><strong style="color:#34c759;">●</strong> 육우 ${beefPct}%</span>
    </div>
  `;

  // 3. TOP 8
  els.chartTop8.innerHTML = "";
  const maxTop = Math.max(...top8.map((t) => t.total_heads), 1);
  top8.forEach((t) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const pct = (t.total_heads / maxTop) * 100;
    row.innerHTML = `
      <span>${t.sigun}</span>
      <div class="bar-track"><div class="bar-hanwoo" style="width:${pct}%"></div></div>
      <strong>${t.total_heads.toLocaleString()}</strong>
    `;
    els.chartTop8.appendChild(row);
  });
}

async function runCalculation() {
  const sigun = els.targetSigun.value;
  if (!sigun) return;

  const payload = {
    diseaseType: els.diseaseType.value,
    sigun,
    affectedFarms: Number(els.affectedFarms.value || 5),
    radiusKm: 40,
  };

  const res = await fetch("/api/calculate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) return;

  const t = data.target;
  els.selectedChipBar.innerHTML = `
    <span class="info-chip">${t.sido} ${t.sigun}</span>
    <span class="info-chip">한우 ${t.hanwoo_heads.toLocaleString()}두 (${t.hanwoo_farms.toLocaleString()}농가)</span>
    <span class="info-chip">육우 ${t.beef_heads.toLocaleString()}두 (${t.beef_farms.toLocaleString()}농가)</span>
    <span class="info-chip">기준년월: ${t.base_ym} (${t.source})</span>
  `;

  els.kpiCull.textContent = `${data.cullHeads.toLocaleString()} 두`;
  els.kpiCullSub.textContent = `${data.diseaseType} · 발생 ${data.affectedFarms}농가 기준`;
  els.kpiVaccine.textContent = `${data.vaccineDoses.toLocaleString()} 도즈`;
  els.kpiVials.textContent = `${data.vials.toLocaleString()} 바이알 (${data.dosesPerVial}도즈/바이알)`;
  els.kpiResources.textContent = `${data.personnel.toLocaleString()} 명`;
  els.kpiDisinfect.textContent = `소독약 ${data.disinfectantLiters.toLocaleString()} L`;
  els.kpiBudget.textContent = `${Math.round(data.estimatedBudgetWon / 10000).toLocaleString()} 만원`;
  els.kpiAdjacentCount.textContent = `반경 40km 인접 ${data.adjacentSiguns.length}개 시군 포함`;

  const w = data.weatherAssessment;
  els.weatherLocLabel.textContent = `${t.sido} ${t.sigun} 실시간 기상·대기질`;
  els.riskBadge.textContent = `${w.riskLevel} (${w.riskScore}점)`;
  els.riskBadge.className = `risk-badge ${w.riskScore >= 70 ? "high" : w.riskScore >= 45 ? "mid" : ""}`;
  els.wTemp.textContent = w.tempC !== null ? `${w.tempC}°C / ${w.humidity}%` : "--";
  els.wWind.textContent = `${w.windKmh} km/h`;
  els.wAir.textContent = `${w.pm10} / ${w.pm25} ㎍/㎥`;
  els.wBestDays.textContent = w.recommendedDays.length > 0 ? w.recommendedDays.join(", ") : "기상 주의";

  els.forecastList.innerHTML = "";
  w.forecast7d.forEach((d) => {
    const div = document.createElement("div");
    div.className = `f-day${d.suitable ? " ok" : ""}`;
    div.innerHTML = `<div>${d.date.slice(5)}</div><strong>${Math.round(d.tempMax ?? 0)}°</strong><div>강수 ${d.rainProb}%</div>`;
    els.forecastList.appendChild(div);
  });

  els.adjacentList.innerHTML = "";
  data.adjacentSiguns.forEach((adj) => {
    const span = document.createElement("span");
    span.className = "adj-chip";
    span.textContent = `${adj.sigun} (${adj.distanceKm}km · ${adj.total_heads.toLocaleString()}두)`;
    els.adjacentList.appendChild(span);
  });

  // Map Quarantine Circles (3km, 10km) + 40km Dashed Lines
  state.overlayLayer.clearLayers();
  L.circle([t.lat, t.lon], { radius: 3000, color: "#ff3b30", fillOpacity: 0.16, weight: 2 }).addTo(state.overlayLayer);
  L.circle([t.lat, t.lon], { radius: 10000, color: "#ff9500", fillOpacity: 0.08, weight: 2 }).addTo(state.overlayLayer);
  data.adjacentSiguns.forEach((adj) => {
    L.polyline([[t.lat, t.lon], [adj.lat, adj.lon]], {
      color: "#0071e3",
      weight: 1.8,
      dashArray: "5, 6",
    }).addTo(state.overlayLayer);
  });
  state.map.setView([t.lat, t.lon], 9);
}

async function loadNews() {
  try {
    const res = await fetch("/api/news");
    const data = await res.json();
    els.newsGrid.innerHTML = "";
    (data.items || []).forEach((item) => {
      const a = document.createElement("a");
      a.className = "news-item";
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<h3>${item.title}</h3><span>${item.source}</span>`;
      els.newsGrid.appendChild(a);
    });
  } catch {
    els.newsGrid.textContent = "뉴스를 불러오지 못했습니다.";
  }
}

function bindEvents() {
  els.filterSido.addEventListener("change", loadRegions);
  els.btnCalculate.addEventListener("click", runCalculation);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mapMode = btn.dataset.mode;
      renderMapData();
    });
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.preset;
      els.filterSido.value = "";
      loadRegions().then(() => {
        if (p === "anseong_fmd") {
          els.diseaseType.value = "FMD";
          els.targetSigun.value = "안성시";
          els.affectedFarms.value = "6";
        } else if (p === "hongseong_lsd") {
          els.diseaseType.value = "LSD";
          els.targetSigun.value = "홍성군";
          els.affectedFarms.value = "4";
        } else {
          els.diseaseType.value = "FMD";
          els.targetSigun.value = "횡성군";
          els.affectedFarms.value = "3";
        }
        runCalculation();
      });
    });
  });

  els.btnGeo.addEventListener("click", () => {
    if (!("geolocation" in navigator) || state.regions.length === 0) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      let best = state.regions[0];
      let bestD = Infinity;
      state.regions.forEach((r) => {
        const d = Math.hypot(r.lat - latitude, r.lon - longitude);
        if (d < bestD) {
          bestD = d;
          best = r;
        }
      });
      els.targetSigun.value = best.sigun;
      runCalculation();
    });
  });

  els.btnOpenIngest.addEventListener("click", () => els.ingestModal.classList.remove("hidden"));
  els.btnCloseIngest.addEventListener("click", () => els.ingestModal.classList.add("hidden"));

  els.btnUploadCsv.addEventListener("click", async () => {
    const file = els.csvFileInput.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    els.ingestStatus.textContent = "CSV 적재 중...";
    els.ingestStatus.classList.remove("hidden");
    const res = await fetch("/api/ingest/csv", { method: "POST", body: form });
    const data = await res.json();
    els.ingestStatus.textContent = res.ok
      ? `성공: ${data.appliedSiguns}개 시군 반영 완료`
      : `오류: ${data.error}`;
    if (res.ok) await loadRegions();
  });

  els.btnRunMafra.addEventListener("click", async () => {
    els.ingestStatus.textContent = "MAFRA OpenAPI 수집 중...";
    els.ingestStatus.classList.remove("hidden");
    const res = await fetch("/api/ingest/mafra", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        apiKey: els.mafraKey.value.trim(),
        gridId: els.mafraGrid.value.trim(),
        mode: els.mafraMode.value,
      }),
    });
    const data = await res.json();
    els.ingestStatus.textContent = res.ok
      ? `성공: ${data.appliedSiguns}개 시군 반영 완료`
      : `오류: ${data.error}`;
    if (res.ok) await loadRegions();
  });
}

async function init() {
  initEffects();
  initMap();
  bindEvents();
  await loadRegions();
  await runCalculation();
  loadNews();
}

init();
