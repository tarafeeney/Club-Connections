import React, { useState, useEffect } from 'react';

function DisplayClubPosts({ cid }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`/db/api/clubs/posts/${cid}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    fetchPosts();
  }, [cid]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  return (
    <div className="flex flex-wrap">
      {posts.map(post => (
        <div key={post._id} className="bg-gray-100 rounded-md shadow-md p-4 m-2 flex" style={{ flexGrow: 1 }}>
          <div className="w-1/2 pr-4">
            {post.image && <img src={post.image} alt="Post Image" className="w-full rounded-md mb-2"  style={{ maxWidth: '250px' }} />}
          </div>
          <div className="w-1/2">
            <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
            <p className="text-gray-700 mb-2">{post.description}</p>
            <p className="text-gray-500 mb-2">Date: {formatDate(post.startDate)}</p>
            <div className="flex flex-wrap">
              {post.tags.split(',').map(tag => (
                <span key={tag.trim()} className="inline-block bg-gray-300 rounded-full px-3 py-1 text-xs font-semibold text-gray-700 mr-2 mb-2">{tag.trim()}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DisplayClubPosts;
