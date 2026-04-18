import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/posts';

function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', author: '', content: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError('Title and content are required.');
      return;
    }
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      navigate(`/post/${data._id}`);
    } catch {
      setError('Failed to create post. Is the server running?');
    }
  };

  return (
    <section className="create-post">
      <h1 className="page-title">Write a New Post</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} className="post-form">
        <label>Title
          <input name="title" value={form.title} onChange={handleChange} placeholder="Post title" />
        </label>
        <label>Author
          <input name="author" value={form.author} onChange={handleChange} placeholder="Your name (optional)" />
        </label>
        <label>Content
          <textarea name="content" value={form.content} onChange={handleChange} placeholder="Write your post..." rows={10} />
        </label>
        <button type="submit" className="submit-btn">Publish Post</button>
      </form>
    </section>
  );
}

export default CreatePost;
