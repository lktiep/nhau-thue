"use client";

import { useState } from "react";

const PROS = [
  {
    emoji: "🍺",
    name: "Trần Đại Nghĩa",
    title: "Huyền Thoại Bia",
    desc: "20 năm kinh nghiệm chiến trường nhậu. Từng hạ gục 50 lon bia trong 1 trận.",
    rating: 4.9,
    battles: 1247,
    price: "500K",
    tags: ["Bia", "Rượu vang", "Cocktail"],
    level: "Đại Cao Thủ",
    available: true,
  },
  {
    emoji: "🥃",
    name: "Nguyễn Bá Đạo",
    title: "Tửu Thần",
    desc: "Chuyên gia rượu mạnh. Uống whisky như nước lọc. Đối thủ khiếp sợ.",
    rating: 4.8,
    battles: 983,
    price: "800K",
    tags: ["Whisky", "Vodka", "Rượu mạnh"],
    level: "Tửu Tiên",
    available: true,
  },
  {
    emoji: "🍷",
    name: "Lê Thị Hương",
    title: "Nữ Hoàng Rượu Vang",
    desc: "Thanh lịch nhưng cực kỳ bền. Chuyên tiếp khách VIP, ngoại giao cấp cao.",
    rating: 5.0,
    battles: 756,
    price: "1.2M",
    tags: ["Rượu vang", "Fine dining", "VIP"],
    level: "Tửu Hậu",
    available: false,
  },
  {
    emoji: "🍻",
    name: "Phạm Văn Hùng",
    title: "Bình Dân Vương",
    desc: "Gần gũi, vui vẻ, ai cũng mến. Chuyên nhậu bình dân, lẩu, nướng.",
    rating: 4.7,
    battles: 2103,
    price: "300K",
    tags: ["Bia hơi", "Nhậu bình dân", "Karaoke"],
    level: "Cao Thủ",
    available: true,
  },
  {
    emoji: "🥂",
    name: "Đỗ Hoàng Long",
    title: "Gentleman Nhậu",
    desc: "Phong cách lịch lãm, nói chuyện có duyên. Lý tưởng cho tiệc doanh nhân.",
    rating: 4.9,
    battles: 634,
    price: "1.5M",
    tags: ["Business dinner", "Champagne", "Networking"],
    level: "Đại Cao Thủ",
    available: true,
  },
  {
    emoji: "🫗",
    name: "Võ Anh Tuấn",
    title: "Thần Đồng Nhậu",
    desc: "Trẻ tuổi nhưng đô cực khủng. Uống không biết say. Gen Z hàng đầu.",
    rating: 4.6,
    battles: 421,
    price: "400K",
    tags: ["Bia craft", "Bar hopping", "Club"],
    level: "Cao Thủ",
    available: true,
  },
];

const STEPS = [
  { icon: "📱", title: "Đặt lịch", desc: "Chọn thời gian, địa điểm, loại tiệc" },
  { icon: "🎯", title: "Chọn cao thủ", desc: "Xem profile, rating, chuyên môn" },
  { icon: "🤝", title: "Gặp mặt", desc: "Cao thủ có mặt đúng giờ, sẵn sàng chiến" },
  { icon: "🏆", title: "Chiến thắng", desc: "Bạn ngồi nhìn, cao thủ uống thay bạn" },
];

const STATS = [
  { value: "5,000+", label: "Trận nhậu thành công" },
  { value: "500+", label: "Cao thủ toàn quốc" },
  { value: "63", label: "Tỉnh thành phủ sóng" },
  { value: "99.2%", label: "Khách hài lòng" },
];

const TESTIMONIALS = [
  {
    name: "Anh Minh - CEO",
    text: "Đối tác Hàn Quốc ép uống, tôi book 1 cao thủ đi cùng. Kết quả: đối tác say, hợp đồng ký xong, tôi vẫn tỉnh táo. 10/10!",
    rating: 5,
  },
  {
    name: "Chị Lan - Manager",
    text: "Sếp bắt đi nhậu tiếp khách mà mình bầu bí. Book 1 chị uống thay, sếp vui, khách vui, mình an toàn. Cảm ơn Nhậu Thuê!",
    rating: 5,
  },
  {
    name: "Anh Đức - Sales",
    text: "Tháng nào cũng book. Chi phí rẻ hơn nhiều so với việc say xỉn rồi nghỉ làm hôm sau. ROI cực cao!",
    rating: 5,
  },
];

const PACKAGES = [
  {
    name: "Bình Dân",
    price: "300K",
    unit: "/trận",
    features: ["1 cao thủ cấp Chiến Binh", "Bia, rượu nhẹ", "Tối đa 3 tiếng", "Hỗ trợ chat 24/7"],
    popular: false,
    color: "from-zinc-700 to-zinc-800",
  },
  {
    name: "VIP",
    price: "800K",
    unit: "/trận",
    features: ["1 cao thủ cấp Đại Cao Thủ", "Mọi loại đồ uống", "Không giới hạn thời gian", "Đưa đón + chăm sóc sau nhậu", "Bảo hiểm sức khỏe"],
    popular: true,
    color: "from-gold-600 to-gold-400",
  },
  {
    name: "Hoàng Đế",
    price: "2M",
    unit: "/trận",
    features: ["Team 3 cao thủ hạng Tửu Tiên", "Unlimited mọi thể loại", "Xe đưa rước Limousine", "Phục vụ cá nhân riêng", "Bảo hiểm + detox sau nhậu", "Livestream chiến tích (tuỳ chọn)"],
    popular: false,
    color: "from-purple-900 to-purple-700",
  },
];

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [selectedPro, setSelectedPro] = useState<typeof PROS[0] | null>(null);
  const [formData, setFormData] = useState({ name: "", phone: "", package: "", event_desc: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleBooking = async () => {
    if (!formData.name || !formData.phone) {
      alert("Vui lòng nhập tên và số điện thoại!");
      return;
    }
    setSubmitting(true);
    try {
      await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, pro_name: selectedPro?.name || "" }),
      });
      setSubmitted(true);
      setTimeout(() => {
        setShowModal(false);
        setSelectedPro(null);
        setSubmitted(false);
        setFormData({ name: "", phone: "", package: "", event_desc: "" });
      }, 2000);
    } catch {
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    }
    setSubmitting(false);
  };

  return (
    <main className="gradient-bg min-h-screen overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🍺</span>
            <span className="text-xl font-bold gradient-gold">NHẬU THUÊ</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <a href="#how" className="hover:text-gold-400 transition">Cách hoạt động</a>
            <a href="#pros" className="hover:text-gold-400 transition">Cao thủ</a>
            <a href="#pricing" className="hover:text-gold-400 transition">Bảng giá</a>
            <a href="#reviews" className="hover:text-gold-400 transition">Đánh giá</a>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold px-5 py-2 rounded-full hover:scale-105 transition text-sm"
          >
            📞 Đặt ngay
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-400/3 rounded-full blur-3xl" />
        </div>

        <div className="relative text-center max-w-5xl mx-auto">
          <div className="slide-up mb-6">
            <span className="inline-block glass px-4 py-2 rounded-full text-sm text-gold-400">
              🏆 Nền tảng #1 Việt Nam • 5,000+ trận thành công
            </span>
          </div>

          <h1 className="slide-up slide-up-delay-1 text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="gradient-gold">NHẬU THUÊ</span>
            <br />
            <span className="text-white text-3xl md:text-5xl lg:text-6xl font-light">
              Mượn người đô cao, nhậu dùm bạn
            </span>
          </h1>

          <p className="slide-up slide-up-delay-2 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Như book Grab nhưng thay vì lái xe — họ <span className="text-gold-400 font-semibold">uống thay bạn</span>.
            Tiệc công ty, tiếp khách, đối tác ép rượu? Để cao thủ xử lý!
          </p>

          <div className="slide-up slide-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="pulse-gold bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold px-8 py-4 rounded-full text-lg hover:scale-105 transition"
            >
              🍺 Book Cao Thủ Ngay
            </button>
            <a
              href="#how"
              className="glass px-8 py-4 rounded-full text-lg hover:scale-105 transition text-gray-300 hover:text-white"
            >
              Xem cách hoạt động →
            </a>
          </div>

          <div className="mt-16 float">
            <span className="text-8xl md:text-9xl">🍻</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-6 text-center beer-glow">
              <div className="text-3xl md:text-4xl font-black gradient-gold">{stat.value}</div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            Cách <span className="gradient-gold">Hoạt Động</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">Đơn giản như đặt Grab — nhưng thay vì đi, họ uống!</p>

          <div className="grid md:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.title} className="glass rounded-2xl p-6 text-center relative group hover:scale-105 transition">
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 text-gold-400 text-2xl">→</div>
                )}
                <div className="text-5xl mb-4">{step.icon}</div>
                <div className="text-sm text-gold-400 font-bold mb-1">Bước {i + 1}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pros */}
      <section id="pros" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            Đội Ngũ <span className="gradient-gold">Cao Thủ</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">Những chiến binh đã được kiểm chứng qua hàng nghìn trận chiến</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROS.map((pro) => (
              <div
                key={pro.name}
                className="glass rounded-2xl p-6 hover:scale-[1.02] transition cursor-pointer group"
                onClick={() => { setSelectedPro(pro); setShowModal(true); }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{pro.emoji}</span>
                    <div>
                      <h3 className="font-bold text-lg">{pro.name}</h3>
                      <p className="text-gold-400 text-sm font-medium">{pro.title}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${pro.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {pro.available ? '🟢 Sẵn sàng' : '🔴 Đang chiến'}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mb-4">{pro.desc}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {pro.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-gold-400/10 text-gold-400 px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span>⭐ {pro.rating}</span>
                    <span>⚔️ {pro.battles} trận</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">từ </span>
                    <span className="text-xl font-black gradient-gold">{pro.price}</span>
                  </div>
                </div>

                <div className="mt-3 text-center">
                  <span className="text-xs bg-gold-400/10 text-gold-400 px-3 py-1 rounded-full">🏅 {pro.level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
            <span className="gradient-gold">Bảng Giá</span>
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">Đầu tư nhỏ — giữ sức khỏe lớn</p>

          <div className="grid md:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative glass rounded-2xl p-8 hover:scale-[1.02] transition ${pkg.popular ? 'ring-2 ring-gold-400 beer-glow' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-gold-500 to-gold-400 text-black text-xs font-bold px-4 py-1 rounded-full">
                      🔥 PHỔ BIẾN NHẤT
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-black gradient-gold">{pkg.price}</span>
                  <span className="text-gray-500 text-sm">{pkg.unit}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="text-gold-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setShowModal(true)}
                  className={`w-full py-3 rounded-full font-bold transition hover:scale-105 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-black'
                      : 'glass text-white hover:text-gold-400'
                  }`}
                >
                  Chọn gói này
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12">
            Khách Hàng <span className="gradient-gold">Nói Gì</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="text-gold-400 font-bold text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto glass rounded-3xl p-12 text-center beer-glow">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Sẵn sàng <span className="gradient-gold">chiến</span> chưa?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Đừng để gan của bạn hy sinh vô nghĩa. Để cao thủ xử lý!
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="pulse-gold bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold px-10 py-4 rounded-full text-xl hover:scale-105 transition"
          >
            🍺 Book Ngay — Miễn Phí Tư Vấn
          </button>
          <p className="text-gray-500 text-sm mt-4">Hotline: 1900-NHAU-THUE (1900-6428-8483)</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍺</span>
            <span className="font-bold gradient-gold">NHẬU THUÊ</span>
          </div>
          <p className="text-gray-500 text-sm text-center">
            © 2026 Nhậu Thuê — Uống có trách nhiệm. Không khuyến khích lạm dụng rượu bia.
          </p>
          <div className="flex gap-4 text-gray-500 text-sm">
            <a href="#" className="hover:text-gold-400">Điều khoản</a>
            <a href="#" className="hover:text-gold-400">Chính sách</a>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => { setShowModal(false); setSelectedPro(null); }}>
          <div className="glass rounded-3xl p-8 max-w-md w-full beer-glow" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-6">
              <span className="text-6xl">🍺</span>
              <h3 className="text-2xl font-black mt-4 gradient-gold">
                {selectedPro ? `Book ${selectedPro.name}` : 'Đặt Nhậu Thuê'}
              </h3>
              {selectedPro && <p className="text-gold-400 text-sm">{selectedPro.title} • từ {selectedPro.price}</p>}
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Tên của bạn"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
              />
              <input
                type="tel"
                placeholder="Số điện thoại"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
              />
              <select 
                value={formData.package}
                onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-gray-400 focus:outline-none focus:border-gold-400 [&>option]:bg-zinc-900"
              >
                <option value="">Chọn gói dịch vụ</option>
                <option value="Bình Dân — 300K">Bình Dân — 300K/trận</option>
                <option value="VIP — 800K">VIP — 800K/trận</option>
                <option value="Hoàng Đế — 2M">Hoàng Đế — 2M/trận</option>
              </select>
              <textarea
                placeholder="Mô tả sự kiện (tiệc công ty, tiếp khách, ...)"
                rows={3}
                value={formData.event_desc}
                onChange={(e) => setFormData({ ...formData, event_desc: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 resize-none"
              />
            </div>

            {submitted ? (
              <div className="mt-6 text-center">
                <span className="text-5xl block mb-2">🎉</span>
                <p className="text-gold-400 font-bold">Đặt lịch thành công! Chúng tôi sẽ gọi lại trong 5 phút!</p>
              </div>
            ) : (
              <>
                <button
                  onClick={handleBooking}
                  disabled={submitting}
                  className="w-full mt-6 bg-gradient-to-r from-gold-500 to-gold-400 text-black font-bold py-3 rounded-full hover:scale-105 transition disabled:opacity-50"
                >
                  {submitting ? "⏳ Đang gửi..." : "🍻 Xác Nhận Đặt Lịch"}
                </button>
                <button
                  onClick={() => { setShowModal(false); setSelectedPro(null); }}
                  className="w-full mt-2 text-gray-500 text-sm hover:text-white transition"
                >
                  Hủy
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
