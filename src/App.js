import React, { useState, useRef } from 'react';
import { FaPlay, FaPause, FaMusic } from 'react-icons/fa'; 
import './App.css';
import song1 from './assets/song1.mp3'; 
import song2 from './assets/song2.mp3'; 
import song3 from './assets/song3.mp3'; 

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(song1); 
  const audioRef = useRef(null);
  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause(); 
    } else {
      audioRef.current.play(); 
    }
    setIsPlaying(!isPlaying); 
  };
  const changeSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(false); 
  };

  return (
    <div className="App">
      <div className="app__body">
        {/* Sidebar Section */}
        <div className="sidebar">
          <div className="sidebar__logo">
            <h2>Spotify</h2>
          </div>
          <div className="sidebar__playlists">
            <ul>
              <li onClick={() => changeSong(song1)}>Song 1</li>
              <li onClick={() => changeSong(song2)}>Song 2</li>
              <li onClick={() => changeSong(song3)}>Song 3</li>
            </ul>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="player">
          <div className="header">
            <h1>Welcome to Spotify Clone</h1>
          </div>

          {/* Play/Pause Button and Music Icon */}
          <div className="controls">
            <button onClick={togglePlayPause}>
              {isPlaying ? <FaPause size={40} /> : <FaPlay size={40} />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>

          {/* Now Playing Section */}
          <div className="music-note">
            <FaMusic size={50} />
            <p>Now Playing: {currentSong === song1 ? 'Song 1' : currentSong === song2 ? 'Song 2' : 'Song 3'}</p>
          </div>

          {/* Audio Element */}
          <audio ref={audioRef} src={currentSong} />
        </div>
      </div>
    </div>
  );
}

export default App;
