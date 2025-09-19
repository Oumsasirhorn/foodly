import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";          // หน้า "ร้านแนะนำ"
import Search from "./Search";    // หน้า "ค้นหา"


function Placeholder({ title }) {
  return <div style={{ padding: 24 }}><h1>{title}</h1><p>ใส่คอมโพเนนต์จริงของคุณได้ที่นี่</p></div>;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* อยากให้เข้าเว็บเจอหน้าไหนก่อน ปรับที่นี่ */}
        <Route path="/" element={<Navigate to="/search" replace />} />

        <Route path="/search" element={<Search />} />
        <Route path="/app" element={<App />} />
        {/* รายละเอียด อาจจะมีไอดีร้าน: /detail/:id */}
        

        {/* กัน 404 */}
        <Route path="*" element={<Placeholder title="ไม่พบหน้า (404)" />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
