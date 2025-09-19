import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom"; // ✅ เพิ่ม
import "./App.css";

export default function App() {
  const [category, setCategory] = useState("ทั้งหมด");
  const location = useLocation(); // ✅ เช็ค path ปัจจุบัน

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container headerInner">
          <div className="brand">
            <span className="logoBox">F</span>
            <span className="brandText">oodly</span>
          </div>

          <nav className="nav">
            <NavItem to="/search" active={location.pathname.startsWith("/search")}>ค้นหา</NavItem>
            <NavItem to="/app" active={location.pathname === "/app"}>ร้านแนะนำ</NavItem>
            <NavItem to="/detail" active={location.pathname.startsWith("/detail")}>รายละเอียด</NavItem>
            <NavItem to="/map" active={location.pathname === "/map"}>แผนที่</NavItem>
          </nav>
        </div>
      </header>

      {/* Main (เดิม) */}
      <main className="main container">
        <h1 className="title">แนะนำร้านอาหาร</h1>

        {/* Filter */}
        <div className="filterRow">
          <label htmlFor="cat" className="filterLabel">ประเภทร้านอาหาร :</label>
          <select
            id="cat"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="ทั้งหมด">ทั้งหมด</option>
            <option value="ก๋วยเตี๋ยว">ก๋วยเตี๋ยว</option>
            <option value="อาหารอีสาน">อาหารอีสาน</option>
            <option value="อาหารตามสั่ง">อาหารตามสั่ง</option>
            <option value="อาหารเกาหลี">อาหารเกาหลี</option>
            <option value="อาหารญี่ปุ่น">อาหารญี่ปุ่น</option>
          </select>
        </div>

        <p style={{ marginBottom: "20px", color: "#444" }}>
          ประเภทที่เลือก: <strong>{category}</strong>
        </p>

        {/* Card */}
        <section className="card">
          <div className="cardLeft">
            <Row icon="🏪" textStrong="ร้าน ก๋วยเตี๋ยวเรือยายบั่น" />
            <Row icon="📍" text="หน้าม.เกษตร กำแพงแสน" />
            <Row icon="🚚" text={<span className="freeShip">ส่งฟรี</span>} />
            <button className="ctaBtn">ดูรายละเอียด</button>
          </div>

          <div className="cardRight">
            <div className="badge3d">3D</div>
            <div className="modelNote">#ใส่เป็นโมเดลร้านอาหาร</div>
          </div>
        </section>
      </main>
    </div>
  );
}

// ✅ NavItem ให้เป็นลิงก์ไปหน้าอื่นได้
function NavItem({ children, active, to = "#" }) {
  return (
    <Link to={to} className={`navItem ${active ? "active" : ""}`}>
      {children}
    </Link>
  );
}

function Row({ icon, text, textStrong }) {
  return (
    <div className="row">
      <span className="rowIcon">{icon}</span>
      {textStrong ? (
        <strong className="rowStrong">{textStrong}</strong>
      ) : (
        <span className="rowText">{text}</span>
      )}
    </div>
  );
}
