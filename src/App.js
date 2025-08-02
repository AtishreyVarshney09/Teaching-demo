import React from 'react';
import Navbar from './components/Navbar';
import VideoPlayer from './components/VideoPlayer';
import CodeBlock from './components/CodeBlock';
import Explanation from './components/Explanation';
import './index.css';

function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <VideoPlayer />
        <Explanation />
        <CodeBlock />
      </div>
    </div>
  );
}

export default App;
