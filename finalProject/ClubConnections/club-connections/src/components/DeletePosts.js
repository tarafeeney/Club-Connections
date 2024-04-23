import React, { useState, useEffect, useCallback } from 'react';
import $ from 'jquery';

export default function DeletePosts({ cid }) {
  const [posts, setPosts] = useState([]);
  const [postIndex, setPostIndex] = useState('');

  // Memoized function to fetch posts
  const fetchPosts = useCallback(() => {
    if (cid) {
      $.ajax({
        type: 'GET',
        url: `../db/api/clubs/cid/${cid}`,
        dataType: "json",
        success: function (response) {
          const postIds = response.document.posts;
          fetchPostDetails(postIds); // Fetch details for each post ID
        },
        error: function (jqXHR) {
          console.error('Error fetching posts: ', jqXHR.status, ': ', jqXHR.responseJSON.error);
        }
      });
    }
  }, [cid]);

  // Function to fetch details for each post ID
  const fetchPostDetails = (postIds) => {
    Promise.all(postIds.map(id =>
      $.ajax({
        type: 'GET',
        url: `../db/api/posts/${id}`,
        dataType: 'json'
      }).then(response => {
        return {
          id: id,
          title: response.document.title  // Assuming the API returns an object with a 'title'
        };
      }).catch(error => {
        console.error(`Error fetching post ${id}:`, error);
        return null; // Continue processing other posts even if one fails
      })
    )).then(postsDetails => {
      // Filter out any failed fetches and update state
      setPosts(postsDetails.filter(post => post != null));
    });
  };

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // DELETE request to delete an article
  const deleteArticle = () => {
    if (postIndex) {
      const rurl = `../db/api/posts/${postIndex}`;
      $.ajax({
        type: 'DELETE',
        url: rurl,
        dataType: "json",
        success: function (response) {
          alert(response.message + '\nThe page will now reload to see updates');
          window.location.reload();
        },
        error: function (jqXHR) {
            alert('Error ' + jqXHR.status + ': ' + jqXHR.responseJSON.error);
        }
      });
    } else {
        alert('Error please enter a post id you would like to delete');
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <div className="text-lg font-semibold">Delete Posts</div>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.id}:{post.title}</li>
        ))}
      </ul>
      <input
        type="text"
        value={postIndex}
        onChange={(e) => setPostIndex(e.target.value)}
        className="p-2 border dark:text-black rounded"
        placeholder="Article Index (the order they appear in the database)"
      />
      {/* Buttons for actions */}
      <button onClick={deleteArticle} className="px-4 py-2 bg-blue-500 text-white rounded">Delete Post</button>
    </div>
  );
}
