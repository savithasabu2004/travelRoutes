const express=require('express');
const router = express.Router();

// ---------- In-memory "database" ----------

let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],

  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],

  },
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

//   GET /api/posts?tag=japan&author=ravi

router.get("/api/posts", (req, res) => {
  const { tag, author } = req.query;
  let filteredPosts = posts;

  if (tag) {
    filteredPosts = filteredPosts.filter(post => post.tags.includes(tag));
  }

  if (author) {
    filteredPosts = filteredPosts.filter(post => post.author === author);
  }

  res.json(filteredPosts);
});


// GET one post
router.get("/api/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});


// POST create a post
router.post("/api/posts", (req, res) => {
  const { title, content, author, destination, tags } = req.body;
  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author,
    destination,
    tags: tags || [],
  };
  posts.push(newPost);
  res.status(201).json(newPost);
});


// PUT update a post
router.put("/api/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  const { title, content, author, destination, tags } = req.body;
  Object.assign(post, { title, content, author, destination, tags });
  res.json(post);
});


// DELETE a post
router.delete("/api/posts/:id", (req, res) => {
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) {
    return res.status(404).json({ error: "Post not found" });
  }
  posts.splice(postIndex, 1);
  res.json({ message: "Post deleted" });
});

module.exports = router;
