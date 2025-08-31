import React from 'react';
import Memo from './Memo';

const MemoList = ({ memos, setEditingMemo, deleteMemo }) => {
  if (memos.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-gray-500">No memos yet. Add your first memo!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Your Memos</h2>
      
      <div className="space-y-4">
        {memos.map(memo => (
          <Memo 
            key={memo._id} 
            memo={memo} 
            setEditingMemo={setEditingMemo} 
            deleteMemo={deleteMemo} 
          />
        ))}
      </div>
    </div>
  );
};

export default MemoList;