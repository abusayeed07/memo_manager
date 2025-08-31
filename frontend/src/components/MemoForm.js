import React, { useState, useEffect } from 'react';

const MemoForm = ({ addMemo, editingMemo, updateMemo }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (editingMemo) {
      setTitle(editingMemo.title);
      setContent(editingMemo.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editingMemo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) return;

    const memo = { title, content };

    if (editingMemo) {
      updateMemo(editingMemo._id, memo);
    } else {
      addMemo(memo);
      setTitle('');
      setContent('');
    }
  };

  const handleCancel = () => {
    setEditingMemo(null);
    setTitle('');
    setContent('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-semibold mb-4">
        {editingMemo ? 'Edit Memo' : 'Add New Memo'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter memo title"
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="content" className="block text-gray-700 mb-2">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
            placeholder="Enter memo content"
          ></textarea>
        </div>
        
        <div className="flex justify-end space-x-2">
          {editingMemo && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          )}
          
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            {editingMemo ? 'Update Memo' : 'Add Memo'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MemoForm;