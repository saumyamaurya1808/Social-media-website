import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import usePosts from '../hooks/usePosts';
import Loading from '../components/Loading';
import Error from '../components/Error';
import useAuth from '../hooks/useAuth';
import { followUser as followUserService, unfollowUser as unfollowUserService } from '../services/userService';

const Explore = () => {
  const { posts, loading, error, fetchPosts } = usePosts();
  const { user: currentUser, updateCurrentUser } = useAuth();
  const [followLoading, setFollowLoading] = useState({});

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const authorsById = posts.reduce((map, post) => {
    const author = post.author;
    const authorId = author?._id?.toString();
    if (!authorId) return map;

    if (!map.has(authorId)) {
      map.set(authorId, { author, postsCount: 0 });
    }
    const current = map.get(authorId);
    current.postsCount += 1;
    return map;
  }, new Map());

  const authors = Array.from(authorsById.values());

  return (
    <>
      <div className="explore-container">
        <h1 className="explore-title">✨ Explore</h1>

        {loading && <Loading />}
        {error && <Error message={error} />}

        {!loading && !error && authors.length === 0 && (
          <p>No creators available yet.</p>
        )}

        {!loading && !error && (
          <div className="grid">
            {authors.map(({ author, postsCount }, index) => {
              const authorId = author._id;
              const isFollowing = Boolean(currentUser && (currentUser.following || []).some(id => id === authorId || id === authorId?.toString()));

              const toggleFollow = async () => {
                if (!currentUser) {
                  window.location.href = '/login';
                  return;
                }

                setFollowLoading((s) => ({ ...s, [authorId]: true }));
                try {
                  if (isFollowing) {
                    await unfollowUserService(authorId);
                    updateCurrentUser({ following: (currentUser.following || []).filter(id => id !== authorId) });
                  } else {
                    await followUserService(authorId);
                    updateCurrentUser({ following: [...(currentUser.following || []), authorId] });
                  }
                } catch (err) {
                  console.error(err);
                } finally {
                  setFollowLoading((s) => ({ ...s, [authorId]: false }));
                }
              };

              return (
                <div
                  key={authorId}
                  className="card"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <Link to={`/profile/${authorId}`} className="author-link">
                        <h2 style={{ margin: 0 }}>{author.username || 'Unknown'}</h2>
                      </Link>
                      <p style={{ margin: '6px 0 0', opacity: 0.9 }}>{postsCount} post{postsCount === 1 ? '' : 's'}</p>
                    </div>
                    {currentUser && currentUser._id !== authorId && (
                      <button onClick={toggleFollow} disabled={followLoading[authorId]} style={{ background: '#10b981', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>
                        {isFollowing ? 'Unfollow' : 'Follow'}
                      </button>
                    )}
                  </div>

                  <div style={{ marginTop: 10 }}>
                    <Link to={`/profile/${authorId}`} className="view-profile">
                      View profile
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Internal CSS */}
      <style>{`
        .explore-container {
          max-width: 600px;
          margin: auto;
          padding: 20px;
        }

        .explore-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 20px;
          text-align: center;
          color: #2563eb;
          animation: fadeIn 0.8s ease-in-out;
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 15px;
        }

        .card {
          background: linear-gradient(135deg, #3b82f6, #6366f1);
          color: white;
          padding: 18px;
          border-radius: 12px;
          cursor: default;
          transform: translateY(20px);
          opacity: 0;
          animation: slideUp 0.5s forwards;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        .card h2 {
          margin-bottom: 8px;
          font-size: 18px;
        }

        .author-link {
          text-decoration: none;
          color: white;
        }

        .author-link:hover {
          opacity: 0.9;
        }

        .view-profile {
          display: inline-block;
          margin-top: 10px;
          color: #e0f2fe;
          font-size: 14px;
          text-decoration: underline;
        }

        .view-profile:hover {
          color: #bae6fd;
        }

        .card p {
          font-size: 14px;
          opacity: 0.95;
          line-height: 1.5;
        }

        @keyframes slideUp {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 600px) {
          .explore-title {
            font-size: 22px;
          }
        }
      `}</style>
    </>
  );
};

export default Explore;