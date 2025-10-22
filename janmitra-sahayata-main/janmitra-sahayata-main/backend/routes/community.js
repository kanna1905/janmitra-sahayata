const express = require('express');
const Post = require('../models/Post');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Get posts
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, sort = 'newest' } = req.query;

    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const sortOptions = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      mostLiked: { 'likes': -1 },
      mostReplied: { 'replies': -1 }
    };

    const posts = await Post.find(filter)
      .populate('userId', 'name avatar')
      .sort(sortOptions[sort] || sortOptions.newest)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-__v');

    const total = await Post.countDocuments(filter);

    res.json({
      posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create post
router.post('/', optionalAuth, async (req, res) => {
  try {
    const postData = {
      ...req.body,
      userId: req.user ? req.user._id : null,
      isAnonymous: !req.user || req.body.isAnonymous
    };

    const post = new Post(postData);
    await post.save();

    await post.populate('userId', 'name avatar');

    res.status(201).json({
      message: 'Post created successfully',
      post
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get post by ID
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('userId', 'name avatar')
      .populate('replies.userId', 'name avatar');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Increment view count
    post.views += 1;
    await post.save();

    res.json({ post });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update post
router.put('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check ownership
    if (post.userId && post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('userId', 'name avatar');

    res.json({
      message: 'Post updated successfully',
      post: updatedPost
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete post
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check ownership
    if (post.userId && post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Like/Unlike post
router.post('/:id/like', optionalAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user ? req.user._id : req.ip; // Use IP for anonymous likes
    const existingLike = post.likes.find(like =>
      like.userId.toString() === userId.toString()
    );

    if (existingLike) {
      // Unlike
      post.likes = post.likes.filter(like =>
        like.userId.toString() !== userId.toString()
      );
    } else {
      // Like
      post.likes.push({ userId });
    }

    await post.save();

    res.json({
      message: existingLike ? 'Post unliked' : 'Post liked',
      likesCount: post.likes.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add reply to post
router.post('/:id/reply', optionalAuth, async (req, res) => {
  try {
    const { content, isAnonymous } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const reply = {
      userId: req.user ? req.user._id : null,
      content,
      isAnonymous: !req.user || isAnonymous
    };

    post.replies.push(reply);
    await post.save();

    await post.populate('replies.userId', 'name avatar');

    res.status(201).json({
      message: 'Reply added successfully',
      reply: post.replies[post.replies.length - 1]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Like/Unlike reply
router.post('/:postId/reply/:replyId/like', optionalAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const reply = post.replies.id(req.params.replyId);

    if (!reply) {
      return res.status(404).json({ message: 'Reply not found' });
    }

    const userId = req.user ? req.user._id : req.ip;
    const existingLike = reply.likes.find(like =>
      like.userId.toString() === userId.toString()
    );

    if (existingLike) {
      reply.likes = reply.likes.filter(like =>
        like.userId.toString() !== userId.toString()
      );
    } else {
      reply.likes.push({ userId });
    }

    await post.save();

    res.json({
      message: existingLike ? 'Reply unliked' : 'Reply liked',
      likesCount: reply.likes.length
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get categories
router.get('/categories/list', (req, res) => {
  const categories = [
    { value: 'general', label: 'General Discussion' },
    { value: 'legal_help', label: 'Legal Help' },
    { value: 'rights_violation', label: 'Rights Violation' },
    { value: 'government_services', label: 'Government Services' },
    { value: 'community_support', label: 'Community Support' },
    { value: 'education', label: 'Education' },
    { value: 'health', label: 'Health' },
    { value: 'employment', label: 'Employment' },
    { value: 'other', label: 'Other' }
  ];

  res.json({ categories });
});

module.exports = router;
