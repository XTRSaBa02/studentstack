// app/login/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../components/api';
import Link from 'next/link';

const LOGIN_ENDPOINT = '/classroom/signin'; // กำหนด Endpoint ล็อกอิน

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // **เรียก API ตาม Endpoint ที่ระบุ**
      const response = await api.post(LOGIN_ENDPOINT, { email, password }); 
      
      // ดึงข้อมูลจาก response.data (ตามโครงสร้าง { data: { ... } })
      const userData = response.data.data;
      
      if (!userData || !userData.token) {
          throw new Error("Login failed: Token not found in response.");
      }

      // 1. จัดเก็บ JWT Token 
      localStorage.setItem('jwt_token', userData.token); 
      
      // 2. จัดเก็บข้อมูลผู้ใช้ (stringify ก่อนเก็บ)
      localStorage.setItem('user_profile', JSON.stringify(userData)); 
      
      alert(`เข้าสู่ระบบสำเร็จ! ยินดีต้อนรับ ${userData.firstname}`);
      router.push('/'); // ไปยังหน้าหลักเพื่อแสดง Profile
      
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
      setError(errorMessage);
      console.error('Sign-in failed:', err);
    } finally {
      setIsLoading(false);
    }
  };
  
  // ฟังก์ชันสำหรับการเข้าสู่ระบบในฐานะ Guest
  const handleGuestEntry = () => {
    localStorage.removeItem('jwt_token'); 
    localStorage.removeItem('user_profile');
    alert('เข้าสู่ระบบในฐานะ Guest (ไม่สามารถดูโปรไฟล์ได้)');
    router.push('/'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">
          เข้าสู่ระบบ (KKU CIS)
        </h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" role="alert">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSignIn}>
          {/* ฟิลด์ EMAIL */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              อีเมล (Email)
            </label>
            <input
              id="email"
              name="email"
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          {/* ฟิลด์ Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              รหัสผ่าน (Password)
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
              isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
            }`}
          >
            {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>
        
        <div className="mt-6">
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">
                        หรือ
                    </span>
                </div>
            </div>
            <button
                type="button"
                onClick={handleGuestEntry}
                className="mt-4 w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
            >
                ดูข้อมูลโดยไม่ต้องสมัครสมาชิก (Guest Mode)
            </button>
        </div>
        
        <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              ยังไม่มีบัญชี? 
              <Link href="/signup" className="font-medium text-green-600 hover:text-green-500 ml-1">
                ลงทะเบียนที่นี่
              </Link>
            </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;