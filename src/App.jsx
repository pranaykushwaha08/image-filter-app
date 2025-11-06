import React, { useState, useRef } from 'react';
import './App.css';
import ImageUploader from './ImageUploader';
import Footer from './Footer'; // Make sure Footer.jsx exists

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [activeFilterName, setActiveFilterName] = useState('None');
  const canvasRef = useRef(null);

  const filters = [
    { name: 'None', style: 'none' },
    { name: 'Grayscale', style: 'grayscale(100%)' },
    { name: 'Sepia', style: 'sepia(100%)' },
    { name: 'Invert', style: 'invert(100%)' },
    { name: 'Blur', style: 'blur(5px)' },
    { name: 'Saturate', style: 'saturate(200%)' },
    { name: 'Contrast', style: 'contrast(180%)' },
    { name: 'Hue-Rotate', style: 'hue-rotate(90deg)' },
  ];

  const activeFilterStyle = filters.find(f => f.name === activeFilterName)?.style || 'none';

  const handleClearImage = () => {
    setUploadedImage(null);
    setActiveFilterName('None');
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = uploadedImage;

    image.onload = () => {
      canvas.width = image.width;
      canvas.height = image.height;
      context.filter = activeFilterStyle;
      context.drawImage(image, 0, 0);
      const link = document.createElement('a');
      link.download = 'filtered-image.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
  };

  return (
    <div className="app-wrapper">
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <main className="app-card">
        {!uploadedImage ? (
          <div className="upload-view">
            <h1 className="app-title">Image Filter Pro</h1>
            <p className="app-subtitle">Upload an image to start applying beautiful filters</p>
            <p className="app-subtitle">Made by Pranay Kushwaha</p>
            <ImageUploader onImageUpload={setUploadedImage} />
          </div>
        ) : (
          <div className="editor-view">
            <div className="image-column">
              <h2>Original</h2>
              <div className="image-viewport">
                <img src={uploadedImage} alt="Original" />
              </div>
            </div>

            <div className="image-column">
              <h2>Filtered</h2>
              <div className="image-viewport">
                <img src={uploadedImage} alt="Filtered" style={{ filter: activeFilterStyle }} />
              </div>
            </div>

            <div className="controls-column">
              <h3>Filters</h3>
              <div className="filter-buttons">
                {filters.map((filter) => (
                  <button
                    key={filter.name}
                    className={activeFilterName === filter.name ? 'active' : ''}
                    onClick={() => setActiveFilterName(filter.name)}
                  >
                    {filter.name}
                  </button>
                ))}
              </div>
              <h3>Actions</h3>
              <div className="action-buttons">
                <button className="btn-download" onClick={handleDownload}>Download</button>
                <button className="btn-clear" onClick={handleClearImage}>Clear Image</button>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;