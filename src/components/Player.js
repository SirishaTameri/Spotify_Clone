import React, { useState } from 'react';
import ReactPlayer from 'react-player';

function Player({ currentSong, setCurrentSong }) {
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    setPlaying(!playing);
  };

  return (
    <div className="player">
      {currentSong ? (
        <ReactPlayer 
          url={currentSong.url} 
          playing={playing} 
          controls={true} 
        />
      ) : (
        <div>Please select a song</div>
      )}
      <button onClick={togglePlay}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}

export default Player;
