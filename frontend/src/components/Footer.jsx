import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-12">
      <div className="max-w-[1200px] mx-auto px-6 py-8 text-center">
        <div className="mb-4">
          <strong>CompanyName</strong>
        </div>
        <div className="text-sm text-gray-300">
          © {new Date().getFullYear()} CompanyName. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
