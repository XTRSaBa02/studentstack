// components/StatusItem.tsx
'use client';

import React, { useState } from 'react';
import { api } from './api';

// *************************************************************
// ประกาศ Interface Status ที่นี่ เพื่อให้ StatusItemProps ใช้ได้
// *************************************************************
interface Status {
  id: string;
  user: { id: string; name: string; };
  content: string;
  likes: number;
  isLiked: boolean;
  commentsCount: number;
  createdAt: string;
}

interface StatusItemProps {
  status: Status; // ตอนนี้ TypeScript รู้จัก Status แล้ว
  onUpdate: () => void;
  isLoggedIn: boolean; // Prop สำหรับ Guest Mode
}

const StatusItem: React.FC<StatusItemProps> = ({ status, onUpdate, isLoggedIn }) => {
  const [commentContent, setCommentContent] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [showComments, setShowComments] = useState(false);

  // ฟังก์ชัน Like/Unlike (POST /like หรือ DELETE /like)
  const handleLikeToggle = async () => {
    if (!isLoggedIn) {
      alert("กรุณาเข้าสู่ระบบเพื่อกด Like");
      return;
    }
    try {
      if (status.isLiked) {
        await api.delete('/like', { data: { statusId: status.id } });
      } else {
        await api.post('/like', { statusId: status.id });
      }
      onUpdate();
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการจัดการ Like/Unlike');
      console.error('Error toggling like:', error);
    }
  };

  // ฟังก์ชันคอมเม้นท์สถานะ (POST /comment)
  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      alert("กรุณาเข้าสู่ระบบเพื่อคอมเม้นท์");
      return;
    }
    if (!commentContent.trim()) return;

    setIsCommenting(true);
    try {
      await api.post('/comment', { 
        statusId: status.id, 
        content: commentContent.trim() 
      });
      setCommentContent('');
      onUpdate();
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการโพสต์คอมเม้นท์');
      console.error('Error posting comment:', error);
    } finally {
      setIsCommenting(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border-t border-gray-100 mb-4">
      {/* ... ส่วนหัวโพสต์ ... */}
      <div className="flex items-center mb-3">
        <div className="font-bold text-lg text-blue-600">{status.user.name}</div>
        <div className="text-sm text-gray-500 ml-2">@{status.user.id}</div>
      </div>
      
      <p className="text-gray-700 mb-4 whitespace-pre-wrap">{status.content}</p>
      
      <div className="flex justify-between items-center text-sm text-gray-500 border-b pb-2 mb-2">
        <span>{status.likes} Likes</span>
        <span 
          className={`cursor-pointer ${isLoggedIn ? 'hover:text-blue-600' : 'cursor-not-allowed'}`}
          onClick={() => { if(isLoggedIn) setShowComments(!showComments); else alert("กรุณาเข้าสู่ระบบเพื่อดู/คอมเม้นท์"); }}
        >
          {status.commentsCount} Comments
        </span>
      </div>

      {/* Action Buttons: Like / Comment */}
      <div className="flex justify-around border-b pb-2 mb-3">
        
        {/* ปุ่ม LIKE */}
        <button 
          onClick={handleLikeToggle}
          disabled={!isLoggedIn} 
          className={`flex items-center space-x-1 p-2 rounded-full transition duration-150 ${
            !isLoggedIn 
              ? 'text-gray-400 cursor-not-allowed' 
              : status.isLiked ? 'text-red-500 hover:bg-red-100' : 'text-gray-500 hover:text-blue-500 hover:bg-gray-100'
          }`}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"> 
            <path d={status.isLiked ? "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3c3.08 0 5.5 2.42 5.5 5.5 0 3.78-3.4 6.86-8.55 11.54L12 21.35z" : "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3c3.08 0 5.5 2.42 5.5 5.5 0 3.78-3.4 6.86-8.55 11.54L12 21.35z"} />
          </svg>
          <span className="hidden sm:inline">{status.isLiked ? 'Unlike' : 'Like'}</span>
        </button>
        
        {/* ปุ่ม COMMENT */}
        <button 
          onClick={() => { if(isLoggedIn) setShowComments(!showComments); else alert("กรุณาเข้าสู่ระบบเพื่อคอมเม้นท์"); }}
          disabled={!isLoggedIn}
          className={`flex items-center space-x-1 p-2 rounded-full transition duration-150 ${
             !isLoggedIn ? 'text-gray-400 cursor-not-allowed' : 'text-gray-500 hover:text-blue-500 hover:bg-gray-100'
          }`}
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"> 
            <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/>
          </svg>
          <span className="hidden sm:inline">Comment</span>
        </button>
      </div>
      
      {/* Comment Section (แสดง/ซ่อนได้) */}
      {showComments && isLoggedIn && (
        <div className="pt-2">
          <h4 className="font-semibold mb-2 text-gray-700">แสดงความคิดเห็น</h4>
          
          <form onSubmit={handleComment} className="flex space-x-2 mb-4">
            <input
              type="text"
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="เขียนคอมเม้นท์..."
              className="flex-grow p-2 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
            <button
              type="submit"
              disabled={isCommenting || !commentContent.trim()}
              className={`px-4 py-2 rounded-lg text-white font-semibold transition duration-200 text-sm ${
                isCommenting || !commentContent.trim() ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {isCommenting ? 'ส่ง...' : 'ส่ง'}
            </button>
          </form>

          <div className="text-gray-500 text-sm italic p-2 bg-gray-50 rounded">
            * ฟังก์ชันแสดงรายการคอมเม้นท์จะถูกเพิ่มในภายหลัง
          </div>
        </div>
      )}
      
      {/* ข้อความเตือนสำหรับ Guest ที่พยายามเปิด Comment Section */}
      {showComments && !isLoggedIn && (
        <div className="pt-2 text-center text-red-500 bg-red-50 p-2 rounded-lg">
            กรุณาเข้าสู่ระบบเพื่อแสดงความคิดเห็น
        </div>
      )}
    </div>
  );
};

// *************************************************************
// ต้อง Export Status ด้วย เพื่อให้ไฟล์อื่น (เช่น page.tsx) นำไปใช้ได้
// *************************************************************
export { Status }; 
export default StatusItem;