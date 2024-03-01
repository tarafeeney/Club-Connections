import React, { useState } from 'react';

function PagesPost() {
  const [formData, setFormData] = useState({
    userPost: '',
    clubPost: ['RMA'],
    title: '',
    description: '',
    dateAndTime: 'blah blah',
    location: '',
    image: '',
    tags: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to submit form');
      }
      return response.json(); // Parse the JSON content
    })
    .then(data => {
      console.log('Form submitted successfully');
      console.log(data); // Log the response data
      window.open(window.location.href + `/${data.location}`, '_blank');
    })
    .catch(error => {
      console.error('Error submitting form:', error);
    });
  };


  return (
    <div className='form'>
      <form onSubmit={handleSubmit}>
        <label>
          User:
          <input type="text" name="userPost" value={formData.userPost} onChange={handleChange} />
        </label>
        <br />
        <label>
          Club:
          <input type="text" name="clubPost" value={formData.clubPost} onChange={handleChange} />
        </label>
        <br />
        <label>
          Title:
          <input type="text" name="title" value={formData.title} onChange={handleChange} />
        </label>
        <br />
        <label>
          Description:
          <textarea name="description" value={formData.description} onChange={handleChange} />
        </label>
        <br />
        <label>
          Location:
          <input type="text" name="location" value={formData.location} onChange={handleChange} />
        </label>
        <br />
        <label>
          Image:
          <input type="text" name="image" value={formData.image} onChange={handleChange} />
        </label>
        <br />
        <label>
          Tags:
          <input type="text" name="tags" value={formData.tags} onChange={handleChange} />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default PagesPost;
