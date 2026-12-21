"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="border border-[#4B83B2] text-[#4B83B2] hover:bg-[#4B83B2] hover:text-white font-semibold px-4 py-2 rounded-md transition-colors"
    >
      Print
    </button>
  );
}
