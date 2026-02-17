import React from "react";
import "../styles/Crops.css";  // Ensure it matches your actual filename
import onion from "../assets/onion.png";
import carrot from "../assets/carrot.png";
import tomato from "../assets/tomato.png";
import grapes from "../assets/grapes.png";
import garlic from "../assets/garlic.png";
import lettuce from "../assets/lettuce.png";
import potato from "../assets/potato.png";
import mirchi from "../assets/mirchi.png";
import banana from "../assets/banana.png";
import watermelon from "../assets/watermelon.png";
import brinjal from "../assets/brinjal.png";
import ladies from "../assets/ladies.png";

const Crops = () => {
  const crops = [
    { name: "Onion", image: onion },
    { name: "Carrot", image: carrot },
    { name: "Tomato", image: tomato },
    { name: "Grapes", image: grapes },
    { name: "Garlic", image: garlic },
    { name: "Lettuce", image: lettuce },
    { name: "Brinjal", image: brinjal },
    { name: "Banana", image: banana },
    { name: "Potato", image: potato },
    { name: "Mirchi", image: mirchi },
    { name: "Watermelon", image: watermelon },
    { name: "LadiesFinger", image: ladies }
  ];

  return (
    <div className="crops-container">
      <h2 className="crops-sub-title">Recently Search</h2>
      <h2 className="crops-title">Categories wise Crops</h2>
      <div className="crops-grid">
        {crops.map((crop, index) => (
          <div key={index} className="crop-card">
            <img src={crop.image} alt={crop.name} />
            <p>{crop.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Crops;
