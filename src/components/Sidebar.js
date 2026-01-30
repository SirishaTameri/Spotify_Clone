import React from 'react';
import { FaSpotify } from 'react-icons/fa';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar__logo">
        <FaSpotify size={40} color="#1db954" />
      </div>
      <div className="sidebar__playlists">
        <ul>
          <li>Playlist 1</li>
          <li>Playlist 2</li>
          <li>Playlist 3</li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
