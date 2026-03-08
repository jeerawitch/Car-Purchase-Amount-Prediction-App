import { ChevronRight } from "lucide-react";

const CarCard = ({ car, featured = false }) => (
  <div
    className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 group hover:shadow-2xl border border-gray-100 ${featured ? "ring-2 ring-blue-500 ring-offset-2" : "hover:-translate-y-2"}`}
  >
    <div className="relative h-48 sm:h-56 overflow-hidden">
      <img
        src={car.image}
        alt={car.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {car.tag && (
        <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {car.tag}
        </div>
      )}
      <div className="absolute bottom-0 right-0 p-3">
        <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-blue-700 font-bold text-sm shadow-sm">
          ฿{car.price}
        </div>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-lg font-bold text-blue-900 mb-2">{car.name}</h3>
      <p className="text-gray-500 text-sm mb-4">{car.specs || car.type}</p>
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <span className="text-xs font-semibold text-gray-400">
          รายละเอียดเพิ่มเติม
        </span>
        <button className="text-blue-600 hover:text-blue-800 transition">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  </div>
);

export default CarCard;
