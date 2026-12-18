import { useState } from "react";

const Icon = ({ children, tone = "" }) => (
  <span className={`icon-box ${tone}`} aria-hidden="true">{children}</span>
);

function Header({ title, subtitle, onBack, showBack = false }) {
  return (
    <header className="app-header">
      <div className="status-row"><span>09.41</span><span>▮▮▮　◉　▰</span></div>
      <div className="prototype-version-label">PROTOTYPE B · PRD + UX SKILL</div>
      <div className="brand-row">
        <span className="brand">Aladin</span>
        <div className="header-actions" aria-label="Akun dan notifikasi"><span>♧</span><span>♙</span></div>
      </div>
      {title && (
        <div className="heading-row">
          {showBack && <button className="back-button" onClick={onBack} aria-label="Kembali">‹</button>}
          <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
        </div>
      )}
    </header>
  );
}

function BottomNav({ active = "home", onHome, onPayment }) {
  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      <button className={`nav-item ${active === "home" ? "active" : ""}`} onClick={onHome}>
        <span className="nav-symbol">⌂</span><span>Beranda</span>
      </button>
      <button className={`nav-qris ${active === "qris" ? "active" : ""}`} onClick={onPayment}>
        <span>▣</span><small>QRIS</small>
      </button>
      <button className="nav-item" onClick={() => window.alert("Menu Keuangan ini hanya elemen navigasi konseptual untuk prototype.")}>
        <span className="nav-symbol">Rp</span><span>Keuangan</span>
      </button>
    </nav>
  );
}

function Home({ goPayment, onHome, goVA, goUnavailable }) {
  return (
    <>
      <Header />
      <main className="home-content">
        <section className="wallet-card">
          <div className="wallet-label"><span>Ala Dompet</span><button onClick={() => window.alert("Informasi saldo tidak ditampilkan karena ini prototype.")}>Detail</button></div>
          <div className="wallet-balance">Rp •••••• <span>◉</span></div>
          <div className="wallet-shortcuts">
            <button onClick={() => window.alert("Simulasi menu Transfer.")}><b>➤</b><span>Transfer</span></button>
            <button onClick={goPayment}><b>▤</b><span>Bayar &amp; Beli</span></button>
            <button onClick={() => window.alert("Simulasi menu Tarik.")}><b>↓</b><span>Tarik</span></button>
            <button onClick={() => window.alert("Simulasi menu Setor.")}><b>↑</b><span>Setor</span></button>
          </div>
        </section>

        <section className="service-row" aria-label="Layanan">
          <button onClick={goPayment}><Icon>▣</Icon><span>Ala Deposito</span></button>
          <button onClick={goPayment}><Icon>★</Icon><span>Ala Impian</span></button>
          <button onClick={goPayment}><Icon>♥</Icon><span>Donasi</span></button>
          <button onClick={goPayment}><Icon>▰</Icon><span>E-Wallet</span></button>
        </section>

        <section className="promo-section">
          <div className="section-heading"><h2>Temukan Berkah</h2><button onClick={goPayment}>Lihat Semua</button></div>
          <button className="promo-banner" onClick={goPayment}>
            <span className="promo-kicker">PENGALAMAN PEMBAYARAN</span>
            <strong>Belanja online lebih mudah</strong>
            <span>Kenali pilihan pembayaran di Aladin</span>
            <b>Jelajahi Bayar &amp; Beli　›</b>
          </button>
        </section>

        <section className="scenario-panel" aria-label="Demo skenario Virtual Account">
          <div className="scenario-panel-heading">
            <strong>Coba Skenario Virtual Account</strong>
            <p>Lihat perbedaan alur ketika VA tersedia dan ketika VA tidak tersedia.</p>
          </div>
          <div className="scenario-buttons">
            <button className="scenario-button scenario-available" onClick={goVA}>
              <strong>✓ VA Tersedia</strong>
              <span>Lihat informasi dan konfirmasi VA simulasi.</span>
            </button>
            <button className="scenario-button scenario-unavailable" onClick={goUnavailable}>
              <strong>! VA Tidak Tersedia</strong>
              <span>Lihat penjelasan dan pilihan metode alternatif.</span>
            </button>
          </div>
        </section>

        <section className="savings-section">
          <h2>Banyak cara menabung di Aladin</h2>
          <div className="saving-card"><div><strong>Ala Deposito</strong><p>Informasi produk simpanan</p></div><span>▣</span></div>
          <div className="saving-card"><div><strong>Ala Impian</strong><p>Rencanakan tujuan tabungan</p></div><span>★</span></div>
        </section>
      </main>
      <BottomNav active="home" onHome={onHome} onPayment={goPayment} />
    </>
  );
}

function PaymentMethods({ go, onBack, onHome, onQRIS }) {
  return (
    <>
      <Header title="Bayar & Beli" subtitle="Bayar kebutuhan dan belanja online dengan mudah." onBack={onBack} showBack />
      <main className="screen-content">
        <div className="search-box">⌕　Cari layanan pembayaran...</div>
        <h2 className="section-title">Kategori Layanan</h2>
        <div className="category-grid">
          <div><Icon>▣</Icon><span>Pulsa &amp; Data</span></div>
          <div><Icon>ϟ</Icon><span>PLN</span></div>
          <div><Icon>▤</Icon><span>E-Commerce</span></div>
          <div><Icon>▦</Icon><span>E-Wallet</span></div>
        </div>
        <div className="scenario-shortcut">
          <div><strong>Ingin melihat skenario VA tidak tersedia?</strong><span>Contoh kondisi dan metode pembayaran alternatif.</span></div>
          <button onClick={() => go("unavailable")}>Lihat Skenario <span aria-hidden="true">›</span></button>
        </div>
        <h2 className="section-title">Pembayaran E-Commerce</h2>
        <button className="method-card featured" onClick={() => go("va")}>
          <Icon>▤</Icon><span className="method-copy"><strong>Virtual Account (VA)</strong><small>Bayar dengan nomor VA dari marketplace atau merchant</small></span><span className="chevron">›</span>
        </button>
        <button className="method-card" onClick={() => go("alternatives")}>
          <Icon>▰</Icon><span className="method-copy"><strong>E-Wallet</strong><small>DANA, OVO, GoPay, ShopeePay, dan lainnya</small></span><span className="chevron">›</span>
        </button>
        <button className="method-card" onClick={() => go("alternatives")}>
          <Icon>▥</Icon><span className="method-copy"><strong>Transfer Bank</strong><small>Transfer ke rekening merchant</small></span><span className="chevron">›</span>
        </button>
        <div className="info-banner"><b>ⓘ Belum tahu metode pembayaran?</b><span>Kenali pilihan metode pembayaran sebelum melanjutkan.</span></div>
        <div className="demo-switch">
          <span>Jalur demonstrasi prototype</span>
          <button className="text-link" onClick={() => go("unavailable")}>Lihat contoh VA tidak tersedia</button>
        </div>
      </main>
      <BottomNav active="qris" onHome={onHome} onPayment={onQRIS} />
    </>
  );
}

function VirtualAccount({ go, onBack, onHome, onQRIS }) {
  return (
    <>
      <Header title="Virtual Account" subtitle="Periksa status dan informasi pembayaran." onBack={onBack} showBack />
      <main className="screen-content">
        <div className="order-card">
          <div className="order-icon">▣</div>
          <div className="method-copy"><strong>Belanja Online</strong><small>Merchant contoh untuk simulasi</small></div>
          <strong className="price">Rp249.000</strong>
        </div>
        <div className="status-card success"><b>✓　Virtual Account tersedia</b><p>Status ini merupakan skenario simulasi untuk demonstrasi prototype.</p></div>
        <section className="detail-card">
          <h2>Informasi Virtual Account</h2>
          <div className="bank-row"><span className="bank-mark">BANK</span><strong>Virtual Account</strong></div>
          <div className="va-number"><div><small>Nomor VA (data simulasi)</small><strong>3901 8329 3712 4056</strong></div><button onClick={() => {navigator.clipboard?.writeText("3901832937124056"); window.alert("Nomor VA simulasi disalin.");}}>Salin</button></div>
          <div className="total-row"><span>Total Pembayaran</span><strong>Rp249.000</strong></div>
          <div className="total-row"><span>Status</span><strong className="text-green">Menunggu (simulasi)</strong></div>
        </section>
        <section className="instruction-card">
          <h2>Cara Pembayaran</h2>
          <ol><li>Periksa kembali nomor VA contoh di atas.</li><li>Periksa nominal pembayaran pada ringkasan.</li><li>Lanjutkan ke layar konfirmasi simulasi.</li></ol>
        </section>
        <button className="primary-button" onClick={() => go("confirm")}>Lanjutkan Pembayaran</button>
        <button className="secondary-button" onClick={() => go("unavailable")}>Lihat skenario VA tidak tersedia</button>
      </main>
      <BottomNav active="qris" onHome={onHome} onPayment={onQRIS} />
    </>
  );
}

function Confirmation({ onBack, onFinish, onHome, onQRIS }) {
  return (
    <>
      <Header title="Konfirmasi Pembayaran" subtitle="Periksa informasi sebelum melanjutkan." onBack={onBack} showBack />
      <main className="screen-content">
        <div className="order-card"><div className="order-icon">▣</div><div className="method-copy"><strong>Belanja Online</strong><small>Merchant contoh (simulasi)</small></div></div>
        <div className="detail-card">
          <h2>Ringkasan Pembayaran</h2>
          <div className="total-row"><span>Nomor VA</span><strong>3901 8329 3712 4056</strong></div>
          <div className="total-row"><span>Nominal</span><strong>Rp249.000</strong></div>
          <div className="total-row"><span>Biaya admin</span><strong>—</strong></div>
          <div className="total-row total-emphasis"><span>Total</span><strong>Rp249.000</strong></div>
        </div>
        <div className="info-banner"><b>Perhatian</b><span>Ini adalah layar konfirmasi simulasi. Tidak ada pembayaran yang dikirim atau diproses.</span></div>
        <button className="primary-button" onClick={onFinish}>Konfirmasi (Simulasi)</button>
        <button className="secondary-button" onClick={onBack}>Kembali</button>
      </main>
      <BottomNav active="qris" onHome={onHome} onPayment={onQRIS} />
    </>
  );
}

function Unavailable({ go, onBack, onHome, onQRIS }) {
  return (
    <>
      <Header title="Virtual Account tidak tersedia" subtitle="Informasi status dan langkah berikutnya." onBack={onBack} showBack />
      <main className="screen-content">
        <div className="order-card">
          <div className="order-icon">▣</div>
          <div className="method-copy"><strong>Belanja Online</strong><small>Contoh pesanan · data simulasi</small></div>
          <strong className="price">Rp150.000</strong>
        </div>

        <section className="unavailable-explanation" aria-labelledby="unavailable-title">
          <div className="unavailable-status-line"><span className="unavailable-status-icon" aria-hidden="true">!</span><span>STATUS METODE PEMBAYARAN</span></div>
          <h2 id="unavailable-title">Virtual Account belum dapat digunakan</h2>
          <p>Untuk skenario pesanan ini, pembayaran melalui Virtual Account tidak tersedia. Ini adalah kondisi simulasi pada prototype, bukan pemeriksaan status rekening atau layanan bank secara langsung.</p>
          <div className="unavailable-summary"><strong>Apa artinya?</strong><span>Kamu belum bisa melanjutkan pembayaran dengan VA pada skenario ini. Pesanan contoh tetap dapat dilihat dan kamu bisa mempertimbangkan metode lain.</span></div>
        </section>

        <section className="next-step-card" aria-labelledby="next-step-heading">
          <h2 id="next-step-heading">Apa yang bisa kamu lakukan?</h2>
          <ol>
            <li><strong>Lihat pilihan lain</strong><span>Periksa metode alternatif yang ditampilkan pada prototype.</span></li>
            <li><strong>Pilih satu metode</strong><span>Pilih metode yang menurutmu paling sesuai untuk skenario ini.</span></li>
            <li><strong>Periksa ringkasan pilihan</strong><span>Prototype akan menunjukkan umpan balik simulasi, tanpa memproses pembayaran.</span></li>
          </ol>
        </section>

        <section className="alternative-preview" aria-labelledby="alternative-preview-heading">
          <div className="section-heading"><h2 id="alternative-preview-heading">Pilihan metode alternatif</h2><span className="option-count">3 opsi</span></div>
          <div className="alternative-preview-row"><span className="alternative-symbol">▦</span><span><strong>QRIS</strong><small>Simulasi pembayaran melalui kode QR.</small></span></div>
          <div className="alternative-preview-row"><span className="alternative-symbol">▥</span><span><strong>Transfer Bank</strong><small>Simulasi transfer ke rekening tujuan.</small></span></div>
          <div className="alternative-preview-row"><span className="alternative-symbol">▰</span><span><strong>E-Wallet</strong><small>Simulasi pembayaran melalui dompet digital.</small></span></div>
        </section>

        <button className="primary-button" onClick={() => go("alternatives")}>Lihat dan Pilih Metode Alternatif <span aria-hidden="true">›</span></button>
        <p className="primary-action-hint">Kamu akan melihat penjelasan singkat setiap metode sebelum memilih.</p>
        <button className="secondary-button" onClick={onBack}>Kembali ke halaman sebelumnya</button>
      </main>
      <BottomNav active="qris" onHome={onHome} onPayment={onQRIS} />
    </>
  );
}

function Alternatives({ onBack, onHome, onQRIS }) {
  const [selected, setSelected] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const methods = [
    {
      name: "QRIS",
      description: "Pembayaran dengan memindai kode QR yang disediakan merchant.",
      requirement: "Dalam transaksi nyata, kamu memerlukan kode QR dari merchant.",
      next: "Prototype akan memperlihatkan ringkasan pilihan QRIS. Tidak ada kode QR yang dibuat atau dipindai."
    },
    {
      name: "Transfer Bank",
      description: "Pembayaran dengan transfer ke rekening tujuan merchant.",
      requirement: "Dalam transaksi nyata, kamu perlu memeriksa nama bank, nomor rekening, dan nama penerima.",
      next: "Prototype akan memperlihatkan ringkasan pilihan Transfer Bank. Tidak ada nomor rekening atau instruksi transfer nyata."
    },
    {
      name: "E-Wallet",
      description: "Pembayaran melalui dompet digital yang didukung merchant.",
      requirement: "Dalam transaksi nyata, kamu perlu memastikan merchant menerima dompet digital yang kamu gunakan.",
      next: "Prototype akan memperlihatkan ringkasan pilihan E-Wallet. Tidak ada aplikasi dompet digital yang dibuka atau dihubungkan."
    }
  ];
  const selectedMethod = methods.find(method => method.name === selected);

  return (
    <>
      <Header title="Pilih metode alternatif" subtitle="Bandingkan pilihan sebelum menentukan langkah berikutnya." onBack={onBack} showBack />
      <main className="screen-content">
        <div className="flow-context-banner">
          <span className="flow-context-icon" aria-hidden="true">i</span>
          <div><strong>VA tidak tersedia pada skenario ini</strong><p>Pilih satu metode di bawah. Kamu dapat membaca fungsi dan hal yang perlu disiapkan sebelum melanjutkan simulasi.</p></div>
        </div>

        <div className="order-card">
          <div className="order-icon">▣</div>
          <div className="method-copy"><strong>Belanja Online</strong><small>Contoh pesanan · data simulasi</small></div>
          <strong className="price">Rp150.000</strong>
        </div>

        {!showFeedback ? (
          <>
            <div className="section-heading alternatives-heading"><h2>Metode yang dapat dipertimbangkan</h2><span className="option-count">Pilih 1</span></div>
            <div className="method-choice-list" role="radiogroup" aria-label="Pilih metode pembayaran alternatif">
              {methods.map((method, index) => (
                <button
                  key={method.name}
                  type="button"
                  role="radio"
                  aria-checked={selected === method.name}
                  className={`method-choice-card ${selected === method.name ? "is-selected" : ""}`}
                  onClick={() => setSelected(method.name)}
                >
                  <span className="method-choice-icon" aria-hidden="true">{index === 0 ? "▦" : index === 1 ? "▥" : "▰"}</span>
                  <span className="method-choice-content">
                    <strong>{method.name}</strong>
                    <small>{method.description}</small>
                    <em>{method.requirement}</em>
                  </span>
                  <span className="choice-indicator" aria-hidden="true">{selected === method.name ? "●" : "○"}</span>
                </button>
              ))}
            </div>

            {selectedMethod ? (
              <div className="selected-method-summary" role="status">
                <span className="selected-summary-kicker">PILIHAN SEMENTARA</span>
                <strong>{selectedMethod.name} dipilih</strong>
                <p>{selectedMethod.next}</p>
                <button className="change-selection-button" onClick={() => setSelected("")}>Batalkan pilihan</button>
              </div>
            ) : (
              <div className="selection-prompt">Pilih salah satu metode untuk melihat ringkasan langkah berikutnya.</div>
            )}

            <button className="primary-button" disabled={!selected} onClick={() => setShowFeedback(true)}>Lanjutkan dengan {selected || "metode pilihan"} <span aria-hidden="true">›</span></button>
            <p className="primary-action-hint">Tombol aktif setelah kamu memilih satu metode.</p>
          </>
        ) : (
          <section className="alternative-feedback-panel" aria-live="polite">
            <div className="feedback-success-icon" aria-hidden="true">✓</div>
            <span className="selected-summary-kicker">RINGKASAN PILIHAN SIMULASI</span>
            <h2>{selectedMethod.name} menjadi pilihanmu</h2>
            <p>Prototype mencatat pilihan {selectedMethod.name} untuk demonstrasi ini.</p>
            <div className="feedback-detail-row"><strong>Pesanan contoh</strong><span>Belanja Online</span></div>
            <div className="feedback-detail-row"><strong>Nominal simulasi</strong><span>Rp150.000</span></div>
            <div className="feedback-detail-row"><strong>Metode dipilih</strong><span>{selectedMethod.name}</span></div>
            <div className="feedback-next-step"><strong>Langkah selanjutnya</strong><span>{selectedMethod.next}</span></div>
            <div className="simulation-disclaimer"><strong>Ini bukan pembayaran.</strong><span>Tidak ada saldo yang dipotong, rekening yang diakses, atau transaksi yang dikirim. Semua informasi pada halaman ini hanya simulasi prototype.</span></div>
            <button className="secondary-button" onClick={() => setShowFeedback(false)}>Ubah metode pilihan</button>
          </section>
        )}

        <button className="text-back-link" onClick={onBack}>‹ Kembali ke informasi VA tidak tersedia</button>
      </main>
      <BottomNav active="qris" onHome={onHome} onPayment={onQRIS} />
    </>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [history, setHistory] = useState([]);
  const [notice, setNotice] = useState("");

  const go = (next) => {
    setHistory(prev => [...prev, screen]);
    setScreen(next);
    setNotice("");
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const back = () => {
    if (history.length > 0) {
      setScreen(history[history.length - 1]);
      setHistory(history.slice(0, -1));
    } else {
      setScreen("home");
      setHistory([]);
    }
    setNotice("");
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const goHome = () => {
    setScreen("home");
    setHistory([]);
    setNotice("");
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const openPayments = () => go("payment");
  const finish = () => setNotice("Konfirmasi simulasi ditampilkan. Tidak ada transaksi nyata yang diproses.");

  let view;
  switch(screen) {
    case "home": view = <Home goPayment={openPayments} onHome={goHome} goVA={() => go("va")} goUnavailable={() => go("unavailable")} />; break;
    case "payment": view = <PaymentMethods go={go} onBack={back} onHome={goHome} onQRIS={openPayments} />; break;
    case "va": view = <VirtualAccount go={go} onBack={back} onHome={goHome} onQRIS={openPayments} />; break;
    case "confirm": view = <Confirmation onBack={back} onFinish={finish} onHome={goHome} onQRIS={openPayments} />; break;
    case "unavailable": view = <Unavailable go={go} onBack={back} onHome={goHome} onQRIS={openPayments} />; break;
    case "alternatives": view = <Alternatives onBack={back} onHome={goHome} onQRIS={openPayments} />; break;
    default: view = <Home goPayment={openPayments} onHome={goHome} goVA={() => go("va")} goUnavailable={() => go("unavailable")} />;
  }

  return <div className="app-shell">{view}{notice && <div className="global-feedback" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Tutup">×</button></div>}</div>;
}
