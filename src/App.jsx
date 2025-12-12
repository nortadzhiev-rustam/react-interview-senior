import React, { useState, useCallback, useRef } from "react";

// Simulated async API calls
const likePost = async (postId) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  if (Math.random() < 0.15) throw new Error("Failed to like post");
  return { postId, liked: true };
};

const unlikePost = async (postId) => {
  await new Promise(resolve => setTimeout(resolve, 800));
  if (Math.random() < 0.15) throw new Error("Failed to unlike post");
  return { postId, liked: false };
};

const INITIAL_POSTS = [
  { id: 1, content: "Optimistic updates improve perceived performance!", likes: 5, liked: false },
  { id: 2, content: "Race conditions can cause subtle bugs in React apps.", likes: 12, liked: false },
  { id: 3, content: "Always handle async errors gracefully.", likes: 8, liked: true },
];

export default function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const pendingRequests = useRef(new Map());

  const handleLikeToggle = useCallback(async (postId) => {
    // Cancel pending request for this post if exists
    if (pendingRequests.current.has(postId)) {
      return; // Ignore if already processing
    }

    const post = posts.find(p => p.id === postId);
    if (!post) return;

    const isCurrentlyLiked = post.liked;
    const requestId = Date.now();
    pendingRequests.current.set(postId, requestId);

    // Optimistic update
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, liked: !isCurrentlyLiked, likes: p.likes + (isCurrentlyLiked ? -1 : 1) }
        : p
    ));
    setError("");
    setMessage("");

    try {
      const apiCall = isCurrentlyLiked ? unlikePost : likePost;
      await apiCall(postId);
      
      // Check if this is still the latest request
      if (pendingRequests.current.get(postId) !== requestId) {
        return; // Ignore stale request
      }

      // Success message
      setMessage(`Post ${isCurrentlyLiked ? "unliked" : "liked"} successfully!`);
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      // Check if this is still the latest request before rolling back
      if (pendingRequests.current.get(postId) !== requestId) {
        return; // Ignore stale request
      }

      // Rollback on error
      setPosts(prev => prev.map(p =>
        p.id === postId
          ? { ...p, liked: isCurrentlyLiked, likes: p.likes + (isCurrentlyLiked ? 1 : -1) }
          : p
      ));
      setError(`${err.message}. Please try again.`);
    } finally {
      // Only clear if this is still the latest request
      if (pendingRequests.current.get(postId) === requestId) {
        pendingRequests.current.delete(postId);
      }
    }
  }, [posts]);

  return (
    <div className="container">
      <h1>React Senior Task: Optimistic Updates</h1>
      
      {message && <div className="message" role="status" aria-live="polite">{message}</div>}
      {error && <div className="error" role="alert" aria-live="assertive">{error}</div>}

      <div>
        {posts.map(post => (
          <div key={post.id} className="post">
            <div className="post-header">
              <span>Post #{post.id}</span>
              <div>
                <button
                  className={`like-btn ${post.liked ? "liked" : ""}`}
                  onClick={() => handleLikeToggle(post.id)}
                  disabled={pendingRequests.current.has(post.id)}
                  aria-label={post.liked ? "Unlike post" : "Like post"}
                >
                  {post.liked ? "❤️ Liked" : "🤍 Like"} ({post.likes})
                </button>
              </div>
            </div>
            <div className="post-content">{post.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
