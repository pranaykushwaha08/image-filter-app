import React from 'react';
import './ImageUploader.css'; // We'll create this file next

function ImageUploader({ onImageUpload }) {

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onImageUpload(imageUrl);
    }
  };

  return (
    // We hide the default file input and style the label to look like a button.
    <label className="upload-label">
      Choose an Image
      <input 
        type="file" 
        accept="image/*" 
        onChange={handleImageChange} 
        style={{ display: 'none' }}
      />
    </label>
  );
}

export default ImageUploader;