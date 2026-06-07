import { useEffect } from 'react';
import usePosts from '../hooks/usePosts';
import * as postService from '../services/postService';
import Loading from '../components/Loading';
import Error from '../components/Error';
import Post from '../components/Post';

export const Feed = () => {
  const { posts, loading, error, fetchPosts } = usePosts(5000); // poll every 5s

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleLike = async (postId) => {
    try {
      await postService.likePost(postId);
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="feed-container">
        <h1 className="feed-title">Feed</h1>

        {loading && <Loading />}
        {error && <Error message={error} />}

        {!loading && !error && posts.length === 0 && (
          <p className="no-post">No posts yet</p>
        )}

        {!loading && !error && posts.map((post) => (
          <Post
            key={post._id}
            post={post}
            onLike={() => handleLike(post._id)}
          />
        ))}
      </div>

      {/* Internal CSS */}
      <style>{`
        .feed-container {
          max-width: 600px;
          margin: auto;
          padding: 20px;
        }

        .feed-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .no-post {
          color: gray;
          text-align: center;
        }

        .post-card {
          background: white;
          padding: 15px;
          margin-bottom: 15px;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .post-header {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
        }

        .post-media {
          width: 100%;
          border-radius: 12px;
          margin: 12px 0;
        }

        .post-audio {
          width: 100%;
          margin: 12px 0;
        }

        .avatar {
          width: 40px;
          height: 40px;
          background: #3b82f6;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          margin-right: 10px;
        }

        .username {
          font-weight: 600;
        }

        .post-content {
          margin: 10px 0;
          font-size: 16px;
        }

        .post-actions {
          display: flex;
          gap: 15px;
        }

        .post-actions button {
          border: none;
          background: none;
          cursor: pointer;
        }

        .post-actions button:hover {
          color: #2563eb;
        }

        @media (max-width: 600px) {
          .feed-container {
            padding: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default Feed;
