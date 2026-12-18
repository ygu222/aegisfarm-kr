import DISINFECTION_ITEMS from "./disinfection.json";

const SIGUN_COORDS = {
  "경기도|안성시": [37.0080, 127.2797],
  "경기도|이천시": [37.2720, 127.4350],
  "경기도|포천시": [37.8949, 127.2003],
  "경기도|화성시": [37.1995, 126.8313],
  "경기도|평택시": [36.9921, 127.1129],
  "경기도|여주시": [37.2983, 127.6373],
  "강원특별자치도|횡성군": [37.4917, 127.9850],
  "강원특별자치도|홍천군": [37.6972, 127.8886],
  "강원특별자치도|평창군": [37.3705, 128.3900],
  "강원특별자치도|춘천시": [37.8813, 127.7299],
  "강원특별자치도|원주시": [37.3422, 127.9202],
  "충청남도|홍성군": [36.6013, 126.6608],
  "충청남도|예산군": [36.6826, 126.8447],
  "충청남도|서산시": [36.7848, 126.4503],
  "충청남도|당진시": [36.8936, 126.6283],
  "충청남도|천안시": [36.8151, 127.1139],
  "충청남도|논산시": [36.1872, 127.0987],
  "충청북도|청주시": [36.6424, 127.4890],
  "충청북도|음성군": [36.9397, 127.6905],
  "충청북도|충주시": [36.9910, 127.9259],
  "충청북도|보은군": [36.4894, 127.7295],
  "전북특별자치도|김제시": [35.8036, 126.8807],
  "전북특별자치도|정읍시": [35.5699, 126.8559],
  "전북특별자치도|익산시": [35.9483, 126.9576],
  "전북특별자치도|고창군": [35.4358, 126.7019],
  "전북특별자치도|완주군": [35.9048, 127.1620],
  "전라남도|나주시": [35.0158, 126.7108],
  "전라남도|영암군": [34.8002, 126.6968],
  "전라남도|함평군": [35.0660, 126.5166],
  "전라남도|고흥군": [34.6113, 127.2850],
  "전라남도|해남군": [34.5735, 126.5993],
  "경상북도|상주시": [36.4109, 128.1591],
  "경상북도|영주시": [36.8057, 128.6240],
  "경상북도|안동시": [36.5684, 128.7294],
  "경상북도|경주시": [35.8562, 129.2247],
  "경상북도|의성군": [36.3527, 128.6970],
  "경상북도|예천군": [36.6577, 128.4529],
  "경상남도|합천군": [35.5666, 128.1658],
  "경상남도|진주시": [35.1802, 128.1076],
  "경상남도|창녕군": [35.5446, 128.4923],
  "경상남도|김해시": [35.2285, 128.8894],
  "제주특별자치도|제주시": [33.4996, 126.5312],
};

const SIDO_FALLBACK_COORDS = {
  서울특별시: [37.5665, 126.9780],
  부산광역시: [35.1796, 129.0756],
  대구광역시: [35.8714, 128.6014],
  인천광역시: [37.4563, 126.7052],
  광주광역시: [35.1595, 126.8526],
  대전광역시: [36.3504, 127.3845],
  울산광역시: [35.5384, 129.3114],
  세종특별자치시: [36.4801, 127.2890],
  경기도: [37.2750, 127.0094],
  강원특별자치도: [37.8813, 127.7299],
  충청북도: [36.6357, 127.4914],
  충청남도: [36.6588, 126.6728],
  전북특별자치도: [35.8204, 127.1088],
  전라남도: [34.8161, 126.4629],
  경상북도: [36.5760, 128.5056],
  경상남도: [35.2383, 128.6924],
  제주특별자치도: [33.4996, 126.5312],
};

const SEED_ROWS = [
  ["경기도", "안성시", 1420, 96400, 185, 14200],
  ["경기도", "이천시", 680, 34200, 72, 4800],
  ["경기도", "포천시", 510, 26500, 88, 6100],
  ["경기도", "화성시", 640, 29800, 112, 7900],
  ["경기도", "평택시", 520, 25100, 95, 6400],
  ["경기도", "여주시", 490, 24800, 54, 3400],
  ["강원특별자치도", "횡성군", 1350, 61200, 22, 950],
  ["강원특별자치도", "홍천군", 1120, 44500, 18, 720],
  ["강원특별자치도", "평창군", 780, 33800, 15, 640],
  ["강원특별자치도", "춘천시", 610, 24900, 21, 880],
  ["강원특별자치도", "원주시", 650, 26400, 24, 1020],
  ["충청남도", "홍성군", 1680, 64500, 65, 3900],
  ["충청남도", "예산군", 1140, 45800, 48, 2800],
  ["충청남도", "서산시", 980, 41200, 42, 2300],
  ["충청남도", "당진시", 920, 38900, 58, 3500],
  ["충청남도", "천안시", 840, 37600, 64, 4100],
  ["충청남도", "논산시", 890, 39200, 45, 2600],
  ["충청북도", "청주시", 1050, 48500, 52, 3100],
  ["충청북도", "음성군", 820, 36400, 41, 2500],
  ["충청북도", "충주시", 960, 40100, 35, 1950],
  ["충청북도", "보은군", 870, 37900, 19, 820],
  ["전북특별자치도", "김제시", 1180, 54200, 48, 2900],
  ["전북특별자치도", "정읍시", 1940, 98600, 56, 3600],
  ["전북특별자치도", "익산시", 890, 41500, 61, 4200],
  ["전북특별자치도", "고창군", 1120, 51800, 33, 1800],
  ["전북특별자치도", "완주군", 840, 38400, 29, 1650],
  ["전라남도", "나주시", 1290, 58400, 38, 2100],
  ["전라남도", "영암군", 1310, 61500, 28, 1500],
  ["전라남도", "함평군", 1180, 53900, 24, 1250],
  ["전라남도", "고흥군", 1420, 56800, 14, 620],
  ["전라남도", "해남군", 1380, 55200, 19, 890],
  ["경상북도", "상주시", 2380, 94500, 44, 2400],
  ["경상북도", "영주시", 1450, 62800, 26, 1300],
  ["경상북도", "안동시", 1860, 74200, 31, 1600],
  ["경상북도", "경주시", 2140, 89400, 49, 2850],
  ["경상북도", "의성군", 1620, 66100, 22, 1100],
  ["경상북도", "예천군", 1390, 56400, 18, 920],
  ["경상남도", "합천군", 1480, 58900, 25, 1350],
  ["경상남도", "진주시", 980, 39600, 36, 2100],
  ["경상남도", "창녕군", 1040, 43200, 31, 1850],
  ["경상남도", "김해시", 690, 34500, 58, 3900],
  ["제주특별자치도", "제주시", 640, 33200, 42, 2600],
];

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}

function getCoordsForRegion(sido, sigun) {
  const exact = SIGUN_COORDS[`${sido}|${sigun}`];
  if (exact) return { lat: exact[0], lon: exact[1] };
  const bySigun = Object.entries(SIGUN_COORDS).find(([k]) => k.endsWith(`|${sigun}`));
  if (bySigun) return { lat: bySigun[1][0], lon: bySigun[1][1] };
  const fb = SIDO_FALLBACK_COORDS[sido] || [36.5, 127.8];
  return { lat: fb[0], lon: fb[1] };
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function signAdminToken(secret) {
  const payload = btoa(JSON.stringify({ role: "admin", exp: Date.now() + 12 * 3600 * 1000 }));
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const sigHex = [...new Uint8Array(sigBuf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${payload}.${sigHex}`;
}

async function verifyAdminToken(request, env) {
  const auth = request.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token || !token.includes(".")) return false;

  const [payload, sigHex] = token.split(".");
  const secret = env.ADMIN_PASSWORD || "ax_123";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const expectedBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  const expectedHex = [...new Uint8Array(expectedBuf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  if (sigHex !== expectedHex) return false;

  try {
    const data = JSON.parse(atob(payload));
    return data.exp > Date.now();
  } catch {
    return false;
  }
}

async function handleGetRegions(url, env) {
  const sidoFilter = (url.searchParams.get("sido") || "").trim();
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();

  const { results } = await env.DB.prepare(
    "SELECT * FROM cattle_stats ORDER BY total_heads DESC, sido ASC, sigun ASC"
  ).all();

  const enriched = results.map((row) => {
    const coords = getCoordsForRegion(row.sido, row.sigun);
    return { ...row, lat: coords.lat, lon: coords.lon };
  });

  const filtered = enriched.filter((r) => {
    if (sidoFilter && r.sido !== sidoFilter) return false;
    if (q && !r.sido.toLowerCase().includes(q) && !r.sigun.toLowerCase().includes(q)) return false;
    return true;
  });

  const sidoMap = new Map();
  let totalFarms = 0;
  let totalHanwoo = 0;
  let totalBeef = 0;
  let totalHeads = 0;

  for (const r of enriched) {
    totalFarms += r.total_farms;
    totalHanwoo += r.hanwoo_heads;
    totalBeef += r.beef_heads;
    totalHeads += r.total_heads;

    if (!sidoMap.has(r.sido)) {
      sidoMap.set(r.sido, { sido: r.sido, hanwooHeads: 0, beefHeads: 0, totalHeads: 0, farms: 0 });
    }
    const agg = sidoMap.get(r.sido);
    agg.hanwooHeads += r.hanwoo_heads;
    agg.beefHeads += r.beef_heads;
    agg.totalHeads += r.total_heads;
    agg.farms += r.total_farms;
  }

  return jsonResponse({
    regions: filtered,
    summary: {
      sigunCount: enriched.length,
      totalFarms,
      totalHanwoo,
      totalBeef,
      totalHeads,
      bySido: [...sidoMap.values()].sort((a, b) => b.totalHeads - a.totalHeads),
      top8: enriched.slice(0, 8),
    },
  });
}

async function fetchWeatherAndAir(lat, lon) {
  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max` +
    `&timezone=Asia%2FSeoul&forecast_days=7`;
  const airUrl =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
    `&current=pm10,pm2_5&timezone=Asia%2FSeoul`;

  try {
    const [wRes, aRes] = await Promise.all([
      fetch(weatherUrl),
      fetch(airUrl).catch(() => null),
    ]);
    const weather = wRes.ok ? await wRes.json() : null;
    const air = aRes && aRes.ok ? await aRes.json() : null;
    return { weather, air };
  } catch {
    return { weather: null, air: null };
  }
}

async function handleCalculate(request, env) {
  const body = await request.json();
  const diseaseType = body.diseaseType === "LSD" ? "LSD" : "FMD";
  const affectedFarms = Math.max(1, Math.min(500, parseInt(body.affectedFarms || 5, 10)));
  const radiusKm = Number(body.radiusKm || 40);
  const sigunQuery = (body.sigun || "").trim();

  const { results } = await env.DB.prepare("SELECT * FROM cattle_stats").all();
  const enriched = results.map((r) => ({ ...r, ...getCoordsForRegion(r.sido, r.sigun) }));

  const target =
    enriched.find((r) => r.sigun === sigunQuery && (!body.sido || r.sido === body.sido)) ||
    enriched[0];
  if (!target) {
    return jsonResponse({ error: "대상 시군 데이터를 찾을 수 없습니다." }, 404);
  }

  // 반경 40km 인접 시군 자동 탐지
  const adjacentSiguns = enriched
    .filter((r) => !(r.sido === target.sido && r.sigun === target.sigun))
    .map((r) => ({
      ...r,
      distanceKm: Math.round(haversineKm(target.lat, target.lon, r.lat, r.lon) * 10) / 10,
    }))
    .filter((r) => r.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);

  const avgHeadsPerFarm = target.total_farms > 0 ? target.total_heads / target.total_farms : 45;
  const cullMultiplier = diseaseType === "FMD" ? 1.0 : 0.35; // FMD: 전두수/발생농가 중심, LSD: 양성축 선별적 살처분 반영
  const cullHeads = Math.round(affectedFarms * avgHeadsPerFarm * cullMultiplier);

  const bufferHeads = adjacentSiguns.reduce((sum, s) => sum + Math.round(s.total_heads * 0.45), 0);
  const ringHeads = Math.max(0, target.total_heads - cullHeads);
  const vaccineDoses = Math.round((ringHeads + bufferHeads) * 1.08); // 8% 예비분 포함
  const dosesPerVial = diseaseType === "FMD" ? 25 : 20;
  const vials = Math.ceil(vaccineDoses / dosesPerVial);

  const personnel = Math.max(12, Math.round(affectedFarms * 4 + adjacentSiguns.length * 6 + vaccineDoses / 8000));
  const disinfectantLiters = Math.round(affectedFarms * 220 + adjacentSiguns.length * 450);
  const compensationPerHead = diseaseType === "FMD" ? 3600000 : 3400000;
  const vaccineCostPerDose = diseaseType === "FMD" ? 2200 : 3500;
  const estimatedBudgetWon =
    cullHeads * compensationPerHead +
    vaccineDoses * vaccineCostPerDose +
    disinfectantLiters * 4500 +
    personnel * 180000 * 5;

  const { weather, air } = await fetchWeatherAndAir(target.lat, target.lon);
  const currW = weather?.current || {};
  const currA = air?.current || {};

  // 기상·대기질 기반 전파 위험도 산출
  const wind = Number(currW.wind_speed_10m ?? 8);
  const humidity = Number(currW.relative_humidity_2m ?? 60);
  const pm10 = Number(currA.pm10 ?? 25);
  const pm25 = Number(currA.pm2_5 ?? 15);
  const precip = Number(currW.precipitation ?? 0);

  let riskScore = 30;
  if (wind >= 18) riskScore += 28;
  else if (wind >= 10) riskScore += 15;
  if (diseaseType === "FMD" && humidity >= 70) riskScore += 15;
  if (diseaseType === "LSD" && (currW.temperature_2m ?? 10) >= 15) riskScore += 20;
  if (pm10 >= 80 || pm25 >= 35) riskScore += 14;
  if (precip > 2) riskScore -= 10;
  riskScore = Math.max(10, Math.min(98, Math.round(riskScore)));

  const riskLevel = riskScore >= 70 ? "높음" : riskScore >= 45 ? "주의" : "보통";

  const forecast7d = (weather?.daily?.time || []).map((date, idx) => {
    const rainProb = weather.daily.precipitation_probability_max?.[idx] ?? 0;
    const maxWind = weather.daily.wind_speed_10m_max?.[idx] ?? 0;
    const suitable = rainProb <= 30 && maxWind <= 20;
    return {
      date,
      tempMin: weather.daily.temperature_2m_min?.[idx] ?? null,
      tempMax: weather.daily.temperature_2m_max?.[idx] ?? null,
      rainProb,
      maxWind,
      suitable,
    };
  });

  const recommendedDays = forecast7d.filter((d) => d.suitable).slice(0, 3).map((d) => d.date);

  await env.DB.prepare(
    "INSERT INTO simulation_logs (disease_type, target_sigun, affected_farms, cull_heads, vaccine_doses, vials) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind(diseaseType, `${target.sido} ${target.sigun}`, affectedFarms, cullHeads, vaccineDoses, vials)
    .run();

  return jsonResponse({
    diseaseType,
    target,
    affectedFarms,
    cullHeads,
    vaccineDoses,
    vials,
    dosesPerVial,
    personnel,
    disinfectantLiters,
    estimatedBudgetWon,
    adjacentSiguns,
    weatherAssessment: {
      tempC: currW.temperature_2m ?? null,
      humidity,
      windKmh: wind,
      precipMm: precip,
      pm10,
      pm25,
      riskScore,
      riskLevel,
      recommendedDays,
      forecast7d,
    },
  });
}

function decodeTextAuto(buffer) {
  const bytes = new Uint8Array(buffer);
  // UTF-8 BOM check or strict UTF-8 validation
  try {
    const utf8 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return utf8.replace(/^\uFEFF/, "");
  } catch {
    return new TextDecoder("euc-kr").decode(bytes);
  }
}

function parseCsvLine(line) {
  const out = [];
  let curr = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      out.push(curr.trim());
      curr = "";
    } else {
      curr += ch;
    }
  }
  out.push(curr.trim());
  return out;
}

async function upsertCattleRows(env, rows) {
  const stmts = rows.map((r) =>
    env.DB.prepare(
      `INSERT INTO cattle_stats (sido, sigun, hanwoo_farms, hanwoo_heads, beef_farms, beef_heads, total_farms, total_heads, base_ym, source, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(sido, sigun) DO UPDATE SET
         hanwoo_farms = excluded.hanwoo_farms,
         hanwoo_heads = excluded.hanwoo_heads,
         beef_farms = excluded.beef_farms,
         beef_heads = excluded.beef_heads,
         total_farms = excluded.total_farms,
         total_heads = excluded.total_heads,
         base_ym = excluded.base_ym,
         source = excluded.source,
         updated_at = datetime('now')`
    ).bind(
      r.sido,
      r.sigun,
      r.hanwooFarms,
      r.hanwooHeads,
      r.beefFarms,
      r.beefHeads,
      r.hanwooFarms + r.beefFarms,
      r.hanwooHeads + r.beefHeads,
      r.baseYm || "202612",
      r.source
    )
  );
  if (stmts.length > 0) {
    await env.DB.batch(stmts);
  }
}

async function handleIngestCsv(request, env) {
  let csvText = "";
  let fileName = "uploaded.csv";
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return jsonResponse({ error: "CSV 파일을 선택해 주세요." }, 400);
    }
    fileName = file.name || fileName;
    const buf = await file.arrayBuffer();
    csvText = decodeTextAuto(buf);
  } else {
    const body = await request.json();
    csvText = body.csvText || "";
    fileName = body.fileName || fileName;
  }

  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    return jsonResponse({ error: "유효한 CSV 데이터 행이 없습니다." }, 400);
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.replace(/\s+/g, ""));
  const findCol = (patterns) => headers.findIndex((h) => patterns.some((p) => h.includes(p)));

  const idxSido = findCol(["시도", "SIDO"]);
  const idxSigun = findCol(["시군", "SIGUN", "시군구"]);
  const idxHanwooFarms = findCol(["한우농가", "한우가구"]);
  const idxHanwooHeads = findCol(["한우두수", "한우마리"]);
  const idxBeefFarms = findCol(["육우농가", "육우가구"]);
  const idxBeefHeads = findCol(["육우두수", "육우마리"]);
  const idxYm = findCol(["기준년월", "기준월", "년월"]);

  if (idxSido < 0 || idxSigun < 0) {
    return jsonResponse({ error: "CSV 헤더에 '시도' 및 '시군' 컬럼이 필요합니다." }, 400);
  }

  const map = new Map();
  let rawRows = 0;
  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    const sido = (cols[idxSido] || "").trim();
    const sigun = (cols[idxSigun] || "").trim();
    if (!sido || !sigun) continue;
    rawRows += 1;

    const toNum = (idx) => (idx >= 0 ? parseInt(String(cols[idx] || "0").replace(/[^0-9]/g, ""), 10) || 0 : 0);
    const key = `${sido}|${sigun}`;
    if (!map.has(key)) {
      map.set(key, {
        sido,
        sigun,
        hanwooFarms: 0,
        hanwooHeads: 0,
        beefFarms: 0,
        beefHeads: 0,
        baseYm: idxYm >= 0 ? cols[idxYm] || "202612" : "202612",
        source: `CSV:${fileName}`,
      });
    }
    const item = map.get(key);
    item.hanwooFarms += toNum(idxHanwooFarms);
    item.hanwooHeads += toNum(idxHanwooHeads);
    item.beefFarms += toNum(idxBeefFarms);
    item.beefHeads += toNum(idxBeefHeads);
  }

  const parsedRows = [...map.values()];
  await upsertCattleRows(env, parsedRows);

  await env.DB.prepare(
    "INSERT INTO ingestion_logs (ingest_type, source_detail, raw_rows, applied_siguns, status, message) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind("CSV", fileName, rawRows, parsedRows.length, "SUCCESS", `CSV ${parsedRows.length}개 시군 반영 완료`)
    .run();

  return jsonResponse({ ok: true, rawRows, appliedSiguns: parsedRows.length });
}

async function handleIngestMafra(request, env) {
  const body = await request.json();
  const apiKey = (body.apiKey || env.MAFRA_API_KEY || "").trim();
  const gridId = (body.gridId || "").trim();
  const mode = body.mode || "hanwoo"; // hanwoo | beef

  if (!apiKey || !gridId) {
    return jsonResponse({ error: "API Key와 Grid ID를 모두 입력해 주세요." }, 400);
  }

  const existing = await env.DB.prepare("SELECT * FROM cattle_stats").all();
  const merged = new Map();
  for (const r of existing.results) {
    merged.set(`${r.sido}|${r.sigun}`, {
      sido: r.sido,
      sigun: r.sigun,
      hanwooFarms: r.hanwoo_farms,
      hanwooHeads: r.hanwoo_heads,
      beefFarms: r.beef_farms,
      beefHeads: r.beef_heads,
      baseYm: r.base_ym,
      source: `MAFRA:${gridId}`,
    });
  }

  let start = 1;
  const pageSize = 1000;
  let totalCount = Infinity;
  let rawRows = 0;

  try {
    while (start <= totalCount && start <= 5000) {
      const end = start + pageSize - 1;
      const apiUrl = `http://211.237.50.150:7080/openapi/${encodeURIComponent(
        apiKey
      )}/json/${encodeURIComponent(gridId)}/${start}/${end}`;
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error(`MAFRA HTTP ${res.status}`);
      const json = await res.json();
      const gridData = json[gridId];
      if (!gridData || !Array.isArray(gridData.row)) {
        throw new Error(json?.result?.message || "MAFRA 응답 포맷이 올바르지 않습니다.");
      }
      totalCount = Number(gridData.totalCnt || gridData.row.length);

      for (const row of gridData.row) {
        const sido = String(row.CTPRVN_NM || row.SIDO_NM || row.SIDO || "").trim();
        const sigun = String(row.SIGNGU_NM || row.SIGUN_NM || row.SIGUN || "").trim();
        if (!sido || !sigun) continue;
        rawRows += 1;

        const farms = parseInt(row.FHS_CNT || row.FARM_CNT || row.BRDG_FRMHS_CO || 0, 10) || 0;
        const heads = parseInt(row.LVSTCK_CNT || row.HEAD_CNT || row.BRDG_CO || 0, 10) || 0;
        const baseYm = String(row.STDR_YM || row.BASE_YM || "202612").trim();

        const key = `${sido}|${sigun}`;
        const prev = merged.get(key) || {
          sido,
          sigun,
          hanwooFarms: 0,
          hanwooHeads: 0,
          beefFarms: 0,
          beefHeads: 0,
          baseYm,
          source: `MAFRA:${gridId}`,
        };

        if (mode === "beef") {
          prev.beefFarms = farms;
          prev.beefHeads = heads;
        } else {
          prev.hanwooFarms = farms;
          prev.hanwooHeads = heads;
        }
        prev.baseYm = baseYm;
        prev.source = `MAFRA:${gridId}`;
        merged.set(key, prev);
      }

      if (gridData.row.length < pageSize) break;
      start += pageSize;
    }

    const rowsToSave = [...merged.values()].filter((r) => r.source === `MAFRA:${gridId}`);
    await upsertCattleRows(env, rowsToSave);

    await env.DB.prepare(
      "INSERT INTO ingestion_logs (ingest_type, source_detail, raw_rows, applied_siguns, status, message) VALUES (?, ?, ?, ?, ?, ?)"
    )
      .bind("MAFRA", `${gridId} (${mode})`, rawRows, rowsToSave.length, "SUCCESS", `MAFRA OpenAPI 수집 완료`)
      .run();

    return jsonResponse({ ok: true, rawRows, appliedSiguns: rowsToSave.length });
  } catch (err) {
    await env.DB.prepare(
      "INSERT INTO ingestion_logs (ingest_type, source_detail, raw_rows, applied_siguns, status, message) VALUES (?, ?, ?, ?, ?, ?)"
    )
      .bind("MAFRA", `${gridId} (${mode})`, rawRows, 0, "FAILED", err.message)
      .run();
    return jsonResponse({ error: `MAFRA 수집 실패: ${err.message}` }, 502);
  }
}

async function handleGetNews() {
  const rssUrl =
    "https://news.google.com/rss/search?q=%EA%B5%AC%EC%A0%9C%EC%97%AD+OR+%EB%9F%BC%ED%94%BC%EC%8A%A4%ED%82%A8%EB%B3%91+%EA%B0%80%EC%B6%95%EB%B0%A9%EC%97%AD&hl=ko&gl=KR&ceid=KR:ko";
  try {
    const res = await fetch(rssUrl, { headers: { "User-Agent": "AegisFarmKR/1.0" } });
    if (!res.ok) throw new Error(`RSS ${res.status}`);
    const xml = await res.text();

    const items = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let m;
    while ((m = itemRegex.exec(xml)) !== null && items.length < 6) {
      const block = m[1];
      const extract = (tag) => {
        const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
        return match ? match[1].replace(/<!\[CDATA\[|\]\]>/g, "").trim() : "";
      };
      items.push({
        title: extract("title"),
        link: extract("link"),
        pubDate: extract("pubDate"),
        source: extract("source") || "Google News",
      });
    }
    return jsonResponse({ items });
  } catch (err) {
    return jsonResponse({ items: [], error: err.message });
  }
}

async function handleAdminLogin(request, env) {
  const body = await request.json();
  const expected = env.ADMIN_PASSWORD || "ax_123";
  if ((body.password || "") !== expected) {
    return jsonResponse({ error: "비밀번호가 올바르지 않습니다." }, 401);
  }
  const token = await signAdminToken(expected);
  return jsonResponse({ token });
}

async function handleAdminOverview(request, env) {
  if (!(await verifyAdminToken(request, env))) {
    return jsonResponse({ error: "인증이 필요합니다." }, 401);
  }

  const [ingestRes, simRes, statsRes, weatherRes] = await Promise.all([
    env.DB.prepare("SELECT * FROM ingestion_logs ORDER BY id DESC LIMIT 30").all(),
    env.DB.prepare("SELECT * FROM simulation_logs ORDER BY id DESC LIMIT 30").all(),
    env.DB.prepare("SELECT * FROM cattle_stats ORDER BY total_heads DESC").all(),
    env.DB.prepare("SELECT * FROM weather_snapshots ORDER BY id DESC LIMIT 20").all(),
  ]);

  return jsonResponse({
    ingestionLogs: ingestRes.results,
    simulationLogs: simRes.results,
    cattleStats: statsRes.results,
    weatherSnapshots: weatherRes.results,
  });
}

async function handleAdminReseed(request, env) {
  if (!(await verifyAdminToken(request, env))) {
    return jsonResponse({ error: "인증이 필요합니다." }, 401);
  }

  const rows = SEED_ROWS.map(([sido, sigun, hf, hh, bf, bh]) => ({
    sido,
    sigun,
    hanwooFarms: hf,
    hanwooHeads: hh,
    beefFarms: bf,
    beefHeads: bh,
    baseYm: "202612",
    source: "SEED",
  }));
  await upsertCattleRows(env, rows);

  await env.DB.prepare(
    "INSERT INTO ingestion_logs (ingest_type, source_detail, raw_rows, applied_siguns, status, message) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind("SEED", "Admin Reseed (42개 주요 시군)", rows.length, rows.length, "SUCCESS", "초기 시드 재적재 완료")
    .run();

  return jsonResponse({ ok: true, count: rows.length });
}

async function handleAdminCollectWeather(request, env) {
  if (!(await verifyAdminToken(request, env))) {
    return jsonResponse({ error: "인증이 필요합니다." }, 401);
  }

  const hubs = [
    ["경기도", "안성시"],
    ["강원특별자치도", "횡성군"],
    ["충청남도", "홍성군"],
    ["전북특별자치도", "정읍시"],
    ["전라남도", "영암군"],
    ["경상북도", "상주시"],
    ["경상남도", "합천군"],
    ["제주특별자치도", "제주시"],
  ];

  const lats = hubs.map(([sd, sg]) => getCoordsForRegion(sd, sg).lat).join(",");
  const lons = hubs.map(([sd, sg]) => getCoordsForRegion(sd, sg).lon).join(",");

  const [wRes, aRes] = await Promise.all([
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FSeoul`),
    fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=pm10,pm2_5&timezone=Asia%2FSeoul`).catch(() => null),
  ]);

  if (!wRes.ok) {
    return jsonResponse({ error: "Open-Meteo 수집 실패" }, 502);
  }
  const wArr = await wRes.json();
  const aArr = aRes && aRes.ok ? await aRes.json() : [];

  const stmts = hubs.map(([sd, sg], idx) => {
    const wc = (Array.isArray(wArr) ? wArr[idx] : wArr)?.current || {};
    const ac = (Array.isArray(aArr) ? aArr[idx] : aArr)?.current || {};
    return env.DB.prepare(
      "INSERT INTO weather_snapshots (sigun, temp_c, humidity, wind_kmh, pm10, pm25) VALUES (?, ?, ?, ?, ?, ?)"
    ).bind(`${sd} ${sg}`, wc.temperature_2m ?? null, wc.relative_humidity_2m ?? null, wc.wind_speed_10m ?? null, ac.pm10 ?? null, ac.pm2_5 ?? null);
  });

  await env.DB.batch(stmts);
  await env.DB.prepare(
    "INSERT INTO ingestion_logs (ingest_type, source_detail, raw_rows, applied_siguns, status, message) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind("WEATHER", "주요 거점 8개 시군 기상·대기질 일괄 수집", hubs.length, hubs.length, "SUCCESS", "Open-Meteo 실시간 스냅샷 저장")
    .run();

  return jsonResponse({ ok: true, collected: hubs.length });
}

async function handleFieldRoute(request) {
  const body = await request.json();
  const points = Array.isArray(body.points) ? body.points : [];
  if (points.length < 2) {
    return jsonResponse({ error: "경유지가 2개 이상 필요합니다." }, 400);
  }

  const legs = await Promise.all(
    points.slice(0, -1).map(async (from, i) => {
      const to = points[i + 1];
      const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("OSRM error");
        const data = await res.json();
        const route = data.routes?.[0];
        if (!route) throw new Error("No route");
        return {
          distanceM: Math.round(route.distance),
          durationS: Math.round(route.duration),
          coords: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
        };
      } catch {
        const km = haversineKm(from.lat, from.lng, to.lat, to.lng);
        return {
          distanceM: Math.round(km * 1000),
          durationS: Math.round((km / 40) * 3600),
          coords: [
            [from.lat, from.lng],
            [to.lat, to.lng],
          ],
        };
      }
    })
  );

  const distanceM = legs.reduce((s, l) => s + l.distanceM, 0);
  const durationS = legs.reduce((s, l) => s + l.durationS, 0);
  return jsonResponse({ provider: "osrm", distanceM, durationS, segments: legs });
}

async function handleFieldGeocode(url) {
  const q = (url.searchParams.get("q") || "").trim();
  if (!q) return jsonResponse({ found: false });

  try {
    const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&countrycodes=kr&format=json&limit=1&accept-language=ko`;
    const res = await fetch(nomUrl, { headers: { "User-Agent": "AegisFarmKR/1.0" } });
    if (res.ok) {
      const arr = await res.json();
      if (Array.isArray(arr) && arr.length > 0) {
        return jsonResponse({
          found: true,
          lat: Number(arr[0].lat),
          lng: Number(arr[0].lon),
          name: arr[0].display_name,
        });
      }
    }
  } catch {}

  try {
    const phUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=1`;
    const res = await fetch(phUrl);
    if (res.ok) {
      const data = await res.json();
      const feat = data.features?.[0];
      if (feat?.geometry?.coordinates) {
        return jsonResponse({
          found: true,
          lat: feat.geometry.coordinates[1],
          lng: feat.geometry.coordinates[0],
          name: feat.properties?.name || q,
        });
      }
    }
  } catch {}

  return jsonResponse({ found: false });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      });
    }

    const url = new URL(request.url);
    const { pathname } = url;

    try {
      if (pathname === "/api/regions" && request.method === "GET") {
        return await handleGetRegions(url, env);
      }
      if (pathname === "/api/calculate" && request.method === "POST") {
        return await handleCalculate(request, env);
      }
      if (pathname === "/api/ingest/csv" && request.method === "POST") {
        return await handleIngestCsv(request, env);
      }
      if (pathname === "/api/ingest/mafra" && request.method === "POST") {
        return await handleIngestMafra(request, env);
      }
      if (pathname === "/api/news" && request.method === "GET") {
        return await handleGetNews();
      }
      if (pathname === "/api/admin/login" && request.method === "POST") {
        return await handleAdminLogin(request, env);
      }
      if (pathname === "/api/admin/overview" && request.method === "GET") {
        return await handleAdminOverview(request, env);
      }
      if (pathname === "/api/admin/reseed" && request.method === "POST") {
        return await handleAdminReseed(request, env);
      }
      if (pathname === "/api/admin/collect-weather" && request.method === "POST") {
        return await handleAdminCollectWeather(request, env);
      }
      if (pathname === "/api/disinfection" && request.method === "GET") {
        return jsonResponse({ items: DISINFECTION_ITEMS });
      }
      if (pathname === "/api/route" && request.method === "POST") {
        return await handleFieldRoute(request);
      }
      if (pathname === "/api/geocode" && request.method === "GET") {
        return await handleFieldGeocode(url);
      }

      // Route shorthands (/admin -> /admin.html, /field -> /field.html)
      if (pathname === "/admin") {
        const adminUrl = new URL("/admin.html", url.origin);
        return env.ASSETS.fetch(new Request(adminUrl.toString(), request));
      }
      if (pathname === "/field") {
        const fieldUrl = new URL("/field.html", url.origin);
        return env.ASSETS.fetch(new Request(fieldUrl.toString(), request));
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      return jsonResponse({ error: err.message || "Internal Server Error" }, 500);
    }
  },
};
