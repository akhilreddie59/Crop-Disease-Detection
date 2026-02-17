import React, { useState, useRef } from "react";
import "../styles/Hero.css"; 
import feature1 from "../assets/feature1.png";
import feature2 from "../assets/feature2.png";
import feature3 from "../assets/feature3.png";
import backgroundImg from "../assets/background.jpg";
import galleryIcon from "../assets/gallery.png";

const HomePage = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Start Camera
  const startCamera = () => {
    setShowScanner(true);
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => console.error("Camera access denied:", err));
  };

  // Capture Image
  const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    setCapturedImage(canvas.toDataURL("image/png"));
    stopCamera();
  };

  // Stop Camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
    setShowScanner(false);
  };

  // Handle Gallery Upload
  const handleGalleryUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCapturedImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="home-container" style={{ backgroundImage: `url(${backgroundImg})` }}>
      {!showScanner ? (
        <>
          {/* Welcome Section */}
          <div className="hero-content">
            <h4>WELCOME TO CROP DISEASE DETECTION</h4>
            <h1 class="gradient-text">
              Smart Farming Starts <br />
              With Disease Detection
            </h1>
            <p>
              "Technology is Best when it brings people Together, and with Deep Learning, 
              we can protect the crops that feed the World."
            </p>
            <button onClick={startCamera} className="scan-button">
              Scan
            </button>
            <label htmlFor="gallery-upload" className="gallery-button">
              <img src={galleryIcon} alt="Gallery" />
            </label>
            <input id="gallery-upload" type="file" accept="image/*" onChange={handleGalleryUpload} />
          </div>

          {/* Feature Cards Section */}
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
        <div className="scan-container">
          <button onClick={stopCamera} className="back-button">←</button>
          <div className="scanner-ui">
            <p>Plantix works best with crops 😎</p>
            <div className="scan-frame">
              <video ref={videoRef} autoPlay className="camera-feed"></video>
            </div>
            <button onClick={captureImage} className="capture-button">📸</button>
          </div>
        </div>
      )}

      {/* Show Captured/Uploaded Image */}
      {capturedImage && (
        <div className="image-preview">
          <h3>Preview:</h3>
          <img src={capturedImage} alt="Captured" />
        </div>
      )}
    </div>
  );
};

export default HomePage;
