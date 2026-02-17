import React, { useState } from "react";
import "../styles/Community.css";
import agricultureImg from "../assets/agriculture.jpg";
import organicImg from "../assets/organic.jpg";
import vegetablesImg from "../assets/vegetables.jpg";
import dairyImg from "../assets/dairy.jpg";
import bitterGourdImg from "../assets/bitter-gourd.png";
import maizeImg from "../assets/maize.jpg";
import mirchiplantImg from "../assets/mirchi-plant.png";
import tomatoplantImg from "../assets/tomato-plant.png";

const Community = () => {
  const products = [
    { id: 1, name: "Agriculture Products", img: agricultureImg },
    { id: 2, name: "Organic Products", img: organicImg },
    { id: 3, name: "Fresh Vegetables", img: vegetablesImg },
    { id: 4, name: "Dairy Products", img: dairyImg },
  ];

  const initialPosts = [
    {
      id: 1,
      name: "Sd Arif Patel",
      country: "India",
      time: "4hrs",
      crop: "🌿 Bitter Gourd",
      question: "Why are fruit colour changing?",
      description: "Which is the best treatment?",
      answers: 8,
      solved: true,
      image: bitterGourdImg,
      likes: 12,
      liked: false,
    },
    {
      id: 2,
      name: "Kapil Patel",
      country: "India",
      time: "7hrs",
      crop: "🌽 Maize",
      question: "Help identifying problem with my Maize?",
      description:
        "Plantix has detected some issues with my Maize. What are the best possibilities?",
      answers: 5,
      solved: false,
      image: maizeImg,
      likes: 5,
      liked: false,
    },
    {
      id: 3,
      name: "Md.shaik sadiq",
      country: "India",
      time: "7hrs",
      crop: "🌶️ Mirchi", // Changed Maize emoji to Mirchi emoji 🌶️
      question: "Help identifying problem with my Mirchi?",
      description:
        "Plantix has detected some issues with my Mirchi. What are the best possibilities?",
      answers: 5,
      solved: true,
      image: mirchiplantImg,
      likes: 5,
      liked: false,
    },
    {
      id: 4, // Changed ID to avoid duplicate IDs
      name: "Manoj Patel",
      country: "India",
      time: "7hrs",
      crop: "🍅 Tomato", // Changed Maize emoji to Tomato emoji 🍅
      question: "Help identifying problem with my Tomato?",
      description:
        "Plantix has detected some issues with my Tomato. What are the best possibilities?",
      answers: 5,
      solved: false,
      image: tomatoplantImg,
      likes: 5,
      liked: false,
    },
  ];

  const [posts, setPosts] = useState(initialPosts);

  // Handle like/unlike action
  const handleLikeToggle = (id) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === id
          ? { ...post, likes: post.liked ? post.likes - 1 : post.likes + 1, liked: !post.liked }
          : post
      )
    );
  };

  return (
    <div className="community-page">
      {/* Products Section */}
      <div className="products-section">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.img} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <button className="read-more">Read More</button>
            </div>
          </div>
        ))}
      </div>

      {/* Community Posts Section */}
      <div className="posts-section">
        {posts.map((post) => (
          <div className="post-card" key={post.id}>
            <img src={post.image} alt="crop" className="post-image" />
            <div className="post-content">
              <div className="post-header">
                <strong className="user-name">{post.name}</strong> • {post.country}
                <span className="post-time"> {post.time}</span>
                <br />
                <span className="post-crop">{post.crop}</span>
              </div>
              <h3 className="post-question">{post.question}</h3>
              <p className="post-description">{post.description}</p>
              <div className="post-footer">
                <span>Translate</span>
                <span>{post.answers} answers</span>
                {post.solved && <span className="solved-badge">✔ Solved</span>}
              </div>
              <div className="like-section">
                <button className="like-button" onClick={() => handleLikeToggle(post.id)}>
                  {post.liked ? "👎 Unlike" : "👍 Like"} {post.likes}
                </button>
                <button className="whatsapp-button">📩 WhatsApp</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="ask-button">Ask Community</button>
    </div>
  );
};

export default Community;
