import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Search.css";

export default function Search() {
  const navigate = useNavigate();

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("thai"); // thai | japanese | korean | isan
  const [price, setPrice] = useState(190);          // 0 - 1000
  const [openAt, setOpenAt] = useState("");         // "09:00"
  const [closeAt, setCloseAt] = useState("");       // "21:00"
  const [delivery, setDelivery] = useState(false);
  const [parking, setParking] = useState(false);

  const priceLabel = useMemo(() => `${price} ฿`, [price]);

  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      q,
      category,
      price: String(price),
      openAt,
      closeAt,
      delivery: delivery ? "1" : "0",
      parking: parking ? "1" : "0",
    });
    navigate(`/search-results?${params.toString()}`);
  };

  return (
    <div className="search-page">
      {/* Top bar (ย่อๆ) */}
      <header className="search-top">
        <div className="brand-mini">
          <span className="logoBox">F</span>
          <span className="brandText">oodly</span>
        </div>
        <div className="pill-group">
          <span className="pill">ค้นหา</span>
          <span className="pill">ร้านแนะนำ</span>
          <span className="pill">รายละเอียด</span>
          <span className="pill">แผนที่</span>
          <div className="avatar">👤</div>
        </div>
      </header>

      <main className="search-body">
        <form className="search-form" onSubmit={onSubmit}>
          {/* search input */}
          <div className="searchbar">
            <span className="icon-left">🔍</span>
            <input
              className="search-input"
              placeholder="ค้นหาร้าน"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button
              type="button"
              className="image-btn"
              title="เลือกรูปภาพจากเครื่อง (placeholder)"
            >
              🖼️
            </button>
            <button type="submit" className="btn-primary">Search</button>
          </div>

          {/* categories */}
          <div className="section">
            <div className="section-title">ประเภทร้านอาหาร</div>
            <div className="radio-row">
              <label className="radio">
                <input
                  type="radio"
                  name="cat"
                  value="thai"
                  checked={category === "thai"}
                  onChange={(e) => setCategory(e.target.value)}
                />
                อาหารไทย
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="cat"
                  value="japanese"
                  checked={category === "japanese"}
                  onChange={(e) => setCategory(e.target.value)}
                />
                อาหารญี่ปุ่น
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="cat"
                  value="korean"
                  checked={category === "korean"}
                  onChange={(e) => setCategory(e.target.value)}
                />
                อาหารเกาหลี
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="cat"
                  value="isan"
                  checked={category === "isan"}
                  onChange={(e) => setCategory(e.target.value)}
                />
                อาหารอีสาน
              </label>
            </div>
          </div>

          {/* price slider */}
          <div className="section">
            <div className="section-title">ช่วงราคา (0-1000 ฿)</div>
            <input
              type="range"
              min={0}
              max={1000}
              step={10}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="range"
            />
            <div className="price-label">{priceLabel}</div>
          </div>

          {/* open/close time */}
          <div className="section">
            <div className="section-title">เวลาเปิด</div>
            <div className="time-input">
              <input
                type="time"
                value={openAt}
                onChange={(e) => setOpenAt(e.target.value)}
              />
              <span className="right-icon">🕒</span>
            </div>
          </div>

          <div className="section">
            <div className="section-title">เวลาปิด</div>
            <div className="time-input">
              <input
                type="time"
                value={closeAt}
                onChange={(e) => setCloseAt(e.target.value)}
              />
              <span className="right-icon">🕒</span>
            </div>
          </div>

          {/* flags */}
          <div className="section">
            <label className="check">
              <input
                type="checkbox"
                checked={delivery}
                onChange={(e) => setDelivery(e.target.checked)}
              />
              แสดงเฉพาะร้านที่มีบริการส่งฟรี
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={parking}
                onChange={(e) => setParking(e.target.checked)}
              />
              แสดงเฉพาะร้านที่มีที่จอดรถ
            </label>
          </div>

          <button type="submit" className="btn-cta">ค้นหาร้านอาหาร</button>
        </form>
      </main>
    </div>
  );
}
