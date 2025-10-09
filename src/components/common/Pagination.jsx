// src/components/common/Pagination.jsx
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  // Tombol "Berikutnya" dinonaktifkan jika halaman saat ini adalah halaman terakhir
  // atau jika total halaman adalah 0 (hasil pencarian tidak ada)
  const isNextDisabled = currentPage === totalPages || totalPages === 0;

  return (
    <nav className="mt-8 flex justify-center items-center space-x-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-md bg-white text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Sebelumnya
      </button>

      <span className="text-gray-600">
        Halaman {currentPage} dari {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isNextDisabled}
        className="px-4 py-2 rounded-md bg-white text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Berikutnya
      </button>
    </nav>
  );
}
