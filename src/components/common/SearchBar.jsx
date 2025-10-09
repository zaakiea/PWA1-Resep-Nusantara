// src/components/common/SearchBar.jsx
import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative mb-8">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Cari resep..."}
        className="w-full p-4 pl-12 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="text-gray-400" />
      </div>
    </div>
  );
}
