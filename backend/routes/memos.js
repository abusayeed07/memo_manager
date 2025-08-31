const express = require('express');
const router = express.Router();
const Memo = require('../models/Memo');

// GET all memos
router.get('/', async (req, res) => {
  try {
    const memos = await Memo.find().sort({ createdAt: -1 });
    res.json(memos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST a new memo
router.post('/', async (req, res) => {
  const memo = new Memo({
    title: req.body.title,
    content: req.body.content
  });

  try {
    const newMemo = await memo.save();
    res.status(201).json(newMemo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT (update) a memo
router.put('/:id', async (req, res) => {
  try {
    const memo = await Memo.findById(req.params.id);
    if (!memo) {
      return res.status(404).json({ message: 'Memo not found' });
    }

    if (req.body.title != null) {
      memo.title = req.body.title;
    }

    if (req.body.content != null) {
      memo.content = req.body.content;
    }

    const updatedMemo = await memo.save();
    res.json(updatedMemo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a memo
router.delete('/:id', async (req, res) => {
  try {
    const memo = await Memo.findById(req.params.id);
    if (!memo) {
      return res.status(404).json({ message: 'Memo not found' });
    }

    await Memo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Memo deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;