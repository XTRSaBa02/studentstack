'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface UserProfile {
  _id: string;
  firstname: string;
  lastname: string;
  email: string;
  image?: string;
  role: string;
  type: string;
  education?: {
    major: string;
    enrollmentYear: string;
    studentId: string;
    schoolId: string;
  };
  token: string;
}

const HomePage: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // 1. ตรวจสอบสถานะการล็อกอิน (Token)
    const token = localStorage.getItem('jwt_token');
    const profileData = localStorage.getItem('user_profile');

    if (token && profileData) {
      try {
        const parsedProfile = JSON.parse(profileData) as UserProfile;
        setUserProfile(parsedProfile);
        setIsLoggedIn(true);
      } catch (e) {
        console.error("Failed to parse user profile:", e);
        // ถ้า parsing ล้มเหลว ให้ถือว่าไม่ล็อกอิน
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('user_profile');
        setIsLoggedIn(false);
      }
    } else {
      setIsLoggedIn(false);
      setUserProfile(null);
    }
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_profile');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="bg-white p-4 shadow-md mb-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">CIS Profile Viewer</h1>
          <nav className="space-x-4">
            {isLoggedIn ? (
                <>
                    <span className="text-gray-700">สวัสดี, {userProfile?.firstname}</span>
                    <button onClick={handleLogout} className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">ออกจากระบบ</button>
                </>
            ) : (
                <Link href="/login" className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">เข้าสู่ระบบ</Link>
            )}
          </nav>
        </div>
      </header>
      
      <main className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">
            {isLoggedIn ? 'ข้อมูลโปรไฟล์ของคุณ' : 'โหมด Guest'}
        </h2>

        {isLoggedIn && userProfile ? (
          <div className="bg-white p-8 rounded-xl shadow-2xl border-t-4 border-blue-600">
            <div className="flex items-center space-x-6">
              <img 
                src={userProfile.image || 'https://via.placeholder.com/150'} 
                alt="Profile Image" 
                className="w-24 h-24 object-cover rounded-full border-4 border-gray-200"
              />
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{userProfile.firstname} {userProfile.lastname}</h3>
                <p className="text-blue-600 text-xl font-medium">{userProfile.education?.major || userProfile.role}</p>
              </div>
            </div>
            
            <div className="mt-8 space-y-4 border-t pt-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-600">อีเมล:</span>
                <span className="text-gray-800">{userProfile.email}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-600">รหัสนักศึกษา:</span>
                <span className="text-gray-800">{userProfile.education?.studentId || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-600">ชั้นปี:</span>
                <span className="text-gray-800">{userProfile.education?.enrollmentYear || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-600">สถานะ (Role):</span>
                <span className="text-gray-800 capitalize">{userProfile.role}</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-100 border-l-4 border-yellow-500 text-sm text-yellow-800 rounded-lg">
                **Token (เพื่อการทดสอบ):** <p className="break-all mt-1">{userProfile.token}</p>
            </div>
          </div>
        ) : (

          <div className="bg-white p-10 rounded-xl shadow-lg text-center">
            <p className="text-xl text-gray-600 mb-4">คุณกำลังดูในโหมด Guest</p>
            <p className="text-gray-500 mb-6">กรุณาเข้าสู่ระบบเพื่อดูข้อมูลส่วนตัว</p>
            <Link href="/login" className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition">
              เข้าสู่ระบบ
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;