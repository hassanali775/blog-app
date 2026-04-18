import { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/posts';

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then((data) => { setPosts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Loading posts...</p>;
  if (posts.length === 0) return <p className="status">No posts yet. Be the first to write one!</p>;

  return (
    <section>
      <h1 className="page-title">Latest Posts</h1>
      <div className="post-grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default Home;
