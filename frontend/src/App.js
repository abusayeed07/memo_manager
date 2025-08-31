import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MemoList from './components/MemoList';
import MemoForm from './components/MemoForm';

const API_BASE_URL = 'http://localhost:5000/memos';

function App() {
  const [memos, setMemos] = useState([]);
  const [editingMemo, setEditingMemo] = useState(null);

  useEffect(() => {
    fetchMemos();
  }, []);

  const fetchMemos = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setMemos(response.data);
    } catch (error) {
      console.error('Error fetching memos:', error);
    }
  };

  const addMemo = async (memo) => {
    try {
      const response = await axios.post(API_BASE_URL, memo);
      setMemos([response.data, ...memos]);
    } catch (error) {
      console.error('Error adding memo:', error);
    }
  };

  const updateMemo = async (id, updatedMemo) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, updatedMemo);
      setMemos(memos.map(memo => memo._id === id ? response.data : memo));
      setEditingMemo(null);
    } catch (error) {
      console.error('Error updating memo:', error);
    }
  };

  const deleteMemo = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setMemos(memos.filter(memo => memo._id !== id));
    } catch (error) {
      console.error('Error deleting memo:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Memo Manager
        </h1>
        
        <MemoForm 
          addMemo={addMemo} 
          editingMemo={editingMemo} 
          updateMemo={updateMemo} 
        />
        
        <MemoList 
          memos={memos} 
          setEditingMemo={setEditingMemo} 
          deleteMemo={deleteMemo} 
        />
      </div>
    </div>
  );
}

export default App;