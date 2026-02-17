import React, { useState } from "react";
import "../styles/Home.css"; 
import feature1 from "../assets/feature1.png";
import feature2 from "../assets/feature2.png";
import feature3 from "../assets/feature3.png";
import backgroundImg from "../assets/elements.png";

const HomePage = () => {
  const [showForm, setShowForm] = useState(false);  
  const [cropName, setCropName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState(""); // Message to confirm upload

  // Handle File Selection
  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
      setUploadMessage("✅ Image Uploaded Successfully!"); // Success message
    }
  };

  return (
    <div className="home-container" style={{ backgroundImage: `url(${backgroundImg})` }}>
      {!showForm ? (
        <>
          <div className="hero-content">
            <h4>WELCOME TO CROP DISEASE DETECTION</h4>
            <h1 className="gradient-text">
              Smart Farming Starts <br />
              With Disease Detection
            </h1>
            <p>
              "Technology is Best when it brings people Together, and with Deep Learning, 
              we can protect the crops that feed the World."
            </p>
            <button onClick={() => setShowForm(true)} className="scan-button">
              Open Gallery
            </button>
          </div>

          {/* Feature Cards */}
          <div className="feature-cards">
            <div className="feature-card">
              <h4>Feature 01</h4>
              <h2>We're using a new technology</h2>
              <img src={feature1} alt="New Technology" />
            </div>

            <div className="feature-card">
              <h4>Feature 02</h4>
              <h2>Good in smart organic services</h2>
              <img src={feature2} alt="Smart Organic Services" />
            </div>

            <div className="feature-card">
              <h4>Feature 03</h4>
              <h2>Reforming in the systems</h2>
              <img src={feature3} alt="Reforming Systems" />
            </div>
          </div>
        </>
      ) : (
        <div className="gallery-form-container">
          <h2>Upload Crop Image for Disease Prediction</h2>
          <form>
            <label>Crop Name:</label>
            <input
              type="text"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              placeholder="Enter crop name"
              required
            />

            <label>Image:</label>
            <div className="custom-file-upload">
              <input 
                type="file" 
                id="fileInput" 
                onChange={handleFileChange} 
                accept="image/*" 
                required 
              />
              <label htmlFor="fileInput">Choose File</label>
              <span>{selectedFile ? selectedFile.name : "No file chosen"}</span>
            </div>

            {/* Display Upload Success Message */}
            {uploadMessage && <p className="upload-success">{uploadMessage}</p>}

            <button type="submit">Predict Disease</button>
          </form>
          <button onClick={() => setShowForm(false)} className="back-button">
            Go Back
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;
