import { ChevronRight } from "lucide-react";

const SectionTitle = ({ title, subtitle, linkText }) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
    <div>
      <h2 className="text-3xl font-bold text-blue-900 mb-2">{title}</h2>
      <div className="h-1.5 w-20 bg-blue-600 rounded-full mb-3"></div>
      <p className="text-gray-500">{subtitle}</p>
    </div>
    {linkText && (
      <a
        href="#"
        className="text-blue-600 font-semibold flex items-center hover:underline group"
      >
        {linkText}{" "}
        <ChevronRight
          size={18}
          className="ml-1 group-hover:translate-x-1 transition"
        />
      </a>
    )}
  </div>
);

export default SectionTitle;
