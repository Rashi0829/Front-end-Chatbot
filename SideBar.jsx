
import React from 'react';
import './Sidebar.css';

export default function SideBar() {
  return (
    <div className="container">

      {/* Logo */}
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVtSpBAkWFUVvVxrJjBxlt2KZDgcvwqNRSib9QixXRZw&s=10"
        alt="Frontend Buddy Logo"
        className="logo"
      />

      {/* Heading */}
      <h1 className="frontend">Frontend Buddy</h1>
      <h6 className="Ask">Ask. Learn. Build</h6>

      {/* Home Button */}
      <button className="Home">
        🏠 Home
      </button>

      {/* Technology Section */}
      <div className="frontendImage">

        <div className="techItem">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"
            alt="HTML"
          />
          <span>HTML</span>
        </div>

        <div className="techItem">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"
            alt="CSS"
          />
          <span>CSS</span>
        </div>

        <div className="techItem">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
            alt="JavaScript"
          />
          <span>JavaScript</span>
        </div>

        <div className="techItem">
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
            alt="React"
          />
          <span>REACT</span>
        </div>

      </div>
      {/* Motivational Note */}
      <div className="Note">
        <h1>
          Keep Coding!
          <br />
          You are doing great 💙
        </h1>
      </div>

    </div>
  );
}
