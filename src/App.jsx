import { useState, useEffect } from "react";
import outfits from "./outfits.js";

const ShopIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"/>
    <polyline points="7 7 17 7 17 17"/>
  </svg>
);

const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

function OutfitDetail({ outfit, onBack }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);

  useEffect(() => {
    const handle = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  return (
    <div className="detail-enter" style={{ maxWidth: 960, margin: "0 auto", padding: "24px 20px 60px" }}>
      <button className="back-btn" onClick={onBack}>
        <BackIcon /> Back to outfits
      </button>

      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: 32,
        marginTop: 24,
      }}>
        <div className="detail-image-container" style={{ borderRadius: 4 }}>
          <img src={outfit.image} alt={outfit.name} />
        </div>

        <div>
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#999",
            marginBottom: 8,
          }}>{outfit.vibe}</div>

          <h1 style={{
            fontSize: isMobile ? 32 : 48,
            fontWeight: 300,
            margin: "0 0 8px",
            lineHeight: 1.1,
          }}>{outfit.name}</h1>

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            color: "#777",
            margin: "0 0 32px",
          }}>{outfit.items.length} pieces · Tap any item to shop</p>

          <div>
            {outfit.items.map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="item-link item-row"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16, minWidth: 0 }}>
                  <span style={{ fontSize: 24, flexShrink: 0 }}>{item.emoji}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>{item.name}</div>
                    <div style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      color: "#999",
                      marginTop: 2,
                    }}>{item.brand} · {item.price}</div>
                  </div>
                </div>
                <div className="arrow-circle">
                  <ArrowIcon />
                </div>
              </a>
            ))}
          </div>

          <a href={outfit.items[0]?.link || "#"} className="shop-btn" style={{ marginTop: 28, display: "inline-flex" }}>
            <ShopIcon /> Shop full outfit
          </a>
        </div>
      </div>
    </div>
  );
}

function OutfitGrid({ onSelect }) {
  const [loaded, setLoaded] = useState(false);
  const [loadedImages, setLoadedImages] = useState({});

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <>
      <div className={loaded ? "header-anim" : ""} style={{
        textAlign: "center",
        padding: "48px 20px 12px",
        opacity: loaded ? undefined : 0,
      }}>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#999",
          marginBottom: 8,
        }}>Curated Looks</div>
        <h1 style={{
          fontSize: "clamp(36px, 6vw, 56px)",
          fontWeight: 300,
          letterSpacing: "-0.02em",
          margin: 0,
          lineHeight: 1.1,
        }}>The Edit</h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          color: "#888",
          marginTop: 12,
          maxWidth: 360,
          marginLeft: "auto",
          marginRight: "auto",
          lineHeight: 1.5,
        }}>Tap an outfit to see every piece — then shop the exact items through our links.</p>
      </div>

      <div className={loaded ? "grid-enter" : ""} style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 16,
        padding: "32px 20px 60px",
        maxWidth: 1200,
        margin: "0 auto",
      }}>
        {outfits.map((outfit, i) => (
          <div
            key={outfit.id}
            className="outfit-card"
            style={{
              aspectRatio: "3/4",
              animationDelay: `${i * 0.08}s`,
            }}
            onClick={() => onSelect(outfit.id)}
          >
            {!loadedImages[outfit.id] && (
              <div className="shimmer" style={{ position: "absolute", inset: 0 }} />
            )}
            <img
              src={outfit.image}
              alt={outfit.name}
              onLoad={() => setLoadedImages((p) => ({ ...p, [outfit.id]: true }))}
              style={{ opacity: loadedImages[outfit.id] ? 1 : 0, transition: "opacity 0.4s" }}
            />
            <div className="card-overlay">
              <div className="tag-pill">{outfit.vibe}</div>
              <h2 style={{
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 400,
                color: "#fff",
                margin: 0,
                lineHeight: 1.15,
              }}>{outfit.name}</h2>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: "rgba(255,255,255,0.65)",
                marginTop: 6,
              }}>{outfit.items.length} pieces · Tap to shop</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        textAlign: "center",
        padding: "0 20px 48px",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 11,
        color: "#bbb",
        letterSpacing: "0.04em",
      }}>
        Affiliate links — we may earn a commission at no extra cost to you.
      </div>
    </>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const outfit = outfits.find((o) => o.id === selected);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selected]);

  return (
    <div style={{
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      minHeight: "100vh",
      background: "#FAF9F7",
      color: "#1a1a1a",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; }

        .detail-enter { animation: detailIn 0.5s cubic-bezier(0.22,1,0.36,1) forwards; }
        @keyframes detailIn {
          from { opacity:0; transform:translateY(20px); }
          to { opacity:1; transform:translateY(0); }
        }

        .item-row {
          animation: itemSlide 0.4s cubic-bezier(0.22,1,0.36,1) forwards;
          opacity: 0;
        }
        @keyframes itemSlide {
          from { opacity:0; transform:translateX(-16px); }
          to { opacity:1; transform:translateX(0); }
        }

        .shop-btn {
          display:inline-flex; align-items:center; gap:8px;
          padding:12px 24px;
          background:#1a1a1a; color:#FAF9F7;
          border:none; cursor:pointer;
          font-family:'DM Sans',sans-serif;
          font-size:13px; font-weight:500;
          letter-spacing:0.08em; text-transform:uppercase;
          text-decoration:none;
          transition:all 0.25s ease;
        }
        .shop-btn:hover { background:#333; transform:translateY(-1px); }

        .back-btn {
          display:inline-flex; align-items:center; gap:6px;
          background:none; border:none; cursor:pointer;
          font-family:'DM Sans',sans-serif;
          font-size:13px; font-weight:500;
          letter-spacing:0.06em; text-transform:uppercase;
          color:#1a1a1a; padding:8px 0;
          transition:opacity 0.2s;
        }
        .back-btn:hover { opacity:0.6; }

        .detail-image-container {
          position:relative; overflow:hidden;
          aspect-ratio:3/4; background:#eee;
        }
        .detail-image-container img {
          width:100%; height:100%; object-fit:cover;
          transition:transform 6s cubic-bezier(0.22,1,0.36,1);
        }
        .detail-image-container:hover img { transform:scale(1.04); }

        .item-link {
          display:flex; align-items:center; justify-content:space-between;
          padding:20px 0;
          border-bottom:1px solid rgba(0,0,0,0.08);
          text-decoration:none; color:inherit;
          transition:all 0.2s ease;
        }
        .item-link:hover { padding-left:8px; }
        .item-link:hover .arrow-circle { background:#1a1a1a; color:#FAF9F7; }

        .arrow-circle {
          width:32px; height:32px;
          border-radius:50%; border:1.5px solid #1a1a1a;
          display:flex; align-items:center; justify-content:center;
          transition:all 0.25s ease;
          flex-shrink:0;
        }

        .grid-enter > * {
          animation: cardUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards;
          opacity:0;
        }
        @keyframes cardUp {
          from { opacity:0; transform:translateY(32px); }
          to { opacity:1; transform:translateY(0); }
        }

        .outfit-card {
          cursor:pointer;
          position:relative;
          overflow:hidden;
          border-radius:4px;
          background:#eee;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease;
        }
        .outfit-card:hover {
          transform:translateY(-4px);
          box-shadow:0 20px 60px rgba(0,0,0,0.1);
        }
        .outfit-card img {
          width:100%; height:100%; object-fit:cover;
          display:block;
          transition:transform 0.6s cubic-bezier(0.22,1,0.36,1);
        }
        .outfit-card:hover img { transform:scale(1.05); }

        .card-overlay {
          position:absolute; inset:0;
          background:linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 40%, transparent 100%);
          display:flex; flex-direction:column; justify-content:flex-end;
          padding:24px;
          transition:background 0.3s ease;
        }
        .outfit-card:hover .card-overlay {
          background:linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.15) 50%, transparent 100%);
        }

        .tag-pill {
          display:inline-block;
          padding:4px 12px;
          border:1px solid rgba(255,255,255,0.4);
          border-radius:20px;
          font-family:'DM Sans',sans-serif;
          font-size:10px; font-weight:500;
          letter-spacing:0.12em; text-transform:uppercase;
          color:rgba(255,255,255,0.85);
          margin-bottom:10px;
          width:fit-content;
          backdrop-filter:blur(4px);
        }

        .header-anim {
          animation: fadeDown 0.7s cubic-bezier(0.22,1,0.36,1) forwards;
          opacity:0;
        }
        @keyframes fadeDown {
          from { opacity:0; transform:translateY(-16px); }
          to { opacity:1; transform:translateY(0); }
        }

        .shimmer {
          background:linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);
          background-size:200% 100%;
          animation:shimmer 1.5s infinite;
        }
        @keyframes shimmer {
          0% { background-position:200% 0; }
          100% { background-position:-200% 0; }
        }
      `}</style>

      {outfit ? (
        <OutfitDetail outfit={outfit} onBack={() => setSelected(null)} />
      ) : (
        <OutfitGrid onSelect={setSelected} />
      )}
    </div>
  );
}
