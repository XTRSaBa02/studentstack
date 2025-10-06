'use client';

import React, { useState } from 'react';

interface StatusPostFormProps {
  onPost: (content: string) => Promise<void>;
}

const StatusPostForm: React.FC<StatusPostFormProps> = ({ onPost }) => {
  const [content, setContent] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsPosting(true);
    try {
      await onPost(content.trim()); // เรียกใช้ฟังก์ชันจาก page.tsx
      setContent(''); // ล้างฟอร์ม
    } catch (error) {
      // จัดการ Error ที่เกิดจากการโพสต์ (Error handled in page.tsx)
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg mb-6">
      <h3 className="text-xl font-semibold mb-3 text-gray-800">โพสต์สถานะใหม่</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          placeholder="คุณกำลังคิดอะไรอยู่?"
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-none mb-3"
          required
        ></textarea>
        <button
          type="submit"
          disabled={isPosting || !content.trim()}
          className={`w-full py-2 rounded-lg text-white font-semibold transition duration-200 ${
            isPosting || !content.trim() ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isPosting ? 'กำลังโพสต์...' : 'โพสต์'}
        </button>
      </form>
    </div>
  );
};

export default StatusPostForm;