import React from 'react';

const VideoPlayer = () => {
  return (
    <div className="video-container">
      <h3>Watch the Tutorial</h3>
      <video width="100%" controls>
        <source src="your-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;
