const Hero = () => (
  <section className="relative h-[500px] flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-blue-900">
      <img
        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200"
        alt="Hero Background"
        className="w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/60 to-transparent"></div>
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
      <div className="max-w-2xl animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          ขับเคลื่อนความฝัน <br />
          ด้วยรถที่ใช่สำหรับคุณ
        </h1>
        <p className="text-xl text-blue-100 mb-8 opacity-90">
          พบกับข้อเสนอสุดพิเศษสำหรับรถยนต์ทุกรุ่น ดอกเบี้ย 0% พร้อมประกันภัยชั้น
          1 ฟรี
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition shadow-xl">
            ดูรถแนะนำ
          </button>
          <button className="border-2 border-white/40 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition">
            ขอใบเสนอราคา
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
