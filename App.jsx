
import React from 'react';
import SideBar from './SideBar';
import './App.css';
import Bot from './Bot';

export default function App() {
  return (
    <div className="app">

      {/* Left Sidebar */}
      <SideBar />

      {/* Right Dashboard */}
      <div className="main-content">

        <h1>Welcome to Frontend Buddy! </h1>

        <p>
          Learn. Practice. Build your future.
        </p>
         <Bot/>
      </div>

    </div>
  );
}
