"use client";

import { useState, useEffect } from "react";

interface Booking {
  id: number;
  name: string;
  phone: string;
  package: string;
  event_desc: string;
  pro_name: string;
  created_at: string;
  ip: string;
  user_agent: string;
}

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?key=${key}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data.bookings);
        setAuthenticated(true);
      } else {
        alert("Sai mật khẩu!");
      }
    } catch {
      alert("Lỗi kết nối!");
    }
    setLoading(false);
  };

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
        <div className="glass rounded-2xl p-8 max-w-md w-full text-center">
          <span className="text-6xl mb-4 block">🔐</span>
          <h1 className="text-2xl font-bold text-white mb-6">Admin Panel</h1>
          <input
            type="password"
            placeholder="Nhập mật khẩu..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchBookings()}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 mb-4"
          />
          <button
            onClick={fetchBookings}
            disabled={loading}
            className="w-full bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold py-3 rounded-full hover:scale-105 transition"
          >
            {loading ? "Đang tải..." : "Đăng nhập"}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">
              🍺 <span className="gradient-gold">Nhậu Thuê</span> — Admin
            </h1>
            <p className="text-gray-400 mt-1">Danh sách booking thực tế</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={fetchBookings}
              className="glass px-4 py-2 rounded-full text-sm text-gray-300 hover:text-white transition"
            >
              🔄 Refresh
            </button>
            <div className="glass px-4 py-2 rounded-full">
              <span className="text-gold-400 font-bold text-lg">{bookings.length}</span>
              <span className="text-gray-400 text-sm ml-1">bookings</span>
            </div>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <span className="text-6xl block mb-4">📭</span>
            <h2 className="text-xl font-bold text-white mb-2">Chưa có booking nào</h2>
            <p className="text-gray-400">Khi khách hàng bấm đặt lịch, dữ liệu sẽ hiện ở đây.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.slice().reverse().map((b) => (
              <div key={b.id} className="glass rounded-2xl p-6 hover:scale-[1.01] transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">{b.name}</h3>
                    <p className="text-gold-400 font-mono">{b.phone}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(b.created_at).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Gói:</span>
                    <p className="text-white">{b.package}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Cao thủ:</span>
                    <p className="text-white">{b.pro_name || "—"}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Mô tả:</span>
                    <p className="text-white">{b.event_desc || "—"}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5 flex gap-4 text-xs text-gray-600">
                  <span>IP: {b.ip}</span>
                  <span className="truncate max-w-[300px]">UA: {b.user_agent}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
