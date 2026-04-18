# Blog System

A full-stack blog application built with React.js, Express.js, MongoDB, and React Router.

## Features
- View all blog posts on the home page
- Read individual posts with dynamic routing via React Router
- Create new posts through a dedicated form page
- Delete posts
- Mobile-friendly layout with SEO-structured HTML
- Auto-generated slugs from post titles

## Project Structure
```
blog-app/
├── backend/
│   ├── models/Post.js
│   ├── routes/posts.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── PostCard.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── PostDetail.js
    │   │   └── CreatePost.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts (no content body) |
| GET | /api/posts/:id | Get single post with full content |
| POST | /api/posts | Create a new post |
| DELETE | /api/posts/:id | Delete a post |

## Tech Stack
- **Frontend:** React.js, React Router v6, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
