"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [loading, setLoading] = useState<number>(0);
  const [showReady, setShowReady] = useState<boolean>(false);
  const [screen, setScreen] = useState<number>(1);

  // Màn hình 1: Hiệu ứng chạy progress bar tự động khi vào trang
  useEffect(() => {
    if (screen === 1) {
      const timer = setInterval(() => {
        setLoading((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setShowReady(true);
            return 100;
          }
          return prev + 2;
        });
      }, 45);
      return () => clearInterval(timer);
    }
  }, [screen]);

  /* =========================
     MÀN 2
  ========================= */
  if (screen === 2) {
    return (
      <SubjectProfile
        onBack={() => setScreen(1)}
        onNext={() => setScreen(3)}
      />
    );
  }

  /* =========================
     MÀN 3
  ========================= */
  if (screen === 3) {
    return (
      <LocationTracking
        onBack={() => setScreen(2)}
        onNext={() => setScreen(4)}
      />
    );
  }

  /* =========================
     MÀN 4
  ========================= */
  if (screen === 4) {
    return (
      <CCTVSurveillance
        onBack={() => setScreen(3)}
        onNext={() => setScreen(5)}
      />
    );
  }

  /* =========================
     MÀN 5 (ĐÃ SỬA GỌI ĐÚNG SECRET PROFILE)
  ========================= */
  if (screen === 5) {
    return (
      <SecretProfile
        onBack={() => setScreen(4)}
        onNext={() => setScreen(6)}
      />
    );
  }

 /* =========================
     MÀN 6 (Final - nhập mật mã và lời chúc)
   ========================= */
  if (screen === 6) {
    return (
      <FinalScreen
        onBack={() => setScreen(5)}
      />
    );
  }

  /* =========================
     MÀN 1
  ========================= */
  return (
    <main className="case-page">
      <div className="scan-line" />
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      <section className="case-screen">
        <header className="top-bar">
          <span>SIU / 1008</span>
          <div className="recording">
            <span className="record-dot" />
            <span>REC</span>
          </div>
        </header>

        <div className="case-content">
          <div className="department">BỘ PHẬN ĐIỀU TRA ĐẶC BIỆT</div>
          <div className="classification">TOP SECRET</div>
          <h1 className="file-title">HỒ SƠ MẬT</h1>

          <div className="case-number">
            CASE FILE
            <strong>#1008</strong>
          </div>

          <div className="divider" />

          <div className="status-label">
            {showReady ? "✓ HỒ SƠ ĐÃ SẴN SÀNG" : "ĐANG TRUY XUẤT DỮ LIỆU..."}
          </div>

          <div className="loading-box">
            <div className="loading-header">
              <span>SYSTEM SCAN</span>
              <span>{loading}%</span>
            </div>
            <div className="loading-track">
              <div className="loading-progress" style={{ width: `${loading}%` }} />
            </div>
          </div>

          {showReady && (
            <button className="open-case-button" onClick={() => setScreen(2)}>
              <span>MỞ HỒ SƠ</span>
              <span>→</span>
            </button>
          )}

          <div className="system-info">
            <div>
              <span>CASE ID</span>
              <strong>1008</strong>
            </div>
            <div>
              <span>DATE</span>
              <strong>10.08</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong>{showReady ? "READY" : "SCANNING"}</strong>
            </div>
          </div>

          <div className="warning">
            <span>⚠</span>
            HỆ THỐNG GIÁM SÁT ĐANG HOẠT ĐỘNG
          </div>
        </div>

        <footer className="bottom-bar">
          <span>CLASSIFIED INFORMATION</span>
          <span>SIU-1008</span>
        </footer>
      </section>
    </main>
  );
}

/* =====================================================
   MÀN 2 — SUBJECT PROFILE
===================================================== */
function SubjectProfile({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <main className="case-page">
      <div className="scan-line" />
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      <section className="case-screen">
        <header className="top-bar">
          <span>SIU / 1008</span>
          <div className="recording">
            <span className="record-dot" />
            <span>REC</span>
          </div>
        </header>

        <div className="subject-content">
          <div className="subject-header">
            <span>02 / SUBJECT PROFILE</span>
            <span className="secure-label">CLASSIFIED</span>
          </div>

          <button className="back-button" onClick={onBack}>
            ← QUAY LẠI
          </button>

          <div className="subject-photo">
            <div className="photo-corner tl" />
            <div className="photo-corner tr" />
            <div className="photo-corner bl" />
            <div className="photo-corner br" />
            <img src="/images/Hero.jpg" alt="Hồ sơ đối tượng" />
            <div className="photo-label">SUBJECT / 1008</div>
          </div>

          <div className="subject-name">
            <span>CODENAME</span>
            <h1>ĐỐI TƯỢNG #1008</h1>
          </div>

          <div className="subject-info">
            <div>
              <span>BIRTH DATE</span>
              <strong>10.08</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong>Ế 
                <br></br>(ĐANG KIẾM NY)</strong>
            </div>
            <div>
              <span>THREAT LEVEL</span>
              <strong className="unknown">UNKNOWN</strong>
            </div>
          </div>

          <div className="divider" />

          <div className="profile-analysis">
            <div className="characteristics">
              <div className="section-title">ĐẶC ĐIỂM NHẬN DẠNG</div>
              <div className="evidence-list">
                <div>
                  <span>01</span>
                  <p>Thích đi chơi</p>
                </div>
                <div>
                  <span>02</span>
                  <p>Mê chụp ảnh</p>
                </div>
                <div>
                  <span>03</span>
                  <p> Vlogger tương lai</p>
                </div>
                <div>
                  <span>04</span>
                  <p>Tập tành làm đẹp ^^</p>
                </div>
              </div>
            </div>

            <div className="subject-warning">
              <div className="warning-icon">⚠</div>
              <div>
                <span>MỨC ĐỘ NGUY HIỂM</span>
                <strong>
                  ĐANG ĐIỀU TRA
                  <br />
                  CHƯA XÁC ĐỊNH
                </strong>
              </div>
            </div>
          </div>

          <div className="navigation-buttons">
            <button className="nav-button next" onClick={onNext}>
              <span>KIỂM TRA ĐỐI TƯỢNG</span>
              <span>→</span>
            </button>
          </div>

          <footer className="bottom-bar" style={{ marginTop: "20px" }}>
            <span>SUBJECT DATABASE</span>
            <span>1008 / ACTIVE</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

/* =====================================================
   MÀN 3 — LOCATION TRACKING
===================================================== */
function LocationTracking({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: () => void;
}) {
  const [visiblePins, setVisiblePins] = useState<number>(0);

  useEffect(() => {
    setVisiblePins(0);
    const timers = [
      setTimeout(() => setVisiblePins(1), 500),
      setTimeout(() => setVisiblePins(2), 1000),
      setTimeout(() => setVisiblePins(3), 1500),
      setTimeout(() => setVisiblePins(4), 2000),
      setTimeout(() => setVisiblePins(5), 2500),
      setTimeout(() => setVisiblePins(6), 3000),
    ];
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <main className="case-page">
      <div className="scan-line" />
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      <section className="case-screen">
        <header className="top-bar">
          <span>SIU / 1008</span>
          <div className="recording">
            <span className="record-dot" />
            <span>REC</span>
          </div>
        </header>

        <div className="location-content">
          <div className="location-header">
            <div>
              <span className="screen-number">03 / THEO DÕI HÀNH TRÌNH</span>
              <h1>HÀNH TRÌNH ĐỐI TƯỢNG</h1>
            </div>
            <span className="secure-label">ĐANG THEO DÕI</span>
          </div>

          <button className="back-button" onClick={onBack}>
            ← QUAY LẠI
          </button>

          <div className="tracking-title">
            <span>PHÂN TÍCH DI CHUYỂN</span>
          </div>

          <div className="map-container">
            <div className="radar-ring radar-ring-1" />
            <div className="radar-ring radar-ring-2" />
            <div className="radar-ring radar-ring-3" />
            <div className="radar-line" />

            <img src="/images/bando.png" alt="Bản đồ Việt Nam" className="vietnam-map" />

            {visiblePins >= 1 && <div className="map-pin pin-1"><span /></div>}
            {visiblePins >= 2 && <div className="map-pin pin-2"><span /></div>}
            {visiblePins >= 3 && <div className="map-pin pin-3"><span /></div>}
            {visiblePins >= 4 && <div className="map-pin pin-4"><span /></div>}
            {visiblePins >= 5 && <div className="map-pin pin-5"><span /></div>}
            {visiblePins >= 6 && <div className="map-pin pin-6"><span /></div>}

            <div className="map-counter">
              <span>... VÀ NHIỀU ĐỊA ĐIỂM KHÁC CHƯA ĐƯỢC THỐNG KÊ</span>
            </div>
          </div>

          <div className="location-summary">
            <span>PHÂN TÍCH HÀNH TRÌNH</span>
            <strong>ĐỐI TƯỢNG THƯỜNG XUYÊN XUẤT HIỆN TẠI NHIỀU ĐỊA ĐIỂM</strong>
            <p>Có vẻ rất đam mê du lịch.</p>
          </div>

          <div className="navigation-buttons">
            <button className="nav-button next" onClick={onNext}>
              <span>TIẾP TỤC ĐIỀU TRA</span>
              <span>→</span>
            </button>
          </div>

          <footer className="bottom-bar" style={{ marginTop: "20px" }}>
            <span>HỆ THỐNG THEO DÕI</span>
            <span>1008 / ACTIVE</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

/* =====================================================
   MÀN 4 — INVESTIGATION DASHBOARD (Đã sửa lỗi hiển thị CCTV 4 & mô tả chạy tự động)
===================================================== */
function CCTVSurveillance({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [progress, setProgress] = useState<number>(0);
  const [selectedEvidence, setSelectedEvidence] = useState<number>(0);

  const evidence = [
    { id: 1, camera: "CCTV 01", title: "ĐI ĂN", icon: "🍴", description: "Phát hiện đối tượng đang tận hưởng một bữa ăn KHÔNG HÀNH =))", time: "08:42:16", image: "/images/CCTV1.png", alt: "Đi ăn" },
    { id: 2, camera: "CCTV 02", title: "CHỤP ẢNH", icon: "📷", description: "Đối tượng đang HI SINH THÂN MÌNH để ghi lại khoảnh khắc :v", time: "11:27:03", image: "/images/CCTV2.png", alt: "Chụp ảnh" },
    { id: 3, camera: "CCTV 03", title: "ĐI CHƠI", icon: "🗺️", description: "Đối tượng đang vi vu ở một nơi xa.", time: "15:09:44", image: "/images/CCTV3.png", alt: "Đi chơi" },
    { id: 4, camera: "CCTV 04", title: "QUAY VLOG", icon: "📹", description: "Đối tượng đang chuẩn bị trở thành vlogger.", time: "19:36:21", image: "/images/CCTV4.png", alt: "Quay vlog" },
  ];

  useEffect(() => {
    setProgress(0);
    setSelectedEvidence(0);
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  // Tính đúng chỉ số hình ảnh đang quét tự động (từ 0 đến 3) để không bị sót CCTV 4
  const currentScanIndex = progress >= 100 ? selectedEvidence : Math.min(Math.floor(progress / 25), 3);
  const activeEvidence = evidence[currentScanIndex];
  const visibleCount = progress >= 100 ? 4 : Math.min(Math.floor(progress / 25) + 1, 4);

  return (
    <main className="case-page">
      <div className="scan-line" />
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      <section className="case-screen">
        <header className="top-bar">
          <span>SIU / 1008</span>
          <div className="recording">
            <span className="record-dot" />
            <span>REC</span>
          </div>
        </header>

        <div className="dashboard-content" style={{ display: "flex", flexDirection: "column", flex: 1, padding: "12px 0" }}>
          
          <div className="dashboard-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
            <div>
              <span className="screen-number">04 / SURVEILLANCE DASHBOARD</span>
              <h1>PHÂN TÍCH HOẠT ĐỘNG</h1>
            </div>
            <button className="back-button" onClick={onBack} style={{ margin: 0 }}>← QUAY LẠI</button>
          </div>

          <div className="dashboard-analysis-status" style={{ marginBottom: "12px" }}>
            <div className="status-line" style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", marginBottom: "4px" }}>
              <span>{progress < 100 ? "ĐANG QUÉT DỮ LIỆU CAMERA..." : "✓ HOÀN TẤT PHÂN TÍCH"}</span>
              <span className="status-progress">{progress}%</span>
            </div>
            <div className="dashboard-progress-track" style={{ width: "100%", height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
              <div className="dashboard-progress-fill" style={{ width: `${progress}%`, height: "100%", background: "#b6cbc2" }} />
            </div>
          </div>

          <div className="investigation-dashboard">
            <div className="laptop-container">
              <div className="monitor-frame laptop-screen-frame">
                <div className="monitor-screen">
                  <img src={activeEvidence.image} alt={activeEvidence.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="monitor-camera-name">{activeEvidence.camera}</div>
                  <div className="monitor-time">{activeEvidence.time}</div>
                  <div className="monitor-scanline" />
                </div>
              </div>
              <div className="laptop-base">
                <div className="laptop-notch" />
              </div>
            </div>

            <div className="evidence-modules" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
              {evidence.map((item) => {
                const unlocked = visibleCount >= item.id;
                const selected = currentScanIndex === item.id - 1;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!unlocked || progress < 100}
                    className={`evidence-module ${unlocked ? "unlocked" : ""} ${selected && progress >= 100 ? "selected" : ""}`}
                    onClick={() => { if (progress >= 100 && unlocked) setSelectedEvidence(item.id - 1); }}
                  >
                    <div className="module-top-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="module-number" style={{ fontSize: "10px", opacity: 0.6 }}>0{item.id}</span>
                      <span className="module-icon" style={{ fontSize: "14px" }}>{item.icon}</span>
                    </div>
                    <div className="module-action" style={{ marginTop: "4px" }}>
                      <strong style={{ display: "block", fontSize: "11px" }}>{item.title}</strong>
                      <span style={{ fontSize: "9px", opacity: 0.7 }}>{unlocked ? item.camera : "LOCKED"}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Khung mô tả hiện ngay từ lúc bắt đầu chạy tự động */}
          <div className="dashboard-conclusion" style={{ marginTop: "10px", padding: "8px 10px", background: "rgba(18,22,21,0.8)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <span style={{ fontSize: "8px", opacity: 0.7, display: "block" }}>HỆ THỐNG GHI NHẬN ({activeEvidence.camera})</span>
            <strong style={{ fontSize: "10px" }}>{activeEvidence.description}</strong>
          </div>

          {progress >= 100 && (
            <div className="navigation-buttons" style={{ marginTop: "10px" }}>
              <button className="nav-button next dashboard-next" onClick={onNext} style={{ width: "100%", padding: "10px", justifyContent: "center" }}>
                <span>PHÁT HIỆN MANH MỐI</span>
                <span>→</span>
              </button>
            </div>
          )}

          <footer className="bottom-bar" style={{ marginTop: "10px" }}>
            <span>HỆ THỐNG GIÁM SÁT</span>
            <span>1008 / ACTIVE</span>
          </footer>

        </div>
      </section>
    </main>
  );
}

/* =====================================================
   MÀN 5 — BẢNG BẰNG CHỨNG & CÚ TWIST (Đã bỏ icon tìm kiếm, căn giữa phụ đề)
===================================================== */
function SecretProfile({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [step, setStep] = useState<number>(1); 
  const [loadTextIndex, setLoadTextIndex] = useState<number>(0);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0); 

  const [touchStartX, setTouchStartX] = useState<number>(0);
  const [touchEndX, setTouchEndX] = useState<number>(0);

  const loadingTexts = [
    "ĐANG PHÂN TÍCH MANH MỐI...",
    "ĐỐI CHIẾU HÀNH VI...",
    "PHÂN TÍCH LỊCH SỬ DI CHUYỂN...",
    "KIỂM TRA MỨC ĐỘ NGUY HIỂM..."
  ];

  const evidenceList = [
    { id: 1, src: "/images/man1.png", tag: "MAN 01", isVehicle: false, caption: "Mưa gió cũng đi đâu đây." },
    { id: 2, src: "/images/man2.png", tag: "MAN 02", isVehicle: false, caption: "Checkin cái đã rồi tìm nhà giám đốc sau :V" },
    { id: 3, src: "/images/man3.png", tag: "MAN 03", isVehicle: false, caption: "Nắng nôi cũng đi." },
    { id: 4, src: "/images/man4.png", tag: "MAN 04", isVehicle: false, caption: "Có cầu vồng nè." },
    { id: 5, src: "/images/man5.png", tag: "MAN 05", isVehicle: true, alert: "⚠ KHOAN ĐÃ... PHÁT HIỆN PHƯƠNG TIỆN DI CHUYỂN RIÊNG", caption: "Đối tượng có phương tiện di chuyển độc quyền." },
    { id: 6, src: "/images/man6.png", tag: "MAN 06", isVehicle: true, alert: "🚨 ĐÃ XÁC ĐỊNH NGHỀ NGHIỆP PHỤ: TÀI XẾ TÀI BA", caption: "Chuyên phụ trách đưa đồng đội đến mọi cuộc vui an toàn." }
  ];

  useEffect(() => {
    if (step === 1) {
      const textInterval = setInterval(() => {
        setLoadTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
      }, 700);

      const nextTimer = setTimeout(() => setStep(2), 3000);
      return () => {
        clearInterval(textInterval);
        clearTimeout(nextTimer);
      };
    }

    if (step === 2) {
      const pauseTimer = setTimeout(() => setStep(3), 2500);
      return () => clearTimeout(pauseTimer);
    }
  }, [step]);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartX(e.targetTouches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) => setTouchEndX(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > 50) setActiveImageIndex((prev) => Math.min(prev + 1, 5));
    else if (distance < -50) setActiveImageIndex((prev) => Math.max(prev - 1, 0));
    setTouchStartX(0);
    setTouchEndX(0);
  };

  const currentEvidence = evidenceList[activeImageIndex];

  return (
    <main className="case-page secret-page">
      <div className="scan-line" />
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      <section className="case-screen">
        <header className="top-bar">
          <span>SIU / 1008</span>
          <div className="recording">
            <span className="record-dot" />
            <span>REC</span>
          </div>
        </header>

        <div className="secret-content" style={{ display: "flex", flexDirection: "column", flex: 1, padding: "8px 0" }}>
          
          <div className="dashboard-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
            <div>
              <span className="screen-number">CASE #1008 / MỤC 05</span>
              <h1>PHÁT HIỆN BẤT NGỜ</h1>
            </div>
            <button className="back-button" onClick={onBack} style={{ margin: 0 }}>← QUAY LẠI</button>
          </div>

          {step <= 2 && (
            <div className="analysis-sequence-box" style={{ margin: "auto 0", textAlign: "center", padding: "20px" }}>
              {step === 1 && (
                <div className="analyzing-state">
                  <div style={{ fontSize: "11px", letterSpacing: "1px", color: "#f1c40f", marginBottom: "12px", minHeight: "16px" }}>
                    {loadingTexts[loadTextIndex]}
                  </div>
                  <div className="dashboard-progress-track" style={{ width: "80%", margin: "0 auto", height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
                    <div className="dashboard-progress-fill" style={{ width: "100%", height: "100%", background: "#f1c40f" }} />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="pause-state" style={{ animation: "fadeIn 0.5s ease" }}>
                  <div style={{ fontSize: "12px", color: "#b6cbc2", letterSpacing: "1px", marginBottom: "4px" }}>KẾT LUẬN HỆ THỐNG:</div>
                  <div style={{ fontSize: "15px", color: "#e74c3c", fontWeight: "bold", letterSpacing: "1px", marginBottom: "12px" }}>
                    KHÔNG PHẢI ĐỐI TƯỢNG NGUY HIỂM.
                  </div>
                  <div style={{ fontSize: "11px", color: "#f1c40f", fontStyle: "italic" }}>
                    ...Đang lật sang trang hồ sơ tiếp theo...
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="evidence-scrapbook" style={{ display: "flex", flexDirection: "column", gap: "6px", animation: "fadeIn 0.6s ease", flex: 1, justifyContent: "space-between" }}>
              
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(18, 22, 21, 0.8)", border: "1px solid rgba(255,255,255,0.1)", padding: "4px 8px", borderRadius: "4px" }}>
                <span style={{ fontSize: "9px", color: "#b6cbc2" }}>ĐỐI TƯỢNG ĐÃ ĐƯỢC XÁC MINH</span>
                <span style={{ fontSize: "9px", color: currentEvidence.isVehicle ? "#f1c40f" : "#2ecc71", fontWeight: "bold" }}>
                  {currentEvidence.isVehicle ? "⚠ PHÁT HIỆN ĐẶC BIỆT" : "✓ AN TOÀN"}
                </span>
              </div>

              {currentEvidence.alert && (
                <div style={{ background: "rgba(231, 76, 60, 0.15)", border: "1px solid rgba(231, 76, 60, 0.4)", padding: "3px 6px", borderRadius: "4px", textAlign: "center" }}>
                  <span style={{ fontSize: "9px", color: "#e74c3c", fontWeight: "bold", letterSpacing: "0.5px" }}>{currentEvidence.alert}</span>
                </div>
              )}

              <div 
                className="camera-viewfinder" 
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                style={{ 
                  position: "relative", 
                  background: "#0c100e", 
                  border: "2px solid rgba(255,255,255,0.25)", 
                  padding: "8px", 
                  borderRadius: "6px", 
                  boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
                  touchAction: "pan-y"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", fontFamily: "monospace", color: "#f1c40f", opacity: 0.85, marginBottom: "4px" }}>
                  <span>ISO 400  F/2.8</span>
                  <span>[ 0{activeImageIndex + 1} / 06 ] {currentEvidence.tag}</span>
                </div>

                <div style={{ 
                  width: "100%", 
                  aspectRatio: "1 / 1", 
                  background: "#000", 
                  borderRadius: "3px", 
                  overflow: "hidden", 
                  position: "relative",
                  border: "1px solid rgba(255,255,255,0.1)"
                }}>
                  <img 
                    src={currentEvidence.src} 
                    alt={currentEvidence.tag} 
                    style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.08)", pointerEvents: "none" }} 
                  />
                </div>

                {/* Căn giữa phụ đề ảnh */}
                <div style={{ marginTop: "4px", paddingTop: "4px", borderTop: "1px dashed rgba(255,255,255,0.15)", textAlign: "center" }}>
                  <p style={{ fontSize: "10px", color: "#b6cbc2", margin: 0, lineHeight: "1.25" }}>
                    {currentEvidence.caption}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: "6px" }}>
                {evidenceList.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveImageIndex(idx)}
                    style={{
                      width: activeImageIndex === idx ? "24px" : "10px",
                      height: "6px",
                      borderRadius: "3px",
                      background: activeImageIndex === idx ? (item.isVehicle ? "#f1c40f" : "#b6cbc2") : "rgba(255,255,255,0.2)",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s ease"
                    }}
                    title={item.tag}
                  />
                ))}
              </div>

              {activeImageIndex === 5 ? (
                <div className="driver-ticket" style={{ background: "rgba(241, 196, 15, 0.08)", border: "1px dashed #f1c40f", padding: "6px 10px", borderRadius: "6px" }}>
                  <div style={{ fontSize: "9px", color: "#f1c40f", fontWeight: "bold", marginBottom: "3px", textAlign: "center" }}>
                    🎟️ GIẤY PHÉP TÀI XẾ CHÍNH THỨC
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", fontSize: "9px", gap: "2px", opacity: 0.9, marginBottom: "6px" }}>
                    <div>HÀNH KHÁCH: <strong style={{ color: "#fff" }}>Giang đại ca</strong></div>
                    <div>TÀI XẾ: <strong style={{ color: "#fff" }}>Ngà yêu dấu</strong></div>
                    <div>NHIỆM VỤ: <strong style={{ color: "#fff" }}>Đi chơi</strong></div>
                    <div>KỸ NĂNG: <strong style={{ color: "#f1c40f" }}>★★★★★</strong></div>
                  </div>
                  <button className="nav-button next" onClick={onNext} style={{ width: "100%", padding: "7px", justifyContent: "center", background: "#f1c40f", color: "#000", fontWeight: "bold" }}>
                    <span>TIẾP TỤC HỒ SƠ →</span>
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", gap: "6px" }}>
                  <button 
                    onClick={() => setActiveImageIndex((prev) => Math.min(prev + 1, 5))}
                    className="nav-button next" 
                    style={{ width: "100%", padding: "7px", justifyContent: "center" }}
                  >
                    <span>XEM ẢNH TIẾP THEO →</span>
                  </button>
                </div>
              )}

            </div>
          )}

          <footer className="bottom-bar" style={{ marginTop: "6px" }}>
            <span>CAMERA VIEWFINDER</span>
            <span>1008 / ACTIVE</span>
          </footer>

        </div>
      </section>
    </main>
  );
}
/* =====================================================
   MÀN CUỐI — GIẢI MÃ & QUẢ BỎM ĐẾM NGƯỢC (Đã bỏ chặn nhập khi hết giờ)
===================================================== */
function FinalScreen({ onBack }: { onBack: () => void }) {
  const [code, setCode] = useState<string>("");
  const [isUnlocking, setIsUnlocking] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [errorAnim, setErrorAnim] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>("NHẬP MẬT MÃ 6 SỐ");
  
  const [timeLeft, setTimeLeft] = useState<number>(8);
  const [exploded, setExploded] = useState<boolean>(false);

  const CORRECT_CODE = "100898";

  // Bộ đếm ngược thời gian (Hết giờ chỉ hiện thông báo nổ chứ KHÔNG vô hiệu hóa phím bấm)
  useEffect(() => {
    if (isUnlocked || isUnlocking) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setExploded(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isUnlocked, isUnlocking]);

  const handleNumClick = (num: string) => {
    if (code.length < 6 && !isUnlocking && !isUnlocked) {
      const newCode = code + num;
      setCode(newCode);
      if (newCode.length === 6) {
        verifyCode(newCode);
      }
    }
  };

  const handleDelete = () => {
    if (!isUnlocking && !isUnlocked) {
      setCode((prev) => prev.slice(0, -1));
      setStatusText("NHẬP MẬT MÃ 6 SỐ");
    }
  };

  const verifyCode = (inputCode: string) => {
    if (inputCode === CORRECT_CODE) {
      setIsUnlocking(true);
      setStatusText("BÍP... BÍP... MẬT MÃ CHÍNH XÁC!");
      setTimeout(() => {
        setIsUnlocked(true);
      }, 2000);
    } else {
      setErrorAnim(true);
      setStatusText("MẬT MÃ KHÔNG CHÍNH XÁC. THỬ LẠI NHÉ!");
      setTimeout(() => {
        setErrorAnim(false);
        setCode("");
      }, 700);
    }
  };

  return (
    <main className={`case-page ${isUnlocked ? "celebration-page" : "secret-page"}`} style={isUnlocked ? { background: "#08060a", transition: "all 1s ease" } : {}}>
      {!isUnlocked && (
        <>
          <div className="scan-line" />
          <div className="corner corner-tl" />
          <div className="corner corner-tr" />
          <div className="corner corner-bl" />
          <div className="corner corner-br" />
        </>
      )}

      <section className="case-screen" style={isUnlocked ? { border: "1px solid rgba(241, 196, 15, 0.4)", background: "radial-gradient(circle at center, #15101a 0%, #08060a 100%)" } : {}}>
        
        {!isUnlocked ? (
          <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "12px 0", justifyContent: "space-between" }}>
            <header className="top-bar">
              <span>SIU / FINAL MISSION</span>
              <div className="recording" style={{ color: "#e74c3c" }}>
                <span className="record-dot" style={{ background: "#e74c3c" }} />
                <span>ALERT</span>
              </div>
            </header>

            <div style={{ textAlign: "center", margin: "4px 0" }}>
              <div style={{ fontSize: "10px", color: "#e74c3c", letterSpacing: "2px", fontWeight: "bold", marginBottom: "2px" }}>
                💣 CẢNH BÁO: KÍCH HOẠT VẬT THỂ NỔ HẸN GIỜ
              </div>
              <p style={{ fontSize: "9px", color: "#b6cbc2", margin: 0 }}>
                Hết giờ quả bom vẫn cho gỡ tiếp, cứ thong thả nhập nhé!
              </p>
            </div>

            {/* Hộp khóa trung tâm / Quả bom */}
            <div style={{ 
              background: "rgba(12, 16, 14, 0.95)", 
              border: "2px solid", 
              borderColor: errorAnim ? "#e74c3c" : (isUnlocking ? "#2ecc71" : (exploded ? "#ff0000" : "rgba(231, 76, 60, 0.5)")), 
              borderRadius: "8px", 
              padding: "10px", 
              textAlign: "center",
              boxShadow: "0 8px 24px rgba(0,0,0,0.8)",
              transform: errorAnim ? "translateX(6px)" : "none",
              transition: "transform 0.1s ease, border-color 0.3s ease",
              margin: "auto 0"
            }}>
              <div style={{ fontSize: "11px", color: exploded && !isUnlocking ? "#ff0000" : "#f1c40f", fontWeight: "bold", letterSpacing: "1px", marginBottom: "2px" }}>
                {isUnlocking ? "🔓 ACCESS GRANTED" : (exploded ? "💥 ĐÃ NỔ! VẪN CHO DÒ BOM HAHA" : "🧨 BOMB COUNTDOWN SYSTEM")}
              </div>

              {/* Đồng hồ hẹn giờ */}
              <div style={{ fontSize: "24px", fontFamily: "monospace", color: exploded ? "#ff0000" : "#e74c3c", fontWeight: "bold", letterSpacing: "3px", marginBottom: "4px", textShadow: exploded ? "0 0 10px red" : "none" }}>
                {exploded && !isUnlocking ? "BOOM!" : `00:0${timeLeft}`}
              </div>

              <div style={{ fontSize: "9.5px", color: errorAnim ? "#e74c3c" : "#b6cbc2", marginBottom: "6px", fontWeight: "bold" }}>
                {statusText}
              </div>

              <div style={{ 
                display: "flex", 
                justifyContent: "center", 
                gap: "6px", 
                marginBottom: "10px",
                fontFamily: "monospace",
                fontSize: "16px",
                color: "#f1c40f"
              }}>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} style={{
                    width: "26px",
                    height: "30px",
                    background: "rgba(0,0,0,0.6)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {code[i] ? "*" : "_"}
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "5px", maxWidth: "190px", margin: "0 auto 6px" }}>
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"].map((btn, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (btn === "C") setCode("");
                      else if (btn === "⌫") handleDelete();
                      else handleNumClick(btn);
                    }}
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "#fff",
                      padding: "6px 0",
                      borderRadius: "4px",
                      fontSize: "11px",
                      fontWeight: "bold",
                      cursor: "pointer"
                    }}
                  >
                    {btn}
                  </button>
                ))}
              </div>

              <div style={{ borderTop: "1px dashed rgba(255,255,255,0.15)", paddingTop: "4px", marginTop: "2px" }}>
                <span style={{ fontSize: "8.5px", color: "#f1c40f", fontStyle: "italic" }}>
                  💡 GỢI Ý: Mật mã này chính là ngày khiến nhân vật chính xuất hiện trên đời.
                </span>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button className="back-button" onClick={onBack} style={{ margin: 0 }}>← QUAY LẠI</button>
              <span style={{ fontSize: "8px", color: "#888" }}>SECURE_PROTOCOL_V6</span>
            </div>
          </div>
        ) : (
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            flex: 1, 
            padding: "8px 0", 
            animation: "fadeIn 1s ease",
            overflowY: "auto",
            maxHeight: "85vh"
          }}>
            <header className="top-bar" style={{ borderBottom: "1px solid rgba(241,196,15,0.2)" }}>
              <span style={{ color: "#f1c40f" }}>✨ HỒ SƠ #1008 / CASE CLOSED</span>
              <div className="recording" style={{ color: "#2ecc71" }}>
                <span className="record-dot" style={{ background: "#2ecc71" }} />
                <span>SUCCESS</span>
              </div>
            </header>

            <div style={{ textAlign: "center", margin: "8px 0" }}>
              <h1 style={{ fontSize: "18px", color: "#f1c40f", letterSpacing: "2px", margin: "4px 0", textShadow: "0 0 10px rgba(241,196,15,0.5)" }}>
                CHÚC MỪNG SINH NHẬT NGÀ ❤️
              </h1>
              <p style={{ fontSize: "10px", color: "#b6cbc2", margin: 0 }}>
                Toàn bộ hệ thống điều tra đã chính thức khép lại.
              </p>
            </div>

            <div style={{ 
              width: "140px", 
              height: "140px", 
              margin: "0 auto 8px", 
              borderRadius: "50%", 
              overflow: "hidden", 
              border: "3px solid #f1c40f",
              boxShadow: "0 0 20px rgba(241,196,15,0.4)"
            }}>
              <img 
                src="/images/man5.png" 
                alt="Ngà & Giang" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }} 
              />
            </div>

            <div style={{ 
              background: "rgba(241, 196, 15, 0.05)", 
              border: "1px dashed rgba(241, 196, 15, 0.4)", 
              borderRadius: "8px", 
              padding: "10px 12px", 
              fontSize: "10.5px", 
              color: "#e2e8f0", 
              lineHeight: "1.5",
              marginBottom: "8px"
            }}>
              <p style={{ margin: "0 0 6px 0" }}>
                Vậy là sau một hành trình điều tra dài đến mức suýt nữa chúng tôi đã bắt nhầm một tài xế tài ba...
              </p>
              <p style={{ margin: "0 0 6px 0" }}>
                Cuối cùng cũng xác nhận được rằng: <strong>đối tượng không nguy hiểm, chỉ nguy hiểm ở khoản rủ người khác đi chơi thôi. 😂</strong>
              </p>
              <p style={{ margin: "0 0 6px 0", color: "#f1c40f" }}>
                Mong tuổi mới của Ngà sẽ có thật nhiều chuyến đi, thật nhiều nơi để khám phá, thật nhiều khoảnh khắc đáng nhớ.
                Chúc bạn tui mau chóng kiếm được tình iu của đời mình =)). 🛵❤️
              </p>
            </div>

            <div style={{ 
              background: "rgba(0,0,0,0.5)", 
              border: "1px solid rgba(255,255,255,0.1)", 
              borderRadius: "6px", 
              padding: "8px", 
              textAlign: "center",
              fontFamily: "monospace",
              marginBottom: "8px"
            }}>
              <div style={{ fontSize: "9px", color: "#888", letterSpacing: "1px" }}>
                ████████████████████
              </div>
              <div style={{ fontSize: "11px", color: "#2ecc71", fontWeight: "bold", margin: "2px 0" }}>
                CASE CLOSED
              </div>
              <div style={{ fontSize: "9px", color: "#888", letterSpacing: "1px", marginBottom: "4px" }}>
                ████████████████████
              </div>
              
              <div style={{ fontSize: "9.5px", color: "#f1c40f", fontWeight: "bold", marginTop: "2px" }}>
                NEXT MISSION: CÙNG NHAU ĐI THÊM THẬT NHIỀU NƠI.
              </div>
              <div style={{ fontSize: "10px", color: "#fff", fontStyle: "italic", marginTop: "4px" }}>
                — GIANG IU —
              </div>
            </div>

            <button 
              className="nav-button next" 
              onClick={() => window.location.reload()} 
              style={{ width: "100%", padding: "8px", justifyContent: "center", background: "#f1c40f", color: "#000", fontWeight: "bold", fontSize: "10px" }}
            >
              <span>🔄 CHƠI LẠI TỪ ĐẦU</span>
            </button>
          </div>
        )}

      </section>
    </main>
  );
}