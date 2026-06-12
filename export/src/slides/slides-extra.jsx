/* global React */
const D2 = window.ATMOS_DATA;
const SlideShell = window.SlideShell;

// ─────────────────────────────────────────────────────────
// 10a · 3년 재무 추정 (P&L + 누적 손익 차트)
// ─────────────────────────────────────────────────────────
function S10Financials({ theme }) {
  // 3년 시뮬레이션 — venues × ARPU × margin
  const years = [
    { y: "2026", venues: 5,   arpu: 24, rev: 120,  cogs: 18,  opex: 250, ebitda: -148, cum: -148, note: "1단계 PoC + 2단계 출시" },
    { y: "2027", venues: 50,  arpu: 36, rev: 1800, cogs: 270, opex: 900, ebitda: 630,  cum: 482,  note: "B2B 50개 + Pre-A" },
    { y: "2028", venues: 200, arpu: 48, rev: 9600, cogs: 1440,opex: 3200, ebitda: 4960,cum: 5442, note: "글로벌 + Series A" },
  ];
  // 차트 좌표 — 매출(막대) + 누적 EBITDA(선)
  const chartW = 520, chartH = 200, padL = 40, padR = 12, padT = 12, padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxRev = 10000;
  const minCum = -200;
  const maxCum = 6000;
  const xFor = (i) => padL + (innerW / 3) * (i + 0.5);
  const barW = (innerW / 3) * 0.42;
  const yRev = (v) => padT + innerH - (v / maxRev) * innerH;
  const yCum = (v) => padT + innerH - ((v - minCum) / (maxCum - minCum)) * innerH;
  const cumPath = years.map((d, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yCum(d.cum)}`).join(" ");
  const bepY = yCum(0); // 0 라인 (BEP)

  return (
    <SlideShell theme={theme} num={10} total={15} section="03 · SCALE-UP / FINANCIALS">
      <div className="eyebrow accent" style={{ marginBottom: 10 }}>03 · 성장전략 — 3년 재무 추정</div>
      <h2 style={{ fontSize: 34, marginBottom: 6 }}>2027 BEP 통과 · 2028 매출 96억 · 영업이익률 51.7%.</h2>
      <p style={{ fontSize: 13.5, color: "var(--fg-2)", maxWidth: 980, marginBottom: 16 }}>
        보수적 가정 (ARPU 점진 상승, 거점 확장 50→200, 2028 글로벌 진출 후 ARPU $4K 가정). HW 마진 85% + SaaS 운영비 고정비화 효과.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 16, flex: 1 }}>
        {/* P&L 표 */}
        <div className="surface" style={{ padding: 0, borderRadius: 4, overflow: "hidden" }}>
          <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--surface)" }}>
                {["연도","거점수","ARPU(₩M)","매출","COGS","OPEX","EBITDA","누적","주석"].map((h, i) => (
                  <th key={h} align={i < 2 ? "left" : "right"} style={{ padding: "9px 10px", fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {years.map((y, i) => (
                <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "10px", fontWeight: 600 }} className="mono">{y.y}</td>
                  <td style={{ padding: "10px" }} className="mono">{y.venues}</td>
                  <td style={{ padding: "10px", textAlign: "right" }} className="mono">{y.arpu}</td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: 500 }} className="mono">{y.rev.toLocaleString()}</td>
                  <td style={{ padding: "10px", textAlign: "right", color: "var(--fg-2)" }} className="mono">{y.cogs.toLocaleString()}</td>
                  <td style={{ padding: "10px", textAlign: "right", color: "var(--fg-2)" }} className="mono">{y.opex.toLocaleString()}</td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: 600, color: y.ebitda < 0 ? "var(--warn)" : "var(--accent)" }} className="mono">
                    {y.ebitda < 0 ? "−" : ""}{Math.abs(y.ebitda).toLocaleString()}
                  </td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: 600, color: y.cum < 0 ? "var(--warn)" : "var(--accent)" }} className="mono">
                    {y.cum < 0 ? "−" : ""}{Math.abs(y.cum).toLocaleString()}
                  </td>
                  <td style={{ padding: "10px", color: "var(--fg-3)", fontSize: 10.5 }}>{y.note}</td>
                </tr>
              ))}
              <tr style={{ borderTop: "2px solid var(--line-2)", background: "var(--bg-2)" }}>
                <td colSpan={3} style={{ padding: "10px", fontWeight: 600, fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase" }}>3년 합계</td>
                <td className="mono" style={{ padding: "10px", textAlign: "right", fontWeight: 600 }}>11,520</td>
                <td className="mono" style={{ padding: "10px", textAlign: "right", color: "var(--fg-2)" }}>1,728</td>
                <td className="mono" style={{ padding: "10px", textAlign: "right", color: "var(--fg-2)" }}>4,350</td>
                <td className="mono accent" style={{ padding: "10px", textAlign: "right", fontWeight: 700 }}>5,442</td>
                <td className="mono accent" style={{ padding: "10px", textAlign: "right", fontWeight: 700 }}>5,442</td>
                <td style={{ padding: "10px", color: "var(--fg-3)", fontSize: 10 }}>단위: 백만원</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 차트 + 가정 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="surface" style={{ padding: 14, borderRadius: 4 }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>매출 (막대) · 누적 EBITDA (선) · BEP</div>
            <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: "100%", height: 200, display: "block" }}>
              {/* y-grid */}
              {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
                <line key={i} x1={padL} x2={chartW - padR}
                      y1={padT + innerH * t} y2={padT + innerH * t}
                      stroke="var(--line)" strokeDasharray="2,3" />
              ))}
              {/* BEP 0-line */}
              <line x1={padL} x2={chartW - padR} y1={bepY} y2={bepY} stroke="var(--warn)" strokeWidth="1.2" strokeDasharray="4,3" />
              <text x={chartW - padR - 4} y={bepY - 4} fontSize="9" fill="var(--warn)" textAnchor="end" fontFamily="IBM Plex Mono">BEP</text>
              {/* bars: revenue */}
              {years.map((d, i) => {
                const h = (d.rev / maxRev) * innerH;
                const y = padT + innerH - h;
                return (
                  <g key={i}>
                    <rect x={xFor(i) - barW / 2} y={y} width={barW} height={h}
                          fill="var(--accent)" opacity="0.22" />
                    <rect x={xFor(i) - barW / 2} y={y} width={barW} height={2}
                          fill="var(--accent)" />
                    <text x={xFor(i)} y={y - 6} fontSize="9.5" fill="var(--fg)"
                          textAnchor="middle" fontFamily="IBM Plex Mono">
                      {d.rev >= 1000 ? `${(d.rev/1000).toFixed(1)}B` : `${d.rev}M`}
                    </text>
                  </g>
                );
              })}
              {/* cum line */}
              <path d={cumPath} stroke="var(--accent-2)" strokeWidth="2" fill="none" />
              {years.map((d, i) => (
                <g key={i}>
                  <circle cx={xFor(i)} cy={yCum(d.cum)} r="3.5" fill="var(--accent-2)" stroke="var(--bg)" strokeWidth="1.5" />
                </g>
              ))}
              {/* x labels */}
              {years.map((d, i) => (
                <text key={i} x={xFor(i)} y={chartH - 8} fontSize="10" fill="var(--fg-2)"
                      textAnchor="middle" fontFamily="IBM Plex Mono">{d.y}</text>
              ))}
              {/* legend */}
              <g transform={`translate(${padL}, ${padT - 2})`}>
                <rect x="0" y="-8" width="10" height="6" fill="var(--accent)" opacity="0.4" />
                <text x="14" y="-3" fontSize="9.5" fill="var(--fg-2)" fontFamily="IBM Plex Mono">매출</text>
                <line x1="56" y1="-5" x2="68" y2="-5" stroke="var(--accent-2)" strokeWidth="2" />
                <circle cx="62" cy="-5" r="2" fill="var(--accent-2)" />
                <text x="74" y="-3" fontSize="9.5" fill="var(--fg-2)" fontFamily="IBM Plex Mono">누적 EBITDA</text>
              </g>
            </svg>
          </div>
          <div className="surface" style={{ padding: 14, borderRadius: 4, flex: 1 }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>핵심 가정</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 11.5, color: "var(--fg-2)", lineHeight: 1.5 }}>
              <div><strong style={{ color: "var(--fg)" }}>거점 확장</strong><br/>5 → 50 → 200, CAC ₩6M 유지</div>
              <div><strong style={{ color: "var(--fg)" }}>ARPU 상승</strong><br/>₩24M → ₩48M (대형 venue 비중↑)</div>
              <div><strong style={{ color: "var(--fg)" }}>COGS</strong><br/>매출 15% (HW + 클라우드)</div>
              <div><strong style={{ color: "var(--fg)" }}>OPEX</strong><br/>인력 + 영업 + R&D 고정비화</div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

// ─────────────────────────────────────────────────────────
// 10b · Risk & Mitigation (2×2 매트릭스 + 대응 표)
// ─────────────────────────────────────────────────────────
function S10Risk({ theme }) {
  // 5개 핵심 리스크 (probability 1-5, impact 1-5)
  const risks = [
    { id: "R1", label: "기술", title: "정밀도가 cm-level 미달", p: 2, i: 5, mit: "HW 트랙 cm-level 확보 + SW 트랙 1.5m 허용 정책" },
    { id: "R2", label: "시장", title: "B2B venue 영업 사이클 지연", p: 4, i: 4, mit: "EAA 의무 시설 우선 + 시각장애인 단체 레퍼런스 확보" },
    { id: "R3", label: "경쟁", title: "GoodMaps·Waymap 한국 진출", p: 3, i: 3, mit: "한국어 도메인 + 802.11bf 동적 객체 감지 1축 락인" },
    { id: "R4", label: "규제", title: "EU AI Act / GDPR 강화", p: 3, i: 4, mit: "On-Device 처리 · Privacy-by-Design 설계" },
    { id: "R5", label: "운영", title: "엣지보드 양산 단가 상승", p: 2, i: 3, mit: "MOQ 1만대 BOM 협상 + 듀얼 벤더 + ODM 전환 옵션" },
  ];
  const W = 360, H = 240, pad = 32;
  const xFor = (p) => pad + ((p - 1) / 4) * (W - 2 * pad);
  const yFor = (i) => H - pad - ((i - 1) / 4) * (H - 2 * pad);

  return (
    <SlideShell theme={theme} num={11} total={15} section="03 · SCALE-UP / RISK">
      <div className="eyebrow accent" style={{ marginBottom: 10 }}>03 · 성장전략 — Risk & Mitigation</div>
      <h2 style={{ fontSize: 36, marginBottom: 6 }}>5개 핵심 리스크 — 모두 사전 대응 가능 영역.</h2>
      <p style={{ fontSize: 13.5, color: "var(--fg-2)", maxWidth: 980, marginBottom: 18 }}>
        영업 사이클 지연(R2)이 가장 큰 잠재 리스크 — EAA 발효 시점에 정렬해 강제 수요로 흡수. 기술 리스크는 SW/HW 듀얼 트랙으로 분산.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 18, flex: 1 }}>
        {/* 매트릭스 */}
        <div className="surface" style={{ padding: 18, borderRadius: 4, display: "flex", flexDirection: "column" }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 10 }}>발생가능성 × 영향도 매트릭스</div>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 240, display: "block" }}>
            {/* quadrant fills */}
            <rect x={xFor(3)} y={pad} width={W - pad - xFor(3)} height={yFor(3) - pad}
                  fill="var(--warn)" opacity="0.10" />
            <rect x={pad} y={pad} width={xFor(3) - pad} height={yFor(3) - pad}
                  fill="var(--accent-2)" opacity="0.06" />
            <rect x={xFor(3)} y={yFor(3)} width={W - pad - xFor(3)} height={H - pad - yFor(3)}
                  fill="var(--accent-2)" opacity="0.06" />
            {/* grid */}
            {[1,2,3,4,5].map((v) => (
              <g key={v}>
                <line x1={xFor(v)} y1={pad} x2={xFor(v)} y2={H - pad} stroke="var(--line)" strokeDasharray="2,3" />
                <line x1={pad} y1={yFor(v)} x2={W - pad} y2={yFor(v)} stroke="var(--line)" strokeDasharray="2,3" />
              </g>
            ))}
            {/* axes */}
            <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--line-2)" />
            <line x1={pad} y1={pad} x2={pad} y2={H - pad} stroke="var(--line-2)" />
            {/* axis labels */}
            <text x={W / 2} y={H - 6} fontSize="10" fill="var(--fg-3)" textAnchor="middle" fontFamily="IBM Plex Mono">발생 가능성 →</text>
            <text x={10} y={H / 2} fontSize="10" fill="var(--fg-3)" textAnchor="middle" fontFamily="IBM Plex Mono"
                  transform={`rotate(-90, 10, ${H/2})`}>영향도 →</text>
            <text x={W - pad - 4} y={pad + 12} fontSize="9.5" fill="var(--warn)" textAnchor="end" fontFamily="IBM Plex Mono" fontWeight="600">DANGER ZONE</text>
            {/* risk dots */}
            {risks.map((r, idx) => (
              <g key={r.id}>
                <circle cx={xFor(r.p)} cy={yFor(r.i)} r="14"
                        fill="var(--accent)" opacity="0.18" />
                <circle cx={xFor(r.p)} cy={yFor(r.i)} r="9"
                        fill="var(--accent)" />
                <text x={xFor(r.p)} y={yFor(r.i) + 3.5} fontSize="11" fill="#0A0E12"
                      textAnchor="middle" fontFamily="IBM Plex Mono" fontWeight="700">{r.id}</text>
              </g>
            ))}
          </svg>
        </div>

        {/* 리스크 리스트 + 대응 */}
        <div className="surface" style={{ padding: 0, borderRadius: 4, overflow: "hidden" }}>
          <table style={{ width: "100%", fontSize: 11.5, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--surface)" }}>
                {["", "구분", "리스크", "대응 전략"].map(h => (
                  <th key={h} align="left" style={{ padding: "10px 12px", fontSize: 10, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {risks.map((r, i) => (
                <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "11px 12px" }}>
                    <span className="mono" style={{
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      width: 22, height: 22, borderRadius: 99,
                      background: "var(--accent)", color: "#0A0E12",
                      fontSize: 10, fontWeight: 700
                    }}>{r.id}</span>
                  </td>
                  <td style={{ padding: "11px 12px", color: "var(--fg-3)", fontSize: 10.5 }} className="mono">{r.label}</td>
                  <td style={{ padding: "11px 12px", fontWeight: 600 }}>{r.title}</td>
                  <td style={{ padding: "11px 12px", color: "var(--fg-2)", lineHeight: 1.5 }}>{r.mit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SlideShell>
  );
}

// ─────────────────────────────────────────────────────────
// 10c · 경쟁력 + 스케일업 (Moat → Scale path)
// ─────────────────────────────────────────────────────────
function S10Moat({ theme }) {
  return (
    <SlideShell theme={theme} num={12} total={15} section="03 · SCALE-UP / MOAT × SCALE">
      <div className="eyebrow accent" style={{ marginBottom: 8 }}>03 · 성장전략 — 경쟁력 × 스케일업</div>
      <h2 style={{ fontSize: 32, marginBottom: 6 }}>
        시각장애인 데이터로 venue를 선점 — <span className="accent">AR 시대 실내 공간 데이터 공급자</span>로 확장.
      </h2>
      <p style={{ fontSize: 12.5, color: "var(--fg-2)", maxWidth: 1140, marginBottom: 12 }}>
        해자는 시간이 갈수록 두꺼워진다. 데이터·표준·플랫폼 3축이 직렬로 누적 — 경쟁사가 같은 venue에 진입하려면 전체 스택을 다시 빌드해야 한다.
        선점 데이터는 그대로 다음 사용자층(고령자·외국인·일반·AR 글래스)으로 확장된다.
      </p>

      {/* 3-tier vertical stack — 시간축 위에서 점점 두꺼워지는 해자 */}
      <div className="surface" style={{ padding: 14, borderRadius: 4, marginBottom: 10 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>3중 해자 — 시간축 누적 구조</div>
        <MoatStack />
      </div>

      {/* 사용자 확장 경로 (수평 4단) */}
      <div className="surface" style={{ padding: 14, borderRadius: 4, flex: 1 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 10 }}>사용자 확장 경로 — 같은 인프라, 4배 시장</div>
        <ScaleArrow />
      </div>
    </SlideShell>
  );
}

function MoatStack() {
  const layers = [
    {
      depth: "L1 · 1년차",
      title: "데이터 해자",
      detail: "venue별 RF 지문은 그 공간에서만 의미. 신규 진입자는 venue 단위로 다시 매핑 — 시간 비대칭 구조.",
      proof: "Atmos 보유 venue 1년 후 = 경쟁사 0년차 신규 진입과 동등한 정확도 격차",
      width: 100,
    },
    {
      depth: "L2 · 2~3년차",
      title: "표준·규제 해자",
      detail: "EAA 적합 인증 + 한국 정부 R&D 트랙레코드 + IEEE 802.11bf 위원회 참여로 spec 영향력 확보.",
      proof: "비기술 자산 — 후발주자가 단기간에 따라잡기 불가능한 인증·정책 자산",
      width: 78,
    },
    {
      depth: "L3 · 3년차+",
      title: "플랫폼 해자 — AR 시대 진입권",
      detail: "Meta·Apple AR 글래스가 실내에서 동작하려면 venue 데이터가 필수. 시각장애인 데이터로 선제 확보한 venue 풀이 AR 공급자 포지션으로 전환.",
      proof: "현재 시각장애인 시장 → 미래 AR 인프라 시장 — 단일 자산의 두 번 수확",
      width: 56,
    },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {layers.map((l, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "92px 1fr", gap: 12, alignItems: "stretch" }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingRight: 8, borderRight: "1px solid var(--line-2)" }}>
            <div className="mono accent" style={{ fontSize: 10.5, fontWeight: 700, lineHeight: 1.1 }}>{l.depth}</div>
          </div>
          <div style={{ position: "relative", padding: "10px 14px", background: "var(--bg-2)", borderRadius: 4, border: "1px solid var(--line)", overflow: "hidden" }}>
            {/* depth bar */}
            <div style={{
              position: "absolute", left: 0, top: 0, bottom: 0, width: `${l.width}%`,
              background: "linear-gradient(90deg, color-mix(in oklch, var(--accent) 14%, transparent), transparent)",
              pointerEvents: "none"
            }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--fg)" }}>{l.title}</div>
                <div className="mono" style={{ fontSize: 10, color: "var(--accent)", letterSpacing: "0.08em", textTransform: "uppercase" }}>moat depth {l.width}%</div>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--fg-2)", lineHeight: 1.5, marginBottom: 4 }}>{l.detail}</div>
              <div style={{ fontSize: 10.5, color: "var(--fg-3)", borderLeft: "2px solid var(--accent)", paddingLeft: 8 }}>
                <span className="mono">PROOF</span> · {l.proof}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ScaleArrow() {
  const stages = [
    { label: "시각장애인", size: "25만",        en: "VISUALLY IMPAIRED",  note: "도메인 + 정책 + 진입권",  fill: 0.3 },
    { label: "+ 고령자",   size: "850만",       en: "ELDERLY (KR)",       note: "동일 핵심 기능 (방향+위험)", fill: 0.55 },
    { label: "+ 외국인",   size: "1,700만/년",  en: "INBOUND TRAVELERS",  note: "다국어 + 문화권 어댑테이션", fill: 0.78 },
    { label: "+ 일반·AR",  size: "5천만+",      en: "GENERAL · AR ERA",   note: "venue 데이터 = AR 인프라",   fill: 1.0 },
  ];
  const W = 1140, H = 130;
  const padX = 24;
  const stepW = (W - 2 * padX) / stages.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 130, display: "block" }}>
      <defs>
        <marker id="scaleArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
        </marker>
      </defs>
      {/* base arrow line */}
      <line x1={padX} y1={H/2} x2={W - padX - 6} y2={H/2}
            stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3,3" markerEnd="url(#scaleArr)" opacity="0.65" />
      {stages.map((s, i) => {
        const cx = padX + stepW * (i + 0.5);
        const r = 22 + s.fill * 16;
        return (
          <g key={i}>
            {/* circle node */}
            <circle cx={cx} cy={H/2} r={r} fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.6" opacity={0.4 + s.fill * 0.6} />
            <circle cx={cx} cy={H/2} r={r * 0.6} fill="var(--accent)" opacity={0.18 + s.fill * 0.45} />
            {/* size in circle */}
            <text x={cx} y={H/2 + 1} fontSize="11" fill="var(--fg)" textAnchor="middle" fontWeight="700" fontFamily="IBM Plex Mono">{s.size}</text>
            {/* label above */}
            <text x={cx} y={H/2 - r - 8} fontSize="11.5" fill="var(--fg)" textAnchor="middle" fontWeight="600">{s.label}</text>
            {/* en mono below */}
            <text x={cx} y={H/2 + r + 14} fontSize="9" fill="var(--fg-3)" textAnchor="middle" fontFamily="IBM Plex Mono" letterSpacing="0.05em">{s.en}</text>
            <text x={cx} y={H/2 + r + 26} fontSize="9.5" fill="var(--fg-2)" textAnchor="middle">{s.note}</text>
          </g>
        );
      })}
    </svg>
  );
}

// EXPORT
Object.assign(window, { S10Financials, S10Risk, S10Moat });
