import React from 'react';

const SongList = ({ songs, onSongClick }) => {
  return (
    <div className="song-list">
      <h2>Song List</h2>
      <ul>
        {songs.map((song) => (
          <li key={song.id} onClick={() => onSongClick(song)}>
            <p>{song.title} - {song.artist}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SongList;
