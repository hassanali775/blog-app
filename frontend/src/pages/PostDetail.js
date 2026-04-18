import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/posts';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then((r) => r.json())
      .then((data) => { setPost(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    navigate('/');
  };

  if (loading) return <p className="status">Loading...</p>;
  if (!post) return <p className="status">Post not found. <Link to="/">Go home</Link></p>;

  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <article className="post-detail">
      <Link to="/" className="back-link">← Back to posts</Link>
      <h1 className="post-detail-title">{post.title}</h1>
      <p className="post-detail-meta">By {post.author} · {date}</p>
      <div className="post-detail-content">
        {post.content.split('\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <button className="delete-btn" onClick={handleDelete}>Delete Post</button>
    </article>
  );
}

export default PostDetail;
