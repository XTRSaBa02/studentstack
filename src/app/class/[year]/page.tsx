'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { api } from '../../components/api';
import Link from 'next/link';

interface User {
  id: string;
  name: string;
  studentId: string;
  major: string;
}

const ClassMembersPage: React.FC = () => {
  const params = useParams();
  const enrollmentYear = params.year as string;
  const [members, setMembers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClassMembers = async () => {
      if (!enrollmentYear) return;

      setIsLoading(true);
      setError('');
      try {
        // **เรียก API: GET /class/{id}**
        const response = await api.get(`/class/${enrollmentYear}`);
        setMembers(response.data as User[]);
      } catch (err) {
        setError('ไม่สามารถดึงข้อมูลสมาชิกชั้นปีได้');
        console.error('Error fetching class members:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClassMembers();
  }, [enrollmentYear]);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="bg-white p-4 shadow-md mb-6 rounded-lg">
        <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm mb-2 block">
          &larr; กลับหน้าฟีดหลัก
        </Link>
        <h1 className="text-3xl font-bold text-gray-800">
          สมาชิกชั้นปี: <span className="text-blue-600">{enrollmentYear}</span>
        </h1>
        <p className="text-gray-500">
          รายชื่อนักศึกษาที่เข้าศึกษาในปีการศึกษา {enrollmentYear}
        </p>
      </header>

      {isLoading && (
        <div className="text-center p-8 text-lg">กำลังโหลดรายชื่อสมาชิก...</div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mx-auto max-w-4xl" role="alert">
          {error}
        </div>
      )}

      {!isLoading && !error && (
        <div className="mx-auto max-w-4xl bg-white p-6 rounded-lg shadow-xl">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {members.map((member) => (
              <li key={member.id} className="p-4 border rounded-lg shadow-sm hover:bg-gray-50 transition duration-150">
                <p className="text-lg font-semibold text-gray-800">{member.name}</p>
                <p className="text-sm text-gray-600">รหัสนักศึกษา: {member.studentId}</p>
                <p className="text-sm text-blue-500">สาขา: {member.major}</p>
              </li>
            ))}
          </ul>
          {members.length === 0 && (
            <p className="text-center text-gray-500 p-4">ไม่พบสมาชิกในชั้นปีนี้</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ClassMembersPage;