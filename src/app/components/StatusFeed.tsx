import React from 'react';
import StatusItem from './StatusItem';

interface Status {
  id: string;
  user: { id: string; name: string; };
  content: string;
  likes: number;
  isLiked: boolean;
  commentsCount: number;
  createdAt: string;
}

interface StatusFeedProps {
  statuses: Status[];
  fetchStatuses: () => Promise<void>;
  isLoggedIn: boolean;
}

const StatusFeed: React.FC<StatusFeedProps> = ({ statuses, fetchStatuses, isLoggedIn }) => {
  if (!isLoggedIn) {
    return <div className="p-8 text-center bg-white rounded-lg shadow-lg text-red-500">
      กรุณาเข้าสู่ระบบเพื่อดูฟีดสถานะ
    </div>;
  }

  if (statuses.length === 0) {
    return <div className="p-8 text-center bg-white rounded-lg shadow-lg text-gray-500">
      ยังไม่มีสถานะโพสต์ในขณะนี้
    </div>;
  }

  return (
    <div className="space-y-4">
      {statuses.map((status) => (
        <StatusItem 
          key={status.id} 
          status={status} 
          onUpdate={fetchStatuses} // ส่งฟังก์ชันรีเฟรชไปให้ StatusItem
        />
      ))}
    </div>
  );
};

export default StatusFeed;