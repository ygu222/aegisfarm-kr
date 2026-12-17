let adminToken = sessionStorage.getItem("aegis_admin_token") || "";

const els = {
  lockScreen: document.getElementById("lock-screen"),
  adminConsole: document.getElementById("admin-console"),
  password: document.getElementById("admin-password"),
  btnLogin: document.getElementById("btn-login"),
  loginError: document.getElementById("login-error"),
  btnReseed: document.getElementById("btn-reseed"),
  btnCollectWeather: document.getElementById("btn-collect-weather"),
  btnRefresh: document.getElementById("btn-refresh-admin"),
  adminStatus: document.getElementById("admin-status"),
  tblIngest: document.getElementById("tbl-ingest"),
  tblSim: document.getElementById("tbl-sim"),
  tblStats: document.getElementById("tbl-stats"),
};

async function authFetch(url, options = {}) {
  return fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${adminToken}`,
    },
  });
}

async function loadOverview() {
  const res = await authFetch("/api/admin/overview");
  if (res.status === 401) {
    adminToken = "";
    sessionStorage.removeItem("aegis_admin_token");
    els.lockScreen.classList.remove("hidden");
    els.adminConsole.classList.add("hidden");
    return;
  }

  const data = await res.json();
  els.lockScreen.classList.add("hidden");
  els.adminConsole.classList.remove("hidden");

  els.tblIngest.innerHTML = (data.ingestionLogs || [])
    .map(
      (r) =>
        `<tr><td>${r.id}</td><td>${r.ingest_type}</td><td>${r.source_detail}</td><td>${r.raw_rows}</td><td>${r.applied_siguns}</td><td>${r.status}</td><td>${r.message || ""}</td><td>${r.created_at}</td></tr>`
    )
    .join("");

  els.tblSim.innerHTML = (data.simulationLogs || [])
    .map(
      (r) =>
        `<tr><td>${r.id}</td><td>${r.disease_type}</td><td>${r.target_sigun}</td><td>${r.affected_farms}</td><td>${r.cull_heads.toLocaleString()}</td><td>${r.vaccine_doses.toLocaleString()}</td><td>${r.vials.toLocaleString()}</td><td>${r.created_at}</td></tr>`
    )
    .join("");

  els.tblStats.innerHTML = (data.cattleStats || [])
    .map(
      (r) =>
        `<tr><td>${r.sido}</td><td>${r.sigun}</td><td>${r.hanwoo_farms.toLocaleString()} / ${r.hanwoo_heads.toLocaleString()}</td><td>${r.beef_farms.toLocaleString()} / ${r.beef_heads.toLocaleString()}</td><td><strong>${r.total_heads.toLocaleString()}</strong></td><td>${r.base_ym}</td><td>${r.source}</td></tr>`
    )
    .join("");
}

els.btnLogin.addEventListener("click", async () => {
  els.loginError.textContent = "";
  const res = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password: els.password.value }),
  });
  const data = await res.json();
  if (!res.ok) {
    els.loginError.textContent = data.error || "로그인 실패";
    return;
  }
  adminToken = data.token;
  sessionStorage.setItem("aegis_admin_token", adminToken);
  loadOverview();
});

els.password.addEventListener("keydown", (e) => {
  if (e.key === "Enter") els.btnLogin.click();
});

els.btnReseed.addEventListener("click", async () => {
  els.adminStatus.textContent = "초기 시드 재적재 중...";
  const res = await authFetch("/api/admin/reseed", { method: "POST" });
  const data = await res.json();
  els.adminStatus.textContent = res.ok ? `Reseed 완료 (${data.count}개 시군)` : data.error;
  loadOverview();
});

els.btnCollectWeather.addEventListener("click", async () => {
  els.adminStatus.textContent = "주요 거점 기상 일괄 수집 중...";
  const res = await authFetch("/api/admin/collect-weather", { method: "POST" });
  const data = await res.json();
  els.adminStatus.textContent = res.ok ? `기상 스냅샷 ${data.collected}개 거점 수집 완료` : data.error;
  loadOverview();
});

els.btnRefresh.addEventListener("click", loadOverview);

if (adminToken) {
  loadOverview();
}
