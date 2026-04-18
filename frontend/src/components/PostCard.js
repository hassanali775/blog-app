import { Link } from 'react-router-dom';

function PostCard({ post }) {
  const date = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <article className="post-card">
      <h2 className="post-card-title">
        <Link to={`/post/${post._id}`}>{post.title}</Link>
      </h2>
      <p className="post-card-meta">By {post.author} · {date}</p>
    </article>
  );
}

export default PostCard;
