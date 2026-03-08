import {
  Car,
  Phone,
  MapPin,
  Mail,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  <footer className="bg-blue-950 text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Branding */}
        <div>
          <div className="flex items-center space-x-2 mb-6">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Car size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              BLUE<span className="text-blue-500">DRIVE</span>
            </span>
          </div>
          <p className="text-blue-200/60 leading-relaxed mb-6">
            เรามุ่งมั่นที่จะมอบประสบการณ์ที่ดีที่สุดในการซื้อ-ขายรถยนต์
            ด้วยคุณภาพที่เชื่อถือได้และบริการที่เป็นกันเอง
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-white/5 rounded-lg hover:bg-blue-600 transition text-blue-200 hover:text-white"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 rounded-lg hover:bg-blue-600 transition text-blue-200 hover:text-white"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="p-2 bg-white/5 rounded-lg hover:bg-blue-600 transition text-blue-200 hover:text-white"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">
            เมนูหลัก
          </h4>
          <ul className="space-y-4 text-blue-200/70">
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                รถยนต์ทั้งหมด
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                โปรโมชั่นประจำเดือน
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                ฝากขายรถยนต์
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                คำนวณค่างวด
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                บทความเกี่ยวกับรถยนต์
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">
            ช่วยเหลือ
          </h4>
          <ul className="space-y-4 text-blue-200/70">
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                เงื่อนไขการรับประกัน
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                นโยบายความเป็นส่วนตัว
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                คำถามที่พบบ่อย (FAQ)
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white hover:translate-x-1 inline-block transition"
              >
                แผนที่สาขา
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">
            ติดต่อเรา
          </h4>
          <ul className="space-y-4 text-blue-200/70">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="text-blue-500 shrink-0 mt-1" />
              <span>
                123 ถนนสุขุมวิท, แขวงคลองเตย, เขตคลองเตย, กรุงเทพมหานคร 10110
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={20} className="text-blue-500 shrink-0" />
              <span>02-123-4567, 081-234-5678</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={20} className="text-blue-500 shrink-0" />
              <span>contact@bluedrive.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 text-center text-blue-200/40 text-sm">
        <p>
          &copy; {new Date().getFullYear()} BlueDrive Co., Ltd. All Rights
          Reserved.
        </p>
      </div>
    </div>
  </footer>;
};

export default Footer;
