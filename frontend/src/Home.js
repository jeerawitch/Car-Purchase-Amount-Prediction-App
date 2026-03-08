import { useState, useEffect } from "react";
import {
  User,
  DollarSign,
  CreditCard,
  Wallet,
  Send,
  Lock,
  Filter,
  Loader2,
  Users,
} from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CarCard from "./components/CarCard";
import SectionTitle from "./components/SectionTitle";
import Footer from "./components/Footer";
import { CARS } from "./data/cars";

const Home = () => {
  // Modal States
  const [formData, setFormData] = useState({
    gender: "",
    age: "",
    annualSalary: "",
    creditCardDebt: "",
    netWorth: "",
  });

  const [loading, setLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  // Lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ฟังก์ชันทำนายผล (เชื่อม API)
  const predict = async (e) => {
    e.preventDefault();

    // ตรวจสอบเลือกเพศ
    if (formData.gender === "") {
      setErrorMessage("กรุณาเลือกเพศ");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          f1: parseFloat(formData.gender), // ชาย 1, หญิง 0
          f2: parseFloat(formData.age) || 0,
          f3: parseFloat(formData.annualSalary) || 0,
          f4: parseFloat(formData.creditCardDebt) || 0,
          f5: parseFloat(formData.netWorth) || 0,
        }),
      });

      const data = await response.json();

      if (data.prediction !== undefined) {
        setPredictionResult(data.prediction);
        console.log("Prediction Result Saved:", data.prediction);
        setTimeout(() => setIsOpen(false), 1000);
      } else {
        setErrorMessage(data.error || "เกิดข้อผิดพลาดในการทำนาย");
      }
    } catch (error) {
      setErrorMessage("ไม่สามารถเชื่อมต่อกับ Server ได้ (localhost:8000)");
      console.error("Prediction error:", error);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white text-slate-700 placeholder:text-slate-400";
  const labelClasses = "block text-[12px] font-bold text-slate-600 mb-1 ml-0.5";
  const iconClasses =
    "absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 h-4 w-4";
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section 1: Recommended Cars */}
        <section className="mb-20">
          <SectionTitle
            title="รถแนะนำสำหรับคุณ"
            subtitle="รถยนต์สภาพดี ราคาพิเศษที่ทีมงานคัดเลือกมาเพื่อคุณโดยเฉพาะ"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(() => {
              // ฟังก์ชันช่วยดึงค่าตัวเลขจาก String
              const getNum = (p) => parseInt(p.replace(/[^0-9]/g, ""));

              // 1. ลองกรองรถที่อยู่ในงบ (เรียงแพงไปถูก)
              const affordable = CARS.filter(
                (car) => getNum(car.price) < predictionResult,
              )
                .sort((a, b) => getNum(b.price) - getNum(a.price))
                .slice(0, 3);

              // 2. เลือกข้อมูล: ถ้ามีรถในงบใช้ affordable, ถ้าไม่มีเลยให้ไปเอารถที่ถูกที่สุด 3 คันแรก
              const finalDisplay =
                affordable.length > 0
                  ? affordable
                  : [...CARS]
                      .sort((a, b) => getNum(a.price) - getNum(b.price))
                      .slice(0, 3);

              // 3. แสดงผลข้อมูลที่เลือกได้
              return finalDisplay.map((car) => (
                <CarCard key={car.id} car={car} featured={true} />
              ));
            })()}
          </div>
        </section>
        {/* Section 2: All Cars */}
        <section id="all-cars">
          <div className="flex items-center justify-between mb-10">
            <SectionTitle
              title="รถยนต์ทั้งหมด"
              subtitle="เลือกชมรถยนต์หลากหลายรุ่นในสต็อกของเรา"
            />
            <button className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition">
              <Filter size={18} />
              <span className="font-medium">ตัวกรอง</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARS.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="border-2 border-blue-600 text-blue-600 px-10 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all">
              ดูเพิ่มเติมทั้งหมด
            </button>
          </div>
        </section>
        {/* Call to Action */}
        <section className="mt-24 bg-blue-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">สนใจฝากขายรถของคุณ?</h2>
              <p className="text-blue-100 max-w-md opacity-90">
                ประเมินราคาฟรี ได้ราคาดี จบไว ภายใน 24 ชั่วโมง
                พร้อมบริการจัดไฟแนนซ์ครบวงจร
              </p>
            </div>
            <div className="flex gap-4">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition">
                ประเมินราคาทันที
              </button>
              <button className="bg-blue-800/50 text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition">
                โทรปรึกษา
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modal Overlay (Locked) */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="max-w-[340px] w-full bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-blue-600 px-6 py-4 text-white relative">
              <div className="relative z-10 flex items-center space-x-3">
                <div className="bg-white/20 p-1.5 rounded-lg">
                  <Lock className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-sm font-bold leading-tight">
                    กรอกข้อมูลการเงิน
                  </h1>
                  <p className="text-[10px] text-blue-100 opacity-80">
                    เพื่อประมวลผลการเข้าชมที่เหมาะสม
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={predict} className="p-5 space-y-3.5">
              <div className="grid grid-cols-1 gap-3.5">
                <div>
                  <label className={labelClasses}>เพศ</label>
                  <div className="relative flex items-center space-x-4 mt-1 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <Users className="text-blue-500 h-4 w-4 ml-1" />
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="1"
                        checked={formData.gender === "1"}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                        required
                      />
                      <span className="text-sm text-slate-600">ชาย</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        value="0"
                        checked={formData.gender === "0"}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm text-slate-600">หญิง</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className={labelClasses}>อายุ</label>
                  <div className="relative">
                    <User className={iconClasses} />
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="ระบุตัวเลข"
                      className={inputClasses}
                      required
                      min="1"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClasses}>รายได้ต่อปี</label>
                  <div className="relative">
                    <DollarSign className={iconClasses} />
                    <input
                      type="number"
                      name="annualSalary"
                      value={formData.annualSalary}
                      onChange={handleChange}
                      placeholder="เช่น 300000"
                      className={inputClasses}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClasses}>หนี้บัตรเครดิต</label>
                  <div className="relative">
                    <CreditCard className={iconClasses} />
                    <input
                      type="number"
                      name="creditCardDebt"
                      value={formData.creditCardDebt}
                      onChange={handleChange}
                      placeholder="ยอดค้างชำระ"
                      className={inputClasses}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClasses}>ทรัพย์สินสุทธิ</label>
                  <div className="relative">
                    <Wallet className={iconClasses} />
                    <input
                      type="number"
                      name="netWorth"
                      value={formData.netWorth}
                      onChange={handleChange}
                      placeholder="ทรัพย์สินลบหนี้สิน"
                      className={inputClasses}
                      required
                    />
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div className="p-2 text-[10px] bg-red-50 text-red-500 rounded-md border border-red-100">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-2 py-2.5 rounded-lg font-bold text-sm text-white transition-all flex items-center justify-center space-x-2 ${
                  loading
                    ? "bg-slate-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 active:scale-95"
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>กำลังประมวลผล...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>ยืนยันเพื่อชมเว็บไซต์</span>
                  </>
                )}
              </button>

              <p className="text-[9px] text-center text-slate-400 mt-2">
                *ข้อมูลด้านการเงินอ้างอิงตามพื้นฐานการเงินของคนในสหรัฐอเมริกา
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
