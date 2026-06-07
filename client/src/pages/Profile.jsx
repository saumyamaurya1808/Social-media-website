import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API from '../services/api';
import { followUser as followUserService, unfollowUser as unfollowUserService } from '../services/userService';
import useAuth from '../hooks/useAuth';
import { updateUserProfile } from '../services/userService';
import { createPost } from '../services/postService';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, updateCurrentUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formError, setFormError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    bio: '',
    profilePicture: ''
  });
  const [postForm, setPostForm] = useState({
    content: '',
    image: '',
    video: '',
    song: ''
  });
  const [postError, setPostError] = useState('');
  const [posting, setPosting] = useState(false);
  const [likeLoading, setLikeLoading] = useState({});

  const profileUserId = id || currentUser?._id;
  const isOwnProfile = profileUserId === currentUser?._id;

  useEffect(() => {
    if (!profileUserId) return;
    fetchData();
  }, [profileUserId]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const userRes = await API.get(`/api/users/${profileUserId}`);
      const postRes = await API.get(`/api/posts/user/${profileUserId}`);

      setProfileUser(userRes.user ?? userRes);
      setPosts(Array.isArray(postRes) ? postRes : postRes.posts ?? []);
    } catch (err) {
      setError(err?.error || err?.message || 'Unable to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!profileUserId) return;
    try {
      if (isFollowing) {
        await unfollowUserService(profileUserId);
        updateCurrentUser({ following: (currentUser.following || []).filter((followId) => followId !== profileUserId) });
      } else {
        await followUserService(profileUserId);
        updateCurrentUser({ following: [...(currentUser.following || []), profileUserId] });
      }

      await fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async (postId, likes) => {
    const isLiked = Boolean(likes?.some((id) => id?.toString() === currentUser?._id));
    setLikeLoading((s) => ({ ...s, [postId]: true }));

    try {
      if (isLiked) {
        await API.put(`/api/posts/${postId}/unlike`);
      } else {
        await API.put(`/api/posts/${postId}/like`);
      }
      await fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setLikeLoading((s) => ({ ...s, [postId]: false }));
    }
  };

  const handleEditToggle = () => {
    if (!profileUser) return;
    setEditForm({
      username: profileUser.username || '',
      bio: profileUser.bio || '',
      profilePicture: profileUser.profilePicture || ''
    });
    setFormError('');
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setFormError('');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!editForm.username.trim()) {
      return setFormError('Username cannot be empty.');
    }

    try {
      const response = await updateUserProfile(profileUserId, editForm);
      const updatedUser = response.user ?? response;
      setProfileUser(updatedUser);
      updateCurrentUser(updatedUser);
      setIsEditing(false);
    } catch (err) {
      setFormError(err?.error || err?.message || 'Unable to save profile.');
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    setPostError('');

    if (!postForm.content.trim() && !postForm.image && !postForm.video && !postForm.song) {
      return setPostError('Please add text or media for your post.');
    }

    setPosting(true);
    try {
      await createPost(postForm);
      setPostForm({ content: '', image: '', video: '', song: '' });
      await fetchData();
    } catch (err) {
      setPostError(err?.error || err?.message || 'Unable to publish post.');
    } finally {
      setPosting(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="profile">
        <p>Please <Link to="/login">login</Link> to view your profile.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="profile">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile">
        <p>{error}</p>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="profile">
        <p>Profile not found.</p>
      </div>
    );
  }

  const isFollowing = profileUser.followers?.some((follower) => follower._id === currentUser._id);

  return (
    <>
      <div className="profile">
        <div className="profile-header">
          <img
            className="avatar-large"
            src={
              profileUser.profilePicture ||
              'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 fill=%22%23eef2ff%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2224%22 fill=%22%2393c5fd%22/%3E%3Cpath d=%22M30 95c10-12 20-12 30-12s20 0 30 12%22 stroke=%22%2393c5fd%22 stroke-width=%2212%22 fill=%22none%22 stroke-linecap=%22round%22/%3E%3C/svg%3E'
            }
            alt={profileUser.username}
          />

          <div className="profile-meta">
            <h2>{profileUser.username}</h2>
            <p className="bio">{profileUser.bio || 'Add a short bio to your profile.'}</p>
            <div className="stats">
              <span>{profileUser.followers?.length ?? 0} Followers</span>
              <span>{profileUser.following?.length ?? 0} Following</span>
              <span>{posts.length} Posts</span>
            </div>
            <p className="email">{profileUser.email}</p>

            {isOwnProfile ? (
              <div className="button-row">
                {isEditing ? (
                  <button onClick={handleCancelEdit} className="cancel-btn" type="button">Cancel</button>
                ) : (
                  <button onClick={handleEditToggle} className="edit-btn" type="button">Edit Profile</button>
                )}
              </div>
            ) : (
              <button onClick={handleFollow} className="follow-btn">
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>
        </div>

        {isOwnProfile && (
          <div className="new-post-form">
            <h3>Create a new post</h3>
            <form onSubmit={handlePostSubmit}>
              <textarea
                rows="3"
                value={postForm.content}
                onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                placeholder="Write something..."
              />
              <input
                type="text"
                value={postForm.image}
                onChange={(e) => setPostForm({ ...postForm, image: e.target.value })}
                placeholder="Image URL"
              />
              <input
                type="text"
                value={postForm.video}
                onChange={(e) => setPostForm({ ...postForm, video: e.target.value })}
                placeholder="Video URL"
              />
              <input
                type="text"
                value={postForm.song}
                onChange={(e) => setPostForm({ ...postForm, song: e.target.value })}
                placeholder="Song / Audio URL"
              />
              {postError && <p className="error-text">{postError}</p>}
              <button className="post-btn" type="submit" disabled={posting}>
                {posting ? 'Posting...' : 'Publish'}
              </button>
            </form>
          </div>
        )}

        {isEditing && (
          <div className="edit-form">
            <h3>Update your profile</h3>
            <form onSubmit={handleSaveProfile}>
              <input
                type="text"
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                placeholder="Username"
              />
              <input
                type="text"
                value={editForm.profilePicture}
                onChange={(e) => setEditForm({ ...editForm, profilePicture: e.target.value })}
                placeholder="Profile picture URL"
              />
              <textarea
                rows="3"
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                placeholder="Bio"
              />
              {formError && <p className="error-text">{formError}</p>}
              <button className="save-btn" type="submit">Save Profile</button>
            </form>
          </div>
        )}

        {/* Posts */}
        <div className="grid">
          {posts.length === 0 ? (
            <p>No posts available.</p>
          ) : (
            posts.map((post) => (
              <div key={post._id} className="post">
                <p>{post.content || 'No caption'}</p>
                {post.image && <img src={post.image} alt="Post" className="post-media" />}
                {post.video && (
                  <video controls className="post-media">
                    <source src={post.video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
                {post.song && (
                  <audio controls className="post-audio">
                    <source src={post.song} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                )}
                <button
                  onClick={() => handleLike(post._id, post.likes)}
                  disabled={likeLoading[post._id]}
                >
                  {post.likes?.some((id) => id?.toString() === currentUser?._id) ? '💔 Unlike' : '❤️ Like'} {post.likes?.length ?? 0}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <style>{`
        .profile {
          padding: 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 25px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .avatar-large {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #3b82f6;
        }

        .profile-meta {
          flex: 1;
          min-width: 220px;
        }

        .profile-meta h2 {
          margin: 0;
          font-size: 32px;
          color: #111827;
        }

        .bio {
          margin: 10px 0;
          color: #4b5563;
          max-width: 600px;
        }

        .stats {
          display: flex;
          gap: 18px;
          margin-bottom: 12px;
          flex-wrap: wrap;
          color: #374151;
          font-weight: 600;
        }

        .email {
          color: #6b7280;
          font-size: 14px;
        }

        .button-row {
          display: flex;
          gap: 12px;
          margin-top: 12px;
        }

        .edit-btn,
        .follow-btn,
        .save-btn,
        .cancel-btn {
          border: none;
          border-radius: 10px;
          padding: 10px 18px;
          cursor: pointer;
          font-weight: 600;
        }

        .edit-btn,
        .save-btn {
          background: #3b82f6;
          color: white;
        }

        .cancel-btn {
          background: #e5e7eb;
          color: #111827;
        }

        .follow-btn {
          background: #10b981;
          color: white;
        }

        .new-post-form,
        .edit-form {
          background: #f8fafc;
          border: 1px solid #e5e7eb;
          padding: 20px;
          border-radius: 16px;
          margin-bottom: 20px;
        }

        .new-post-form h3,
        .edit-form h3 {
          margin-top: 0;
        }

        .new-post-form textarea,
        .new-post-form input,
        .edit-form input,
        .edit-form textarea {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          border-radius: 10px;
          border: 1px solid #d1d5db;
          resize: vertical;
        }

        .post-btn {
          background: #10b981;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 10px 16px;
          cursor: pointer;
          font-weight: 600;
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

        .edit-form h3 {
          margin-top: 0;
        }

        .edit-form input,
        .edit-form textarea {
          width: 100%;
          padding: 12px;
          margin: 10px 0;
          border-radius: 10px;
          border: 1px solid #d1d5db;
          resize: vertical;
        }

        .error-text {
          color: #dc2626;
          margin: 10px 0;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .post {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          padding: 16px;
        }

        .post img {
          width: 100%;
          border-radius: 12px;
          margin-bottom: 12px;
        }

        .post button {
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 10px 14px;
          cursor: pointer;
          margin-top: 10px;
        }

        @media (max-width: 900px) {
          .grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 660px) {
          .profile-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default Profile;