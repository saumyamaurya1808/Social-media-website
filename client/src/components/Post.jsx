import useAuth from '../hooks/useAuth';
import { followUser as followUserService, unfollowUser as unfollowUserService } from '../services/userService';
import { useState } from 'react';

export const Post = ({ post, onLike, onComment }) => {
  const { user: currentUser, updateCurrentUser } = useAuth();
  const [loadingFollow, setLoadingFollow] = useState(false);

  const isFollowing = Boolean(currentUser && (currentUser.following || []).some(id => id === post.author?._id || id === post.author?._id?.toString()));

  const toggleFollow = async () => {
    if (!currentUser) {
      window.location.href = '/login';
      return;
    }

    if (!post.author?._id) return;

    setLoadingFollow(true);
    try {
      if (isFollowing) {
        await unfollowUserService(post.author._id);
        updateCurrentUser({ following: (currentUser.following || []).filter(id => id !== post.author._id) });
      } else {
        await followUserService(post.author._id);
        updateCurrentUser({ following: [...(currentUser.following || []), post.author._id] });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingFollow(false);
    }
  };

  return (
    <>
      <div className="post-card">
        
        {/* Header */}
        <div className="post-header">
          <img
            src={
              post.author?.profilePicture ||
              'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22%3E%3Crect width=%2240%22 height=%2240%22 fill=%22%23ddd%22/%3E%3Cpath d=%22M20 10a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 16c-6.63 0-12 3.13-12 7v1h24v-1c0-3.87-5.37-7-12-7z%22 fill=%22999%22/%3E%3C/svg%3E'
            }
            alt={post.author?.username || 'User'}
            className="avatar"
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div>
              <p className="username">{post.author?.username || 'Unknown'}</p>
              <p className="date">{new Date(post.createdAt).toLocaleString()}</p>
            </div>

            {currentUser && currentUser._id !== post.author?._id && (
              <button className="follow-small" onClick={toggleFollow} disabled={loadingFollow}>
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <p className="content">{post.content || post.caption || 'No caption'}</p>

        {/* Image */}
        {post.image && (
          <img src={post.image} alt="Post" className="post-image" />
        )}

        {/* Video */}
        {post.video && (
          <video controls className="post-image">
            <source src={post.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}

        {/* Audio */}
        {post.song && (
          <audio controls className="post-audio">
            <source src={post.song} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        )}

        {/* Actions */}
        <div className="actions">
          <button onClick={onLike}>❤️ {post.likes?.length ?? 0}</button>
          <button onClick={onComment}>💬 {post.comments?.length ?? 0}</button>
          <button>📤 Share</button>
        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        .post-card {
          background: white;
          border-radius: 12px;
          padding: 15px;
          margin-bottom: 20px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
          transition: transform 0.2s ease;
        }

        .post-card:hover {
          transform: translateY(-3px);
        }

        .post-header {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
        }

        .avatar {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          object-fit: cover;
          margin-right: 10px;
        }

        .username {
          font-weight: 600;
          margin: 0;
        }

        .date {
          font-size: 12px;
          color: gray;
        }

        .content {
          margin: 10px 0;
          font-size: 15px;
          line-height: 1.4;
        }

        .post-image {
          width: 100%;
          border-radius: 10px;
          margin: 10px 0;
        }

        .actions {
          display: flex;
          justify-content: space-around;
          border-top: 1px solid #eee;
          padding-top: 10px;
          margin-top: 10px;
        }

        .actions button {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          color: #555;
          transition: 0.3s;
        }

        .actions button:hover {
          color: #2563eb;
          transform: scale(1.05);
        }

        .follow-small {
          background: #10b981;
          color: white;
          border: none;
          padding: 6px 10px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          font-size: 13px;
        }

        .follow-small[disabled] {
          opacity: 0.6;
          cursor: default;
        }

        @media (max-width: 600px) {
          .post-card {
            padding: 12px;
          }

          .content {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
};

export default Post;