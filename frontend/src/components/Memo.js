import React from 'react';

const Memo = ({ memo, setEditingMemo, deleteMemo }) => {
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-blue-700">{memo.title}</h3>
        <span className="text-sm text-gray-500">{formatDate(memo.createdAt)}</span>
      </div>
      
      <p className="text-gray-700 mb-4 whitespace-pre-wrap">{memo.content}</p>
      
      <div className="flex justify-end space-x-2">
        <button
          onClick={() => setEditingMemo(memo)}
          className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors text-sm"
        >
          Edit
        </button>
        
        <button
          onClick={() => deleteMemo(memo._id)}
          className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Memo;