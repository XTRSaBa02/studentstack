'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    router.push('/login');
  };

  return (
    <div>
      {/* Hamburger Icon */}
      <button 
        className="text-gray-600 hover:text-blue-600 p-2 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
        </svg>
      </button>

      {/* Menu Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="fixed top-0 right-0 w-64 h-full bg-white shadow-xl p-4 transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()} // ป้องกันการปิดเมนูเมื่อคลิกในเมนู
          >
            <h3 className="text-xl font-bold mb-4 text-blue-600 border-b pb-2">เมนู</h3>
            <nav className="flex flex-col space-y-3">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-blue-600 p-2 rounded hover:bg-gray-100">
                หน้าฟีดหลัก
              </Link>
              <Link href="/class/2567" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-blue-600 p-2 rounded hover:bg-gray-100">
                สมาชิกชั้นปี (2567)
              </Link>
              <Link href="/profile" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-blue-600 p-2 rounded hover:bg-gray-100">
                โปรไฟล์
              </Link>
              <button onClick={handleLogout} className="text-left text-red-500 hover:text-red-700 p-2 rounded hover:bg-red-50">
                ออกจากระบบ
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;