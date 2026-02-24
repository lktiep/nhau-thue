import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync } from "fs";

const DATA_FILE = "/tmp/nhau-thue-bookings.json";

function getBookings() {
  try {
    if (existsSync(DATA_FILE)) {
      return JSON.parse(readFileSync(DATA_FILE, "utf-8"));
    }
  } catch {}
  return [];
}

function saveBookings(bookings: any[]) {
  writeFileSync(DATA_FILE, JSON.stringify(bookings, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, package: pkg, event_desc, pro_name } = body;

    if (!name || !phone) {
      return NextResponse.json({ error: "Tên và số điện thoại là bắt buộc" }, { status: 400 });
    }

    const booking = {
      id: Date.now(),
      name,
      phone,
      package: pkg || "Chưa chọn",
      event_desc: event_desc || "",
      pro_name: pro_name || "",
      created_at: new Date().toISOString(),
      ip: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown",
      user_agent: req.headers.get("user-agent") || "unknown",
    };

    // Save to file
    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);

    // Send Telegram notification
    try {
      const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
      const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
      if (BOT_TOKEN && CHAT_ID) {
        const msg = `🍺 *BOOKING MỚI - NHẬU THUÊ!*\n\n👤 Tên: ${name}\n📞 SĐT: ${phone}\n📦 Gói: ${pkg || "Chưa chọn"}\n🎯 Cao thủ: ${pro_name || "Chưa chọn"}\n📝 Mô tả: ${event_desc || "Không có"}\n⏰ Thời gian: ${new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}`;
        
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: msg,
            parse_mode: "Markdown",
          }),
        });
      }
    } catch (e) {
      console.error("Telegram notification failed:", e);
    }

    return NextResponse.json({ success: true, booking });
  } catch (e) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  
  // Simple auth - chỉ Sếp mới xem được
  if (key !== "jackshrimp2026") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookings = getBookings();
  return NextResponse.json({ total: bookings.length, bookings });
}
