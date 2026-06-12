/* global React */
const { useMemo } = React;
const D = window.ATMOS_DATA;

// =================== UTIL ===================
function SlideShell({ theme = "dark", num, total, section, children, gap = "15px" }) {
  return (
    <div className={`slide t-${theme}`}>
      <div className="slide-frame" style={{ width: "1280px", height: "720px", alignItems: "stretch", justifyContent: "flex-start", gap }}>
        <div className="slide-header">
          <span>ATMOS · 소리블록</span>
          <span>{section}</span>
        </div>
        {children}
        <div className="slide-footer">
          <span>BUSINESS PLAN · 2026</span>
          <span>{String(num).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </div>
      </div>
    </div>);

}

// =================== 00 · 표지 ===================
function S00Cover({ theme }) {
  return (
    <div className={`slide t-${theme}`} style={{ position: "relative" }}>
      <div className="grid-bg" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />
      <div style={{
        position: "absolute", inset: 0, padding: 72,
        display: "flex", flexDirection: "column", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div className="mono" style={{ fontSize: 13, letterSpacing: "0.1em", color: "var(--fg-3)" }}>
            BUSINESS PLAN · 2026
          </div>
          <div className="mono" style={{ fontSize: 13, letterSpacing: "0.1em", color: "var(--fg-3)" }}>
            기술분야 / 정보통신
          </div>
        </div>

        <div>
          <div className="eyebrow accent" style={{ marginBottom: 24 }}>FROM ZERO TO ONE</div>
          <h1 style={{ fontSize: 96, lineHeight: 0.95, marginBottom: 20, letterSpacing: "-0.04em" }}>
            소리블록<span className="accent" style={{ fontSize: 56, marginLeft: 16 }}>SoriBlock</span>
          </h1>
          <p style={{ fontSize: 17, color: "var(--fg-2)", maxWidth: 900, lineHeight: 1.4 }}>
            점자블록이 끝나는 곳에서 시작되는, 시각장애인을 위한
            <br />AI 기반 실내 3D 음향 내비게이션 플랫폼.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, fontSize: 13 }}>
          <CoverField label="회사명" value="Atmos" />
          <CoverField label="대표자" value="권혁준" />
          <CoverField label="연락처" value="+82)10-3383-3185" />
          <CoverField label="주소" value="서울대학교 캠퍼스타운 - 서울 관악구 신림로 134 (신림동) 3층" />
        </div>
      </div>
    </div>);

}
function CoverField({ label, value }) {
  return (
    <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
      <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--fg-3)", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 17, color: "var(--fg)" }}>{value}</div>
    </div>);

}

// =================== 00b · 목차 ===================
function S00bTOC({ theme }) {
  const items = [
  { n: "01", title: "문제 인식", en: "Problem", desc: "시장 현황 · 문제점 · 개발 필요성" },
  { n: "02", title: "실현가능성", en: "Solution", desc: "개발 계획 · 차별성 · 정부지원금 집행" },
  { n: "03", title: "성장전략", en: "Scale-up", desc: "경쟁사 분석 · BM · 투자유치 · 로드맵" },
  { n: "04", title: "팀 구성", en: "Team", desc: "대표자 역량 · 팀원 · 협력 파트너" }];

  return (
    <SlideShell theme={theme} num={0} total={14} section="TABLE OF CONTENTS">
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
        <div style={{ marginBottom: 24 }}>
          <div className="eyebrow accent" style={{ marginBottom: 12 }}>목차</div>
          <h2 style={{ fontSize: 44 }}>발표 흐름</h2>
        </div>
        {items.map((it, i) =>
        <div key={i} style={{
          display: "grid", gridTemplateColumns: "80px 220px 1fr auto", gap: 32,
          alignItems: "center", padding: "20px 0", borderTop: "1px solid var(--line)"
        }}>
            <div className="mono accent" style={{ fontSize: 18, fontWeight: 600 }}>{it.n}</div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{it.title}</div>
              <div className="mono" style={{ fontSize: 10.5, color: "var(--fg-3)", marginTop: 2 }}>{it.en}</div>
            </div>
            <div style={{ fontSize: 16, color: "var(--fg-2)" }}>{it.desc}</div>
            <div className="mono" style={{ fontSize: 16.5, color: "var(--fg-3)" }}>→</div>
          </div>
        )}
        <div style={{ borderTop: "1px solid var(--line)" }} />
      </div>
    </SlideShell>);

}

// =================== 01 · 문제: 진짜 장벽은 실내 ===================
function S01Problem({ theme }) {
  return (
    <SlideShell theme={theme} num={1} total={14} section="01 · PROBLEM">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>01 · 문제 인식</div>
      <h2 style={{ fontSize: 44, marginBottom: 12 }}>
        진짜 장벽은 보도가 아닌 <span className="accent">실내</span>
      </h2>
      <p style={{ fontSize: 15, color: "var(--fg-2)", maxWidth: 880, marginBottom: 24 }}>GPS·점자블록은 건물 앞까지의 문제만 해결해줌. 건물에 들어선 순간부터의 이동은 시각장애인에게 여전히 ‘타인의 손’이 필요한 영역.


      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 32, flex: 1 }}>
        {/* Left: 잠재고객 인터뷰 112명 */}
        <div className="surface" style={{ borderRadius: 4, padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)" }}>잠재고객 인터뷰 · 112명 (2030 시각장애인)</div>
          <div style={{ position: "relative", borderRadius: 3, overflow: "hidden", height: 180, background: "var(--bg-2)" }}>
            <img src="image/interview.png" alt="시각장애인 1:1 인터뷰 현장" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
            <div className="mono" style={{
              position: "absolute", top: 8, left: 8,
              fontSize: 9, letterSpacing: "0.1em", color: "var(--accent)",
              background: "var(--bg)", padding: "2px 6px", border: "1px solid var(--line-2)"
            }}>FIELDWORK · 1:1 INTERVIEW</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, justifyContent: "space-around" }}>
            {D.problemStats.map((s, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 18, alignItems: "center" }}>
                <div className="mono accent" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.45 }}>{s.label}</div>
              </div>)}
          </div>
        </div>

        {/* Right: 인구 통계 + 휠체어 비대칭 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="surface" style={{ padding: 26, borderRadius: 4, height: "180px" }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 14 }}>잠재 사용자 · WHO 2024<br />
   
</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div className="metric"><div className="v accent" style={{ fontSize: 30 }}>3.38억</div><div className="l" style={{ fontSize: 13 }}>전 세계 시각장애 (전맹+MSVI)</div></div>
              <div className="metric"><div className="v" style={{ fontSize: 30 }}>24.7만</div><div className="l" style={{ fontSize: 13 }}>국내 등록 시각장애인 (2024)</div></div>
            </div>
          </div>
          <div className="surface" style={{ padding: 26, borderRadius: 4, flex: 1, display: "flex", flexDirection: "column" }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 14 }}>물리적 해결책 → 사회 담론 → 법·제도 선순환<br />
   
</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, fontSize: 14.5, color: "var(--fg-2)", lineHeight: 1.5, flex: 1 }}>
              <div>
                <div style={{ color: "var(--fg)", fontWeight: 600, marginBottom: 8, fontSize: 16 }}>휠체어 이용자 → 경사로
                </div>
                물리적 해결책 → 사회 담론 → 법·제도 선순환
              </div>
              <div>
                <div className="accent" style={{ fontWeight: 600, marginBottom: 8, fontSize: 16 }}>시각장애 → ?</div>
                해결책 부재 → 담론 부재 → <strong style={{ color: "var(--fg)" }}>사회적 사각지대</strong>
              </div>
            </div>
            <div style={{ marginTop: 18, fontSize: 14, color: "var(--fg-2)", borderTop: "1px solid var(--line)", paddingTop: 14 }}>
              Atmos는 <span className="accent" style={{ fontWeight: 600 }}>"디지털 경사로"</span>로 이 빈자리를 채운다.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>);} // =================== 02 · 솔루션: 사용자 여정 ===================
function S02Journey({ theme }) {const steps = [
  { n: "01", glyph: "📍", title: "건물 앞 진입", desc: "기존 GPS 지도앱으로 입구 도착", phase: "OUTDOOR", ch: ["V"] },
  { n: "02", glyph: "🎙", title: "음성 목적지 입력", desc: "“스타벅스로 안내해줘”", phase: "INTENT", ch: ["V"] },
  { n: "03", glyph: "📳", title: "진동 방향 안내", desc: "에어태그·나침반 방식 좌/우/전진 햅틱", phase: "WAYFINDING", ch: ["H"] },
  { n: "04", glyph: "🔊", title: "긴급 음성 경고", desc: "“카트가 다가옵니다” — 동적 감지", phase: "OBSTACLE", ch: ["V"] },
  { n: "05", glyph: "🎧", title: "정밀 도착 안내", desc: "“의자 2m 앞, 등받이 오른쪽”", phase: "ARRIVAL", ch: ["S"] }];

  const channels = [
  { icon: "📳", name: "진동 (Haptic)", role: "방향 — 일상 안내", used: "STEP 03 · WAYFINDING", why: "청각 차단 없음 · 양손 자유 — 평소 보행 패턴을 깨지 않음", accent: "var(--accent)" },
  { icon: "🎧", name: "3D 음향 (Spatial)", role: "방향 — 정밀 / 속삭임", used: "STEP 05 · ARRIVAL", why: "머리 회전만으로 위치 파악 — 마지막 정밀 도달 단계 전용", accent: "var(--accent-2)" },
  { icon: "🗣", name: "TTS 음성 (Voice)", role: "정보 — 긴급 / 질의", used: "STEP 01·02·04", why: "정보 과부하 차단 (1회성) — 들어야 할 시점에만 발화", accent: "var(--warn)" }];

  return (
    <SlideShell theme={theme} num={2} total={14} section="02 · SOLUTION / USER JOURNEY" gap="1px">
      <div className="eyebrow accent" style={{ marginBottom: 8 }}>02 · 실현가능성</div>
      <h2 style={{ fontSize: 32, marginBottom: 6 }}>
        스마트폰을 <span className="accent">주머니에 넣은 채</span>, 100% 핸즈프리 보행
      </h2>
      <p style={{ fontSize: 12.5, color: "var(--fg-2)", maxWidth: 1080, marginBottom: 12 }}>카메라 기반 보조 앱은 양손을 강제. Atmos는 무선 이어폰 + 진동만으로 안내해 한 손은 흰지팡이, 한 손은 보호 자세 — 평소 신체 패턴을 그대로 유지.

      </p>

      {/* 5단계 카드 (이미지 placeholder + 텍스트) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 14 }}>
        {steps.map((s, i) =>
        <JourneyStepCard key={i} step={s} />
        )}
      </div>

      {/* 채널(좌) · HW(중) · SW(우) 3분할 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, flex: 1, minHeight: 0 }}>
        <ChannelStack channels={channels} />
        <PocPhoto tag="HARDWARE" label="HW 프로토타입" caption="ATMOS 엣지보드 — 케이스 + 자체 PCB" src="image/hw-prototype.png" objectFit="contain" />
        <PocPhoto tag="SOFTWARE" label="SW 프로토타입" caption="앱 플로우 — 입력 → 안내 → 도착" src="image/sw-prototype.png" objectFit="contain" />
      </div>
    </SlideShell>);

}

function JourneyStepCard({ step }) {
  return (
    <div className="surface" style={{ padding: 14, borderRadius: 4, display: "flex", flexDirection: "column", gap: 10 }}>
      {/* image placeholder with phase tag */}
      <div className="ph" style={{
        height: 110, borderRadius: 3, position: "relative",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "var(--fg-3)"
      }}>
        <span style={{ fontSize: 40, opacity: 0.55 }}>{step.glyph}</span>
        <div className="mono" style={{
          position: "absolute", top: 7, left: 8,
          fontSize: 9, letterSpacing: "0.1em", color: "var(--accent)",
          background: "var(--bg)", padding: "2px 6px", border: "1px solid var(--line-2)"
        }}>{step.phase}</div>
        <div className="mono accent" style={{
          position: "absolute", bottom: 7, right: 8,
          fontSize: 11, fontWeight: 700, letterSpacing: "0.05em"
        }}>{step.n}</div>
      </div>
      <div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--fg)", marginBottom: 5, letterSpacing: "-0.01em" }}>{step.title}</div>
        <div style={{ fontSize: 12, color: "var(--fg-2)", lineHeight: 1.45 }}>{step.desc}</div>
      </div>
    </div>);

}

function ChannelStack({ channels }) {
  return (
    <div className="surface" style={{
      padding: "14px 16px", borderRadius: 4,
      display: "flex", flexDirection: "column", minHeight: 0
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)" }}>채널 매핑 — 출력을 언제·왜</div>
        <div className="mono" style={{ fontSize: 9, color: "var(--fg-3)", letterSpacing: "0.08em" }}>112 INTERVIEWS</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1, minHeight: 0 }}>
        {channels.map((c, i) =>
        <div key={i} style={{
          display: "flex", flexDirection: "column", gap: 4,
          padding: "8px 10px",
          background: "var(--bg-2)",
          borderLeft: `3px solid ${c.accent}`,
          borderRadius: 2,
          flex: 1, minHeight: 0, justifyContent: "center"
        }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontSize: 15 }}>{c.icon}</span>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--fg)", letterSpacing: "-0.01em" }}>{c.name}</span>
              <span className="mono" style={{ fontSize: 9, color: c.accent, fontWeight: 600, letterSpacing: "0.08em", marginLeft: "auto", whiteSpace: "nowrap" }}>{c.used}</span>
            </div>
            <div style={{ fontSize: 11.5, lineHeight: 1.4 }}>
              <div style={{ color: "var(--fg-3)" }}>{c.role}</div>
              <div style={{ color: "var(--fg-2)" }}>{c.why}</div>
            </div>
          </div>
        )}
      </div>
    </div>);

}

function ChannelSummary({ icon, name, role, used, why, accent }) {
  return (
    <div className="surface" style={{
      padding: "14px 16px", borderRadius: 4,
      display: "flex", flexDirection: "column", gap: 10,
      borderLeft: `3px solid ${accent}`
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 6,
          background: "var(--bg-2)", border: `1.5px solid ${accent}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, flexShrink: 0
        }}>{icon}</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--fg)", letterSpacing: "-0.01em" }}>{name}</div>
          <div style={{ fontSize: 11.5, color: "var(--fg-3)", marginTop: 1 }}>{role}</div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: "var(--fg-2)", lineHeight: 1.5 }}>
        <div className="mono" style={{ fontSize: 10, letterSpacing: "0.08em", color: accent, fontWeight: 600, marginBottom: 4 }}>{used}</div>
        {why}
      </div>
    </div>);

}

function ChannelMatrix({ steps }) {
  // Y axis: 3 channels  ·  X axis: 5 steps  ·  cell = active dot if channel.code in step.ch
  const channels = [
  { code: "H", icon: "📳", name: "진동 (Haptic)", role: "방향 — 일상 안내", why: "청각 차단 없음 · 양손 자유" },
  { code: "S", icon: "🎧", name: "3D 음향 (Spatial)", role: "방향 — 정밀/속삭임", why: "머리 회전만으로 파악" },
  { code: "V", icon: "🗣", name: "TTS 음성 (Voice)", role: "정보 — 긴급·질의 응답", why: "정보 과부하 차단 (1회성)" }];

  const W = 1100,H = 240;
  const labelW = 240,descW = 220,padR = 8;
  const innerL = labelW;
  const innerR = W - descW - padR;
  const colCount = steps.length;
  const colW = (innerR - innerL) / colCount;
  const rowH = 56;
  const rowYStart = 50;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }}>
      {/* header row — step labels */}
      {steps.map((s, i) => {
        const cx = innerL + colW * (i + 0.5);
        return (
          <g key={i}>
            <text x={cx} y={22} fontSize="14" fill="var(--fg-2)" textAnchor="middle" fontWeight="600">{s.n}</text>
            <text x={cx} y={38} fontSize="11" fill="var(--fg-3)" textAnchor="middle" fontFamily="IBM Plex Mono">{s.phase}</text>
          </g>);

      })}
      {/* description column header */}
      <text x={W - padR} y={22} fontSize="11" fill="var(--fg-3)" textAnchor="end" fontFamily="IBM Plex Mono" letterSpacing="0.08em">WHY · 인터뷰 근거</text>

      {/* rows */}
      {channels.map((ch, ri) => {
        const y = rowYStart + ri * rowH + rowH / 2;
        const accentColor = ri === 0 ? "var(--accent)" : ri === 1 ? "var(--accent-2)" : "var(--warn)";
        return (
          <g key={ri}>
            {/* row baseline */}
            <line x1={innerL} y1={y} x2={innerR} y2={y} stroke="var(--line)" strokeDasharray="2,3" />
            {/* channel label */}
            <g transform={`translate(0, ${y})`}>
              <rect x="6" y="-18" width="36" height="36" rx="6" fill="var(--bg-2)" stroke={accentColor} strokeWidth="1.5" style={{ stroke: "rgb(0, 0, 0)" }} />
              <text x="24" y="9" fontSize="19" textAnchor="middle">{ch.icon}</text>
              <text x="54" y="-2" fontSize="15" fill="var(--fg)" fontWeight="600">{ch.name}</text>
              <text x="54" y="15" fontSize="12" fill="var(--fg-3)">{ch.role}</text>
            </g>
            {/* matrix cells */}
            {steps.map((s, i) => {
              const cx = innerL + colW * (i + 0.5);
              const active = s.ch.includes(ch.code);
              return (
                <g key={i}>
                  {active ?
                  <>
                      <circle cx={cx} cy={y} r="14" fill={accentColor} opacity="0.18" />
                      <circle cx={cx} cy={y} r="7" fill={accentColor} />
                    </> :

                  <circle cx={cx} cy={y} r="4" fill="none" stroke="var(--line-2)" strokeWidth="1" />
                  }
                </g>);

            })}
            {/* why column */}
            <text x={W - padR} y={y + 4} fontSize="11.5" fill="var(--fg-2)" textAnchor="end" fontFamily="IBM Plex Mono">{ch.why}</text>
          </g>);

      })}

      {/* divider between header and rows */}
      <line x1={innerL} y1={rowYStart - 4} x2={innerR} y2={rowYStart - 4} stroke="var(--line-2)" />
    </svg>);

}

// =================== 03 · 핵심 기술 ===================
function S03Tech({ theme }) {
  return (
    <SlideShell theme={theme} num={3} total={14} section="02 · SOLUTION / CORE TECH" gap="1px">
      <div className="eyebrow accent" style={{ marginBottom: 10 }}>02 · 실현가능성 — 핵심 기술</div>
      <h2 style={{ fontSize: 36, marginBottom: 8 }}>Wi-Fi/RF 신호 + On-Device AI

      </h2>
      <p style={{ fontSize: 15, color: "var(--fg-2)", maxWidth: 980, marginBottom: 18 }}>
        건물에 떠다니는 무선 신호의 <span className="mono" style={{ color: "var(--fg)" }}>Channel State Information</span>을
        스마트폰이 수집·분리하면 위치마다의 ‘RF 지문’이 드러남. 사전 LiDAR 매핑 없이 cm급 측위.
      </p>

      {/* 신호 흐름 다이어그램 */}
      <div className="surface" style={{ padding: 16, borderRadius: 4, marginBottom: 16 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>신호 흐름 — RF Capture → AI Disambiguation → Map → Output</div>
        <SignalFlow />
      </div>

      {/* SOTA + Spec */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 18, flex: 1 }}>
        <div className="surface" style={{ padding: 18, borderRadius: 4, height: "249px" }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 12, lineHeight: "1.4", height: "29px" }}>2025 학계 SOTA — 기술 근거</div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", fontSize: 13.5, color: "var(--fg-2)", lineHeight: 1.45, gap: "15px" }}>
            <li><span className="mono accent">WiFiGPT</span> · UCSC 2025.05 — 트랜스포머가 CSI에서 cm-level 측위</li>
            <li><span className="mono accent">WiRiS</span> · 2023 — RIS + 트랜스포머, 사람 카운팅 90%+</li>
            <li><span className="mono accent">Radio Foundation Models</span> · 2024 — 자가지도 학습으로 캘리브레이션 90% 절감</li>
            <li><span className="mono accent">IEEE 802.11bf</span> · 2024 승인 — Wi-Fi Sensing 산업 표준화</li>
          </ul>
        </div>

        <div className="surface" style={{ borderRadius: 4, height: "250px", padding: "18px", lineHeight: "1.3" }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 12 }}>Spec Sheet</div>
          <table style={{ width: "100%", fontSize: 13.5, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "var(--fg-3)" }}>
                <th align="left" style={{ padding: "8px 0", fontWeight: 500 }}>항목</th>
                <th align="left" style={{ padding: "8px 0", fontWeight: 500 }}>SW-only</th>
                <th align="left" style={{ padding: "8px 0", fontWeight: 500 }}>HW 부착</th>
              </tr>
            </thead>
            <tbody>
              {[
              ["측위 정밀도", "< 20cm", "< 3cm"],
              ["응답 지연", "< 0.1s", "< 0.1s"],
              ["동적 객체 감지", "✗", "✓ (802.11bf)"],
              ["BOM 단가", "—", "~5,000원"]].
              map((row, i) =>
              <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "10px 0", color: "var(--fg-2)" }}>{row[0]}</td>
                  <td style={{ padding: "10px 0", fontWeight: 500 }}>{row[1]}</td>
                  <td style={{ padding: "10px 0", fontWeight: 500 }} className="accent">{row[2]}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SlideShell>);

}

function SignalFlow() {
  // 4-stage horizontal flow: Phone+CSI → AI Decompose → 3D Map Match → Output channels
  const W = 1130,H = 220;
  // Stage centers
  const sx = [120, 380, 640, 920];
  const sy = H / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", display: "block", height: "200px" }}>
      <defs>
        <marker id="sfArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
        </marker>
        <radialGradient id="rfWave" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* connectors */}
      {[0, 1, 2].map((i) =>
      <line key={i} x1={sx[i] + 70} y1={sy} x2={sx[i + 1] - 70} y2={sy}
      stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#sfArr)" />
      )}

      {/* Stage 1: Phone + RF waves */}
      <g transform={`translate(${sx[0]}, ${sy})`}>
        {/* RF waves */}
        {[26, 40, 54].map((r, i) =>
        <circle key={i} cx="0" cy="0" r={r} fill="none" stroke="var(--accent)" strokeWidth="1" opacity={0.55 - i * 0.15} />
        )}
        {/* phone */}
        <rect x="-14" y="-26" width="28" height="52" rx="4" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.8" />
        <line x1="-9" y1="20" x2="9" y2="20" stroke="var(--accent)" strokeWidth="1.2" />
        <text x="0" y={H / 2 - 6 - sy + 75} fontSize="11" fill="var(--fg)" textAnchor="middle" fontWeight="600">신호 수집</text>
        <text x="0" y={H / 2 - 6 - sy + 89} fontSize="9.5" fill="var(--fg-2)" textAnchor="middle" fontFamily="IBM Plex Mono">Wi-Fi · BLE · RF / CSI</text>
      </g>

      {/* Stage 2: AI block */}
      <g transform={`translate(${sx[1]}, ${sy})`}>
        <rect x="-65" y="-32" width="130" height="64" rx="6" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.8" />
        {/* mini neural network */}
        <g opacity="0.85">
          {[-15, 0, 15].map((yy) =>
          <circle key={yy} cx="-40" cy={yy} r="3" fill="var(--accent)" />
          )}
          {[-22, -8, 8, 22].map((yy) =>
          <circle key={yy} cx="-15" cy={yy} r="3" fill="var(--accent)" />
          )}
          {[-15, 0, 15].map((yy) =>
          <circle key={yy} cx="10" cy={yy} r="3" fill="var(--accent)" />
          )}
          {[-15, 15].map((yy) =>
          <circle key={yy} cx="35" cy={yy} r="3" fill="var(--accent)" />
          )}
          {/* connections */}
          {[-15, 0, 15].map((y1) => [-22, -8, 8, 22].map((y2) =>
          <line key={`a${y1}-${y2}`} x1="-40" y1={y1} x2="-15" y2={y2} stroke="var(--accent)" strokeWidth="0.4" opacity="0.4" />
          ))}
          {[-22, -8, 8, 22].map((y1) => [-15, 0, 15].map((y2) =>
          <line key={`b${y1}-${y2}`} x1="-15" y1={y1} x2="10" y2={y2} stroke="var(--accent)" strokeWidth="0.4" opacity="0.4" />
          ))}
          {[-15, 0, 15].map((y1) => [-15, 15].map((y2) =>
          <line key={`c${y1}-${y2}`} x1="10" y1={y1} x2="35" y2={y2} stroke="var(--accent)" strokeWidth="0.4" opacity="0.4" />
          ))}
        </g>
        <text x="0" y="55" fontSize="11" fill="var(--fg)" textAnchor="middle" fontWeight="600">AI 신호 분리</text>
        <text x="0" y="69" fontSize="9.5" fill="var(--fg-2)" textAnchor="middle" fontFamily="IBM Plex Mono">RF Fingerprint Match</text>
      </g>

      {/* Stage 3: 3D map */}
      <g transform={`translate(${sx[2]}, ${sy})`}>
        <g stroke="var(--accent)" strokeWidth="1.4" fill="var(--bg-2)">
          {/* iso building */}
          <polygon points="-50,8 0,-22 50,8 0,38" />
          <polygon points="-50,8 -50,-12 0,-42 0,-22" opacity="0.6" />
          <polygon points="50,8 50,-12 0,-42 0,-22" opacity="0.4" />
        </g>
        {/* user dot */}
        <circle cx="0" cy="-7" r="4" fill="var(--accent)" />
        <circle cx="0" cy="-7" r="9" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.5" />
        <text x="0" y="55" fontSize="11" fill="var(--fg)" textAnchor="middle" fontWeight="600">도면 매핑</text>
        <text x="0" y="69" fontSize="9.5" fill="var(--fg-2)" textAnchor="middle" fontFamily="IBM Plex Mono">Point Cloud 3D Floorplan</text>
      </g>

      {/* Stage 4: outputs (3 channels) */}
      <g transform={`translate(${sx[3]}, ${sy})`}>
        {[
        { y: -36, icon: "📳", label: "진동" },
        { y: 0, icon: "🎧", label: "3D 음향" },
        { y: 36, icon: "🗣", label: "TTS 음성" }].
        map((c, i) =>
        <g key={i} transform={`translate(0, ${c.y})`}>
            <rect x="-58" y="-13" width="116" height="26" rx="13" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.4" style={{ strokeWidth: "1px" }} />
            <text x="-30" y="5" fontSize="13" textAnchor="middle">{c.icon}</text>
            <text x="-15" y="4" fontSize="11" fill="var(--fg)" fontWeight="600">{c.label}</text>
          </g>
        )}
        <text x="0" y="76" fontSize="9.5" fill="var(--fg-2)" textAnchor="middle" fontFamily="IBM Plex Mono">3-채널 분리 출력</text>
      </g>
    </svg>);

}

// =================== 04 · POC 검증 ===================
function S04POC({ theme }) {
  return (
    <SlideShell theme={theme} num={4} total={14} section="02 · SOLUTION / VALIDATION" gap="1px">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>02 · 실현가능성 — POC 검증</div>
      <h2 style={{ fontSize: 38, marginBottom: 10 }}>시각장애인 23명 · 300m 복합 구간 · 단독 도달 미션

      </h2>
      <p style={{ fontSize: 14.5, color: "var(--fg-2)", maxWidth: 880, marginBottom: 22 }}>한양대 학생회관 등 실제 환경에서 ‘타인 도움 없이 300m 이내 도달’ 기준으로 측정.

      </p>

      <div style={{ display: "grid", gridTemplateRows: "220px 1fr", gap: 40, flex: 1, minHeight: 0, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, minHeight: 0 }}>
          {/* 도착 성공률 */}
          <div className="surface" style={{ padding: 22, borderRadius: 4, display: "flex", flexDirection: "column" }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 16 }}>목적지 도착 성공률 (300M 이내)</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, justifyContent: "center" }}>
              <BarRow label="기존 (지팡이 단독)" value={26.6} max={100} muted />
              <BarRow label="Atmos 적용 후" value={93.3} max={100} />
            </div>
            <div style={{ marginTop: 14, fontSize: 13.5, color: "var(--fg-2)", borderTop: "1px solid var(--line)", paddingTop: 12 }}>
              <span className="accent mono" style={{ fontWeight: 600 }}>+66.7%p</span> · 도달 자체가 어렵던 영역이 일상 가능 영역으로 전환.
            </div>
          </div>

          {/* 평균 도착 시간 */}
          <div className="surface" style={{ padding: 22, borderRadius: 4, display: "flex", flexDirection: "column" }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 16 }}>평균 도착 시간</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", flex: 1, gap: 12 }}>
              <TimePill label="BEFORE" value="14:30" muted />
              <div className="mono accent" style={{ fontSize: 38 }}>→</div>
              <TimePill label="AFTER" value="5:45" />
            </div>
            <div style={{ marginTop: 14, fontSize: 13.5, color: "var(--fg-2)", borderTop: "1px solid var(--line)", paddingTop: 12 }}>
              <span className="accent mono" style={{ fontWeight: 600 }}>−60%</span> 단축 · 사용자 만족도 압도적 긍정.
            </div>
          </div>
        </div>

        {/* 현장 이미지 3컷 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, minHeight: 0 }}>
          <PocPhoto tag="USER" label="앱 사용 시나리오" caption="ATMOS 표지 + 흰지팡이 — 핸즈프리 보행 인터랙션" src="image/app-illustration.png" />
          <PocPhoto tag="MAP" label="실내 3D 맵 자동 생성" caption="한양대 학생회관 — Wi-Fi RTT 기반 매핑 결과" src="image/indoor-3d-map.png" />
          <PocPhoto tag="FIELD" label="POC 현장" caption="피험자 23명 · 300m 복합 구간 단독 도달 시연" src="image/poc-fieldwork.png" />
        </div>
      </div>
    </SlideShell>);

}
function BarRow({ label, value, max, muted }) {
  const pct = value / max * 100;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 12.5, color: "var(--fg-2)" }}>
        <span>{label}</span>
        <span className="mono" style={{ color: muted ? "var(--fg-2)" : "var(--accent)", fontWeight: 600, fontSize: 18 }}>{value}%</span>
      </div>
      <div style={{ height: 16, background: "var(--bg)", border: "1px solid var(--line)", overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: muted ? "var(--line-2)" : "var(--accent)"
        }} />
      </div>
    </div>);

}
function TimePill({ label, value, muted }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>{label}</div>
      <div className="mono" style={{
        fontSize: 56, fontWeight: 600, letterSpacing: "-0.02em",
        color: muted ? "var(--fg-2)" : "var(--accent)"
      }}>{value}</div>
    </div>);

}
function PocPhoto({ tag, label, caption, src, objectFit = "cover" }) {
  return (
    <div className="surface" style={{ padding: 10, borderRadius: 4, display: "flex", flexDirection: "column", gap: 8, minHeight: 0, overflow: "hidden" }}>
      <div className="ph" style={{
        flex: 1, minHeight: 0, borderRadius: 3, position: "relative", overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "var(--fg-3)",
        ...src && { background: "var(--bg-2)" }
      }}>
        {src ?
        <img src={src} alt={label} style={{ width: "100%", height: "100%", objectFit, display: "block" }} /> :

        <span style={{ fontSize: 11, opacity: 0.55, letterSpacing: "0.04em" }}>IMAGE PLACEHOLDER</span>
        }
        <div className="mono" style={{
          position: "absolute", top: 8, left: 8,
          fontSize: 9, letterSpacing: "0.1em", color: "var(--accent)",
          background: "var(--bg)", padding: "2px 6px", border: "1px solid var(--line-2)"
        }}>{tag}</div>
      </div>
      <div style={{ paddingLeft: 2 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)", marginBottom: 3 }}>{label}</div>
        <div style={{ fontSize: 11, color: "var(--fg-2)", lineHeight: 1.4 }}>{caption}</div>
      </div>
    </div>);

}

// =================== 05 · 정부지원금 집행 계획 ===================
function S05Budget({ theme }) {
  const total = D.budget.reduce((a, b) => a + b.amount, 0);
  return (
    <SlideShell theme={theme} num={5} total={14} section="02 · SOLUTION / BUDGET">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>02 · 실현가능성 — 정부지원사업비 집행 계획</div>
      <h2 style={{ fontSize: 40, marginBottom: 12 }}>1단계 2,000만원 — 시제품·검증·IP에 집중</h2>
      <p style={{ fontSize: 14.5, color: "var(--fg-2)", marginBottom: 20 }}>
        엣지보드 양산 시제품 + 외주 UI/UX + 특허 출원이 핵심 지출. 2단계는 PoC venue 확장과 정식 출시 비용에 배분.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 28, flex: 1 }}>
        <div className="surface" style={{ padding: 0, borderRadius: 4, overflow: "hidden", height: "460px" }}>
          <table style={{ width: "100%", fontSize: 14.5, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "var(--surface)" }}>
                <th align="left" style={{ padding: "14px 18px", fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>항목</th>
                <th align="left" style={{ padding: "14px 18px", fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>세부 내역</th>
                <th align="right" style={{ padding: "14px 18px", fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>금액</th>
                <th align="right" style={{ padding: "14px 18px", fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>비중</th>
              </tr>
            </thead>
            <tbody>
              {D.budget.map((b, i) =>
              <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "14px 18px", fontWeight: 500 }}>{b.category}</td>
                  <td style={{ padding: "14px 18px", color: "var(--fg-2)" }}>{b.item}</td>
                  <td className="mono" align="right" style={{ padding: "14px 18px", fontWeight: 500 }}>{b.amount.toLocaleString()}</td>
                  <td className="mono" align="right" style={{ padding: "14px 18px", color: "var(--fg-3)" }}>{(b.amount / total * 100).toFixed(0)}%</td>
                </tr>
              )}
              <tr style={{ borderTop: "2px solid var(--line-2)", background: "var(--surface)" }}>
                <td colSpan={2} style={{ padding: "16px 18px", fontWeight: 600 }}>합계 (1단계)</td>
                <td className="mono" align="right" style={{ padding: "16px 18px", fontWeight: 600 }}><span className="accent">{total.toLocaleString()}</span></td>
                <td className="mono" align="right" style={{ padding: "16px 18px", fontWeight: 600 }}>100%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="surface" style={{ padding: 22, borderRadius: 4 }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 10 }}>1단계 · 6개월</div>
            <div className="mono" style={{ fontSize: 30, fontWeight: 600 }}>2,000<span style={{ fontSize: 15, color: "var(--fg-2)", marginLeft: 6 }}>만원</span></div>
            <div style={{ fontSize: 14, color: "var(--fg-2)", marginTop: 6 }}>시제품 · POC 검증 · IP 출원</div>
          </div>
          <div className="surface" style={{ padding: 22, borderRadius: 4 }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 10 }}>2단계 · 중간평가 후</div>
            <div className="mono" style={{ fontSize: 30, fontWeight: 600 }}>2,000<span style={{ fontSize: 15, color: "var(--fg-2)", marginLeft: 6 }}>만원</span></div>
            <div style={{ fontSize: 14, color: "var(--fg-2)", marginTop: 6 }}>정식 런칭 · venue 확장 · 마케팅</div>
          </div>
          <div className="surface" style={{ borderRadius: 4, flex: 1, padding: 22, textAlign: "left", lineHeight: 1.4 }}>
            <div className="eyebrow accent" style={{ marginBottom: 10 }}>매칭 자금 전략</div>
            <div style={{ fontSize: 14.5, color: "var(--fg-2)", lineHeight: 1.55 }}>
              Seed 라운드 · TIPS 동시 추진으로 정부지원금 위 추가 R&D 자금 확보, 지분 희석 최소화.
            </div>
          </div>
        </div>
      </div>
    </SlideShell>);

}

// =================== 06 · 경쟁 ===================
function S06Competitive({ theme }) {
  return (
    <SlideShell theme={theme} num={6} total={14} section="03 · SCALE-UP / COMPETITIVE">
      <div className="eyebrow accent" style={{ marginBottom: 10 }}>03 · 성장전략 — 경쟁 분석</div>
      <h2 style={{ fontSize: 32, marginBottom: 6 }}>글로벌 최고 수준의 <span className="accent">경쟁력</span></h2>
      <p style={{ fontSize: 13, color: "var(--fg-2)", maxWidth: 1100, marginBottom: 12 }}>
        5개 상용 사업자 진입 시장 — Atmos는 동적 객체 감지 측면에서 유일, 나머지 4가지 측면에서 상위 30%. 경쟁 리스크는 GoodMaps·Waymap 한국 진출이며 유일한 동적 감지 기술로 차별화.
      </p>

      <div className="surface" style={{ padding: 0, borderRadius: 4, overflow: "hidden", marginBottom: 12 }}>
        <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--surface)" }}>
              {["사업자", "본사", "기술", "약점", "배포 사례"].map((h) =>
              <th key={h} align="left" style={{ padding: "8px 12px", color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500, fontSize: "15px" }}>{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {D.competitors.map((c, i) =>
            <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                <td style={{ padding: "8px 12px", fontWeight: 600, fontSize: "16px" }}>{c.name}</td>
                <td style={{ padding: "8px 12px", fontSize: "16px" }}>{c.country}</td>
                <td style={{ padding: "8px 12px", color: "var(--fg-2)", fontSize: "16px" }}>{c.tech}</td>
                <td style={{ padding: "8px 12px", color: "var(--fg-2)" }}>{c.weakness}</td>
                <td style={{ padding: "8px 12px", color: "var(--fg-3)" }} className="mono">{c.deploy}</td>
              </tr>
            )}
            <tr style={{ borderTop: "2px solid var(--accent)", background: "var(--bg-2)" }}>
              <td style={{ padding: "10px 12px", fontWeight: 700, fontSize: "16px" }} className="accent">Atmos</td>
              <td style={{ padding: "10px 12px", fontSize: "16px" }}>🇰🇷</td>
              <td style={{ padding: "10px 12px", fontWeight: 600, fontSize: "16px" }}>Wi-Fi CSI + On-Device AI + 옵션 HW</td>
              <td colSpan={2} style={{ padding: "10px 12px", color: "var(--fg)", fontSize: "16px" }}>
                <strong style={{ fontSize: "16px" }}>동적 객체 감지(802.11bf) · LiDAR 불필요 · RF 앵커링 · 3D 음향</strong> 
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, flex: 1 }}>
        {D.wedges.map((w, i) =>
        <div key={i} className="surface" style={{ padding: "12px 14px", borderRadius: 4 }}>
            <div className="mono accent" style={{ fontSize: 10, marginBottom: 6 }}>WEDGE {i + 1}</div>
            <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>{w.title}</div>
            <div style={{ fontSize: 11, color: "var(--fg-2)", lineHeight: 1.45 }}>{w.desc}</div>
          </div>
        )}
      </div>
    </SlideShell>);

}

// =================== 07 · BM ===================
function S07BM({ theme }) {
  return (
    <SlideShell theme={theme} num={7} total={14} section="03 · SCALE-UP / BUSINESS MODEL">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>03 · 성장전략 — 비즈니스 모델</div>
      <h2 style={{ fontSize: 32, marginBottom: 12 }}>"복지 비용"이 아닌 "신규 매출 투자"</h2>
      <p style={{ fontSize: 14.5, color: "var(--fg-2)", maxWidth: 940, marginBottom: 20 }}>
        잠재고객 84%가 “솔루션이 있다면 매장을 추가 방문하겠다.” B2B 시설 입장에서 도입은 ESG 비용이 아니라 <span className="accent">억눌린 트래픽 해방 → 즉각 매출</span>임.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {D.businessTracks.map((t, i) =>
        <div key={i} className="surface" style={{ padding: 26, borderRadius: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span className="tag solid">TRACK {i + 1}</span>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{t.name}</div>
            </div>
            <Row label="대상" value={t.target} />
            <Row label="수익원" value={t.revenue} />
            <Row label="전략적 의미" value={t.strategy} last />
          </div>
        )}
      </div>

      {/* 단일 거점 손익 */}
      <div className="surface" style={{ padding: 26, borderRadius: 4, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)" }}>단일 거점 (Wi-Fi AP 100대) 월간 손익 모델</div>
          <div style={{ fontSize: 13, color: "var(--fg-3)", letterSpacing: "0.08em" }} className="mono">UNIT ECONOMICS</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
          <UEMetric label="월 매출" value="₩4.0M" sub="유지보수 + 데이터 리포트" />
          <UEMetric label="월 비용" value="₩1.0M" sub="클라우드 + 맵 업데이트 + CS" muted />
          <UEMetric label="월 영업이익" value="₩3.0M" accent />
          <UEMetric label="영업이익률(OM)" value="74.5%" accent />
        </div>
      </div>
    </SlideShell>);

}
function Row({ label, value, last }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 12, padding: "10px 0", borderTop: "1px solid var(--line)", borderBottom: last ? "1px solid var(--line)" : "none" }}>
      <div className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", paddingTop: 2 }}>{label}</div>
      <div style={{ fontSize: 16.5, color: "var(--fg)" }}>{value}</div>
    </div>);

}
function UEMetric({ label, value, sub, accent, muted }) {
  return (
    <div>
      <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 10 }}>{label}</div>
      <div className="mono" style={{
        fontSize: 38, fontWeight: 600, lineHeight: 1,
        color: accent ? "var(--accent)" : muted ? "var(--fg-2)" : "var(--fg)"
      }}>{value}</div>
      {sub && <div style={{ fontSize: 13, color: "var(--fg-3)", marginTop: 8 }}>{sub}</div>}
    </div>);

}

// =================== 08 · GTM 시장 + 규제 ===================
function S08Market({ theme }) {
  return (
    <SlideShell theme={theme} num={10} total={14} section="03 · SCALE-UP / MARKET">
      <div className="eyebrow accent" style={{ marginBottom: 10 }}>03 · 성장전략 — 시장 + 규제 드라이버</div>
      <h2 style={{ fontSize: 34, marginBottom: 8 }}>EAA 발효 — 시장은 이미 <span className="accent">강제 수요</span> 구간</h2>
      <p style={{ fontSize: 14.5, color: "var(--fg-2)", maxWidth: 1100, marginBottom: 18 }}>
        TAM은 합의 구간 단일 수치로 명확화. 규제 4축이 동시에 의무화 단계로 진입 — 도입은 “여부”가 아닌 “언제·누구로부터”의 문제.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 20, flex: 1 }}>
        {/* TAM/SAM/SOM 동심원 도식 */}
        <div className="surface" style={{ padding: 18, borderRadius: 4 }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 10 }}>TAM · SAM · SOM — 글로벌 IPN 시장<br /><br /></div>
          <TamSamSom />
        </div>

        {/* 규제 */}
        <div className="surface" style={{ padding: 18, borderRadius: 4 }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 16 }}>현 시점 규제<br /><br /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <RegItem region="🇪🇺 EAA" status="2025.06.28 발효" detail="회원국별 €5K~€10M 벌금. NaviLens는 ‘QR 의존 금지’ 조항에 취약." hot />
            
            <RegItem region="🇺🇸 ADA + WCAG 2.1 AA" status="시행 중" detail="Domino's 2018 대법원 판례 이후 디지털 접근성 소송 급증." />
            <RegItem region="🇰🇷 편의증진법·교통약자법" status="물리 인프라 의무" detail="디지털 길찾기는 정책 검토 단계 — 선점 기회." />
            <RegItem region="🇩🇪 BFSG" status="2025.06 시행" detail="EAA 독일 이행법, EU 시장 진입 조건." />
          </div>
        </div>
      </div>
    </SlideShell>);}

function TamSamSom() {
  // Concentric circles: TAM (largest), SAM (mid), SOM (smallest, accent)
  const W = 700,H = 360;
  const cx = 220,cy = H / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 360, display: "block" }}>
      <defs>
        <radialGradient id="tamGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.18" />
        </radialGradient>
      </defs>

      {/* TAM */}
      <circle cx={cx} cy={cy} r="155" fill="url(#tamGrad)" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3,3" opacity="0.9" />
      {/* SAM */}
      <circle cx={cx} cy={cy} r="100" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.5" />
      {/* SOM */}
      <circle cx={cx} cy={cy} r="50" fill="var(--accent)" opacity="0.92" />

      {/* labels in circles */}
      <text x={cx} y={cy - 130} fontSize="10" fill="var(--accent)" textAnchor="middle" fontFamily="IBM Plex Mono" letterSpacing="1.5">TAM</text>
      <text x={cx} y={cy - 80} fontSize="10" fill="var(--accent)" textAnchor="middle" fontFamily="IBM Plex Mono" letterSpacing="1.5">SAM</text>
      <text x={cx} y={cy + 4} fontSize="11" fill="#0A0E12" textAnchor="middle" fontFamily="IBM Plex Mono" fontWeight="700" letterSpacing="1.5">SOM</text>

      {/* Right-side annotations */}
      {/* TAM */}
      <line x1={cx + 155} y1={cy - 110} x2={460} y2={cy - 130} stroke="var(--line-2)" />
      <g transform={`translate(470, ${cy - 142})`}>
        <text fontSize="10" fill="var(--fg-3)" fontFamily="IBM Plex Mono" letterSpacing="1.5">TAM · 2032</text>
        <text y="20" fontSize="22" fontWeight="700" fill="var(--accent)" fontFamily="IBM Plex Mono">$24.5B</text>
        <text y="36" fontSize="10" fill="var(--fg-2)">글로벌 실내 측위 시장</text>
        <text y="50" fontSize="10" fill="var(--fg-3)" fontFamily="IBM Plex Mono">CAGR 32% · '26 → '32</text>
        <text y="66" fontSize="9.5" fill="var(--fg-3)">(Precedence·R&M·M&M 합의)</text>
      </g>

      {/* SAM */}
      <line x1={cx + 100} y1={cy - 50} x2={460} y2={cy - 30} stroke="var(--line-2)" />
      <g transform={`translate(470, ${cy - 42})`}>
        <text fontSize="10" fill="var(--fg-3)" fontFamily="IBM Plex Mono" letterSpacing="1.5">SAM · 2026</text>
        <text y="20" fontSize="20" fontWeight="600" fill="var(--fg)" fontFamily="IBM Plex Mono">$1.5–2B</text>
        <text y="36" fontSize="10" fill="var(--fg-2)">접근성 + 시각장애인 길찾기</text>
        <text y="50" fontSize="10" fill="var(--fg-3)">Atmos가 직접 타겟하는 segment</text>
      </g>

      {/* SOM */}
      <line x1={cx + 50} y1={cy + 30} x2={460} y2={cy + 70} stroke="var(--line-2)" />
      <g transform={`translate(470, ${cy + 58})`}>
        <text fontSize="10" fill="var(--fg-3)" fontFamily="IBM Plex Mono" letterSpacing="1.5">SOM · 2028</text>
        <text y="20" fontSize="20" fontWeight="600" fill="var(--fg)" fontFamily="IBM Plex Mono">$20–50M</text>
        <text y="36" fontSize="10" fill="var(--fg-2)">한국 + EU 거점 + US 5–10 venue</text>
        <text y="50" fontSize="10" fill="var(--fg-3)">3년 내 점유 가능 매출</text>
      </g>

      {/* Bottom note */}
      <text x={cx} y={H - 14} fontSize="9.5" fill="var(--fg-3)" textAnchor="middle" fontFamily="IBM Plex Mono">
        TAM — 3개 시장조사기관 합의 구간 평균
      </text>
    </svg>);

}
function Bracket({ label, value, sub, accent }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 16, alignItems: "center" }}>
      <div className="mono" style={{ fontSize: 11, color: "var(--fg-3)", letterSpacing: "0.08em" }}>{label}</div>
      <div>
        <div className="mono" style={{ fontSize: 22, fontWeight: 600, color: accent ? "var(--accent)" : "var(--fg)", lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 16.5, color: "var(--fg-3)", marginTop: 4 }}>{sub}</div>
      </div>
    </div>);

}
function RegItem({ region, status, detail, hot }) {
  return (
    <div style={{ borderTop: "1px solid var(--line)", paddingTop: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
        <div style={{ fontWeight: 600, fontSize: 15.5 }}>{region}</div>
        <div className="mono" style={{ fontSize: 12, padding: "3px 10px", border: hot ? "1px solid var(--accent)" : "1px solid var(--line-2)", borderRadius: 99, color: hot ? "var(--accent)" : "var(--fg-3)" }}>{status}</div>
      </div>
      <div style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.5 }}>{detail}</div>
    </div>);

}

// =================== 09 · 로드맵 + 투자 ===================
function S09Roadmap({ theme }) {
  return (
    <SlideShell theme={theme} num={11} total={14} section="03 · SCALE-UP / ROADMAP">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>03 · 성장전략 — 로드맵 + 투자 사다리</div>
      <h2 style={{ fontSize: 36, marginBottom: 14 }}>4단계 시장 진입 + 4단계 투자 라운드</h2>

      <div style={{ marginBottom: 18 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 12 }}><br />사업 로드맵<br /><br /></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {D.roadmap.map((r, i) => <div key={i} className="surface" style={{ padding: 20, borderRadius: 4, position: "relative" }}>
              <div className="mono accent" style={{ fontSize: 12, marginBottom: 10 }}>{r.period}</div>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{r.title}</div>
              <div style={{ fontSize: 14.5, color: "var(--fg-2)", lineHeight: 1.5 }}>{r.detail}</div>
            </div>)}
        </div>
      </div>

      <div className="divider" style={{ margin: "14px 0" }} />

      {/* 투자 사다리 */}
      <div>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 12 }}>투자 유치 사다리<br /><br /></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[{ round: "Seed", time: "2026 Q2–3", by: "임팩트·딥테크 AC", focus: "PoC 데이터 + 네트워크" }, { round: "TIPS", time: "2026 H2", by: "딥테크 R&D", focus: "알고리즘 고도화" },
          { round: "Pre-A", time: "2027 H1", by: "데이터·SaaS VC", focus: "MRR + 데이터 자산" },
          { round: "Series A", time: "2027 H2", by: "글로벌 VC", focus: "ADA/일본/EU 진출" }].
          map((r, i) =>
          <div key={i} className="surface" style={{ padding: 20, borderRadius: 4 }}>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{r.round}</div>
              <div className="mono" style={{ fontSize: 12, color: "var(--fg-3)", marginBottom: 12 }}>{r.time}</div>
              <div style={{ fontSize: 14.5, color: "var(--fg-2)", lineHeight: 1.5 }}>
                <strong style={{ color: "var(--fg)" }}>{r.by}</strong><br />{r.focus}
              </div>
            </div>
          )}
        </div>
      </div>
    </SlideShell>);

}

// =================== 10 · ESG ===================
function S10ESG({ theme }) {
  return (
    <SlideShell theme={theme} num={10} total={14} section="03 · SCALE-UP / ESG">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>03 · 성장전략 — 중장기 사회적 가치</div>
      <h2 style={{ fontSize: 32, marginBottom: 10 }}>ESG가 비즈니스 모델 자체.</h2>
      <p style={{ fontSize: 22, color: "var(--fg-2)", maxWidth: 920, marginBottom: 32 }}>
        시각장애인 접근성 = 매출원, 환경 부담 절감 = 원가 경쟁력, On-Device 처리 = 기술 차별점. ESG가 부가 활동이 아닌 사업 자체에 정렬된 드문 사례.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, flex: 1 }}>
        <ESGCard
          letter="E"
          title="Environment"
          points={[
          "물리 점자블록(전량 산업폐기물) 디지털 대체",
          "시공 없음 → 인테리어 훼손·매몰 자재 0",
          "기존 Wi-Fi 인프라 재활용"]
          } />
        
        <ESGCard
          letter="S"
          title="Social"
          points={[
          "수동적 존재 → 독립적 경제 주체 전환",
          "사회 담론 부재 영역의 최초 디지털 인프라",
          "SDG 10 (Reduced Inequalities) 직접 기여",
          "고령자 · 외국인 관광객으로 자연 확장"]
          } />
        
        <ESGCard
          letter="G"
          title="Governance"
          points={[
          "On-Device 엣지 컴퓨팅 — 위치 데이터 외부 전송 X",
          "비식별화·집계 처리 후 데이터 자산화",
          "Privacy-by-Design / EU AI Act · GDPR 정합"]
          } />
        
      </div>
    </SlideShell>);

}
function ESGCard({ letter, title, points }) {
  return (
    <div className="surface" style={{ padding: 24, borderRadius: 4, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
        <div className="mono accent" style={{ fontSize: 40, fontWeight: 600, lineHeight: 1 }}>{letter}</div>
        <div style={{ fontSize: 16, fontWeight: 600 }}>{title}</div>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
        {points.map((p, i) =>
        <li key={i} style={{ fontSize: 13.5, color: "var(--fg-2)", lineHeight: 1.55, paddingLeft: 14, position: "relative" }}>
            <span style={{ position: "absolute", left: 0, top: 8, width: 6, height: 1, background: "var(--accent)" }} />
            {p}
          </li>
        )}
      </ul>
    </div>);

}

// =================== 11 · 팀 ===================
function S11Team({ theme }) {
  return (
    <SlideShell theme={theme} num={13} total={14} section="04 · TEAM" gap="1px">
      <div className="eyebrow accent" style={{ marginBottom: 12 }}>04 · 팀 구성</div>
      <h2 style={{ fontSize: 40, marginBottom: 12 }}>딥테크 + 양산 + 도메인 한 팀</h2>
      <p style={{ fontSize: 14.5, color: "var(--fg-2)", maxWidth: 940, marginBottom: 18 }}>
        AI 소프트웨어와 하드웨어 엣지보드가 모두 인하우스 — 외주 없이 정예 체제로 기술 유출 리스크 원천 차단.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 14, flex: 1 }}>
        <TeamCard person={D.team.ceo} />
        <TeamCard person={D.team.cto} />
      </div>

      <div className="surface" style={{ padding: 18, borderRadius: 4, marginBottom: 14 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 12 }}>팀 이력</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {D.team.awards.map((a, i) =>
          <div key={i} style={{
            padding: "8px 14px",
            background: "var(--bg-2)",
            border: "1px solid var(--line)",
            borderRadius: 4,
            fontSize: 13,
            color: "var(--fg)",
            lineHeight: 1.4
          }}>
              {a}
            </div>
          )}
        </div>
      </div>

      <div className="surface" style={{ padding: 18, borderRadius: 4 }}>
        <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 12 }}>협력 파트너 · 채용 계획</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, fontSize: 13.5 }}>
          <Partner title="한양대학교" desc="복합 건물 + 대규모 Wi-Fi · PoC 환경" />
          <Partner title="EU 소셜 벤처 엑셀러레이터" desc="EU 지역 글로벌 네트워크" />
          <Partner title="시각장애인 복지관" desc="CBT 사용자 커뮤니티" />
          <Partner title="채용 계획" desc="국내 영업 팀장 · EU 영업 팀장 (2026.09)" />
        </div>
      </div>
    </SlideShell>);

}
function TeamCard({ person }) {
  return (
    <div className="surface" style={{ padding: 22, borderRadius: 4 }}>
      <div style={{ marginBottom: 12 }}>
        <div className="mono" style={{ fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.08em", marginBottom: 6 }}>{person.role}</div>
        <div style={{ fontSize: 19, fontWeight: 600 }}>{person.mask}</div>
      </div>
      <div style={{ paddingTop: 12, borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 10, fontSize: 13.5 }}>
        <Field k="학력" v={person.edu} />
        <Field k="연구" v={person.research} />
        <Field k="경력" v={
        <ul style={{ margin: 0, paddingLeft: 16, color: "var(--fg-2)", lineHeight: 1.55 }}>
            {person.career.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        } />
      </div>
    </div>);

}
function Field({ k, v }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "68px 1fr", gap: 14 }}>
      <div className="mono" style={{ fontSize: 12, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", paddingTop: 2 }}>{k}</div>
      <div style={{ fontSize: 14, color: "var(--fg)", lineHeight: 1.5 }}>{v}</div>
    </div>);

}
function Partner({ title, desc }) {
  return (
    <div>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
      <div style={{ color: "var(--fg-2)", lineHeight: 1.5 }}>{desc}</div>
    </div>);

}

// =================== 12 · 마무리 ===================
function S12Closing({ theme }) {
  return (
    <SlideShell theme={theme} num={14} total={14} section="CLOSING" gap="1px">
      <div className="eyebrow accent" style={{ marginBottom: 8 }}>WHY NOW · WHY US</div>
      <h2 style={{ fontSize: 40, marginBottom: 4 }}>세 곡선의 교차점, 그리고 우리</h2>
      <p style={{ fontSize: 13.5, color: "var(--fg-2)", maxWidth: 920, marginBottom: 12 }}>
        기술·규제·플랫폼 세 곡선이 동시에 임계점을 통과하는 순간 — 그 교차점에 정확히 서있는 팀.
      </p>

      {/* 3 curves SVG */}
      <div className="surface" style={{ padding: 16, borderRadius: 4, marginBottom: 12 }}>
        <ThreeCurves />
      </div>

      {/* Why Us */}
      <div className="surface" style={{ padding: 18, borderRadius: 4, flex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center", height: "100%" }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>왜 우리인가</div>
            <div style={{ fontSize: 16, color: "var(--fg)", lineHeight: 1.5 }}>
              전자공학 연구 + 시각장애인 도메인 깊이 + <span className="accent" style={{ fontWeight: 600 }}>동일 분야 M&A Exit 경력 </span>
              → 더 큰 스케일로 나아갈 준비된 팀.
            </div>
          </div>
          <div className="mono accent" style={{ fontSize: 28, fontWeight: 700, textAlign: "right", letterSpacing: -0.01, lineHeight: 1.1 }}>
            From Zero to One<br />
            <span style={{ color: "var(--fg-3)", fontSize: 12, fontWeight: 500 }}>Atmos · 소리블록</span>
          </div>
        </div>
      </div>
    </SlideShell>);

}

function ThreeCurves() {
  // 3 logistic-ish curves crossing at NOW (2026)
  const W = 1130,H = 320,padL = 60,padR = 30,padT = 24,padB = 36;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const years = [2018, 2020, 2022, 2024, 2026, 2028, 2030];
  const xFor = (y) => padL + (y - 2018) / 12 * innerW;
  const yFor = (v) => padT + innerH - v * innerH; // v in 0..1

  // logistic helper
  const logi = (x, mid, k) => 1 / (1 + Math.exp(-k * (x - mid)));

  const samples = 60;
  const path = (mid, k, scale = 1) => {
    let d = "";
    for (let i = 0; i <= samples; i++) {
      const x = 2018 + i / samples * 12;
      const v = logi(x, mid, k) * scale;
      d += (i === 0 ? "M" : "L") + xFor(x).toFixed(1) + "," + yFor(v).toFixed(1) + " ";
    }
    return d;
  };

  const curves = [
  { name: "기술 — Wi-Fi CSI · 802.11bf · WiFiGPT cm-level", short: "TECH", mid: 2024.5, k: 0.85, color: "oklch(0.45 0.12 245)", sub: "2024–25 학계 SOTA가 제품 통합 가능 단계 진입" },
  { name: "규제 — EAA 2025.06.28 발효 · ADA 디지털 강화", short: "REGULATION", mid: 2025.5, k: 1.4, color: "oklch(0.50 0.14 155)", sub: "EAA 적합 솔루션이 시설 운영자에게 법적 필수" },
  { name: "플랫폼 — Meta Ray-Ban · Apple Vision · AR 변곡점", short: "PLATFORM", mid: 2027.0, k: 1.0, color: "var(--warn)", sub: "실내 venue 데이터가 다음 병목 — Atmos가 선점" }];


  return (
    <div>
      <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 4 }}>세 곡선 · 임계점 통과</div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", display: "block", strokeWidth: "1px", height: "auto" }}>
        {/* y axis hint */}
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--line-2)" />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--line-2)" />
        <text x={padL - 6} y={padT + 8} fontSize="9" fill="var(--fg-3)" textAnchor="end" fontFamily="IBM Plex Mono">성숙도</text>

        {/* x ticks */}
        {years.map((y) =>
        <g key={y}>
            <line x1={xFor(y)} y1={H - padB} x2={xFor(y)} y2={H - padB + 4} stroke="var(--line-2)" />
            <text x={xFor(y)} y={H - padB + 16} fontSize="10" fill="var(--fg-3)" textAnchor="middle" fontFamily="IBM Plex Mono">{y}</text>
          </g>
        )}

        {/* NOW marker */}
        <line x1={xFor(2026)} y1={padT} x2={xFor(2026)} y2={H - padB}
        stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.85" />
        <rect x={xFor(2026) - 42} y={padT - 14} width="84" height="16" fill="oklch(0.88 0.07 35)" stroke="var(--accent)" strokeWidth="1" rx="2" />
        <text x={xFor(2026)} y={padT - 3} fontSize="10.5" fill="#1A1A1A" textAnchor="middle" fontFamily="IBM Plex Mono" fontWeight="700">NOW · 2026</text>

        {/* curves */}
        {curves.map((c, i) =>
        <g key={i}>
            <path d={path(c.mid, c.k)} stroke={c.color} strokeWidth="2.5" fill="none" />
            {/* dot at NOW */}
            <circle cx={xFor(2026)} cy={yFor(logi(2026, c.mid, c.k))} r="5" fill={c.color} stroke="var(--bg-2)" strokeWidth="2" />
          </g>
        )}

        {/* stacked labels at top-right */}
        {curves.map((c, i) =>
        <text key={`lbl-${i}`} x={W - padR - 6} y={padT + 14 + i * 16} fontSize="11"
          fill={c.color} textAnchor="end" fontFamily="IBM Plex Mono" fontWeight="700">{c.short}</text>
        )}

        {/* legend below */}
        <g transform={`translate(${padL}, ${H - 8})`}>
          {curves.map((c, i) =>
          <g key={i} transform={`translate(${i * 340}, 0)`}>
              <line x1="0" y1="0" x2="14" y2="0" stroke={c.color} strokeWidth="2.5" />
              <text x="20" y="3" fontSize="10" fill="var(--fg-2)" fontFamily="IBM Plex Mono">{c.name}</text>
            </g>
          )}
        </g>
      </svg>
    </div>);

}

// =================== 07b · 가격 평가 + 정책 + 마진 ===================
function S07bSaaS({ theme }) {
  // Competitor benchmark: 주어진 데이터 기반 venue당 초기 비용
  const benchmark = [
  { name: "BLE 비콘 (기존 표준)", unit: "$15–30 + 설치비", qty: "50대+", cost: "300–750만원", ratio: "Atmos가 1/2–1/5", muted: true },
  { name: "Cisco / Aruba 엔터프라이즈 AP", unit: "$500–2,000", qty: "5–30대", cost: "300–7,500만원", ratio: "—", muted: true },
  { name: "GoodMaps 패키지", unit: "LiDAR 매핑 1회", qty: "venue당", cost: "650–6,500만원", ratio: "Atmos가 1/4–1/7", muted: true },
  { name: "Pointr SaaS", unit: "—", qty: "venue당 연간", cost: "$5K–30K/년", ratio: "AP 단위 환산 시 Atmos 동등", muted: true },
  { name: "Atmos", unit: "₩300,000/AP (BOM ₩5K)", qty: "5–30대", cost: "150–900만원", ratio: "가장 저렴한 진입가", muted: false }];


  return (
    <SlideShell theme={theme} num={8} total={14} section="03 · SCALE-UP / PRICING & MARGIN">
      <div className="eyebrow accent" style={{ marginBottom: 8 }}>03 · 성장전략 — 가격 평가 · 정책 · 마진</div>
      <h2 style={{ fontSize: 30, marginBottom: 6 }}>
        AP당 ₩300,000 — 경쟁사 대비 <span className="accent">1/2 ~ 1/7</span>의 진입가
      </h2>
      <p style={{ fontSize: 12.5, color: "var(--fg-2)", maxWidth: 1100, marginBottom: 12 }}>
        BOM 5,000원 대비 60× 마크업. 중소·중견 시설은 GoodMaps 대비 <span className="accent">1/3 ~ 1/4</span>, 대형 시설은 비슷한 수준 — AP 단위 과금이 시장 가격대와 정합.
      </p>

      {/* 1. 경쟁사 가격 비교표 */}
      <div className="surface" style={{ padding: 0, borderRadius: 4, overflow: "hidden", marginBottom: 10, lineHeight: "1.4" }}>
        <table style={{ width: "100%", fontSize: 11.5, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--surface)" }}>
              {["솔루션", "단가", "필요 수량", "venue당 초기 비용", "Atmos 대비"].map((h) =>
              <th key={h} align="left" style={{ padding: "8px 12px", fontSize: 9.5, color: "var(--fg-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {benchmark.map((b, i) =>
            <tr key={i} style={{
              borderTop: "1px solid var(--line)",
              background: !b.muted ? "var(--bg-2)" : "transparent",
              borderLeft: !b.muted ? "3px solid var(--accent)" : "3px solid transparent"
            }}>
                <td style={{ padding: "7px 12px", fontWeight: !b.muted ? 700 : 500, color: !b.muted ? "var(--accent)" : "var(--fg)" }}>{b.name}</td>
                <td style={{ padding: "7px 12px", color: "var(--fg-2)" }} className="mono">{b.unit}</td>
                <td style={{ padding: "7px 12px", color: "var(--fg-2)" }}>{b.qty}</td>
                <td style={{ padding: "7px 12px", fontWeight: 600 }} className="mono">{b.cost}</td>
                <td style={{ padding: "7px 12px", color: !b.muted ? "var(--fg)" : "var(--fg-3)", fontWeight: !b.muted ? 600 : 400 }}>{b.ratio}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 10, flex: 1 }}>
        {/* 2. 시설 한 층당 비용 시뮬레이션 */}
        <div className="surface" style={{ padding: 12, borderRadius: 4, height: "260px" }}>
          <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>시설 한 층당 비용 시뮬레이션 — AP 1대당 200~2,000m² 가정</div>
          <table style={{ width: "100%", fontSize: 10.5, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ color: "var(--fg-3)" }}>
                {["시설 유형", "면적", "AP 수", "HW 초기", "연 유지보수", "3년 TCO"].map((h) =>
                <th key={h} align="left" style={{ padding: "5px 6px", fontWeight: 500 }}>{h}</th>
                )}
              </tr>
            </thead>
            <tbody>
              {[
              ["카페·소상공인", "100–300m²", "1–2대", "30–60만원", "36–72만원/년", "138–276만원"],
              ["동네 식당·매장", "300–700m²", "2–3대", "60–90만원", "72–108만원/년", "276–414만원"],
              ["중소 쇼핑몰 1층", "1,000–2,000m²", "3–7대", "90–210만원", "108–252만원/년", "414–966만원"],
              ["백화점 1층", "5,000–10,000m²", "10–25대", "300–750만원", "360–900만원/년", "1,380–3,450만원"],
              ["공항 터미널 1층", "20,000m²+", "30–50대", "900–1,500만원", "1,080–1,800만원/년", "4,140–6,900만원"]].
              map((row, i) =>
              <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  {row.map((c, j) =>
                <td key={j} className={j >= 2 ? "mono" : ""} style={{ padding: "5px 6px", color: j === 0 ? "var(--fg)" : "var(--fg-2)", fontWeight: j === 0 ? 600 : 400 }}>{c}</td>
                )}
                </tr>
              )}
            </tbody>
          </table>
          <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--line)", fontSize: 10.5, color: "var(--fg-2)", lineHeight: 1.5 }}>
            <strong style={{ color: "var(--fg)" }}>건물 단위 환산</strong> · 백화점 8층 ≈ 1.1–2.8억원 / 종합병원 15층 ≈ 2.4–6.2억원 / 인천공항 T1 ≈ 2.7–5.5억원.<br />
            <span className="accent">
EAA 위반 1회 벌금 €10M(약 150억원)의 1/30~1/180</span> — 규제 보험료 관점에서도 합리.
          </div>
        </div>

        {/* 3. 가격 정책 3옵션 + 마진 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, height: "260px" }}>
          <div className="surface" style={{ padding: 12, borderRadius: 4, flex: 1, display: "flex", flexDirection: "column" }}>
            <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 8 }}>가격 정책 — 영업 유연성 3옵션</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11, flex: 1, justifyContent: "center" }}>
              <PriceOpt code="A" title="정가 (한국 공공기관)" detail="₩300,000 선납 + 월 ₩30,000/AP" />
              <PriceOpt code="B" title="볼륨 (대형 입찰)" detail="50대+ ₩250,000 / 200대+ ₩200,000" />
              <PriceOpt code="C" title="풀 SaaS (EU/US OpEx)" detail="₩0 선납 + 월 ₩25,000 × 24개월" />
            </div>
          </div>
          <div className="surface" style={{ padding: 12, borderRadius: 4, background: "var(--bg-2)", borderLeft: "3px solid var(--accent)", flex: 1, display: "flex", flexDirection: "column" }}>
            <div className="eyebrow accent" style={{ marginBottom: 6 }}>매출총이익률(GM)</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 13, flex: 1, alignItems: "center" }}>
              <Margin label="HW 단품" value="98%" sub="BOM 5K → 정가 300K" />
              <Margin label="SaaS 운영" value="85%" sub="유지보수 ₩30K → CoGS ₩4.5K" />
              <Margin label="합산" value="88%" sub="3년 누적 기준" accent />
            </div>
          </div>
        </div>
      </div>
    </SlideShell>);

}
function PriceOpt({ code, title, detail }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "20px 1fr", gap: 8, alignItems: "baseline" }}>
      <div className="mono accent" style={{ fontSize: 12, fontWeight: 700 }}>{code}</div>
      <div>
        <span style={{ fontWeight: 600, color: "var(--fg)" }}>{title}</span>
        <span className="mono" style={{ color: "var(--fg-2)", marginLeft: 6 }}>{detail}</span>
      </div>
    </div>);

}
function Margin({ label, value, sub, accent }) {
  return (
    <div>
      <div className="eyebrow" style={{ color: "var(--fg-3)", marginBottom: 4, fontSize: 9 }}>{label}</div>
      <div className="mono" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1, color: accent ? "var(--accent)" : "var(--fg)" }}>{value}</div>
      <div style={{ fontSize: 10, color: "var(--fg-3)", marginTop: 3, lineHeight: 1.3 }}>{sub}</div>
    </div>);

}

// EXPORT to window
Object.assign(window, {
  SlideShell,
  S00Cover, S00bTOC, S01Problem, S02Journey, S03Tech, S04POC,
  S05Budget, S06Competitive, S07BM, S07bSaaS, S08Market, S09Roadmap,
  S11Team, S12Closing
});