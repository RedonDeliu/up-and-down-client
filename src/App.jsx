import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Lobby from './components/Lobby';
import GameBoard from './components/GameBoard';
import Chat from './components/Chat';

// In production, this would be your hosted backend URL
// Set this in your Vercel/Netlify environment variables as VITE_SERVER_URL
const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
const socket = io(SERVER_URL);

function App() {
  const [room, setRoom] = useState(null);
  const [roomCode, setRoomCode] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    socket.on('roomUpdate', (updatedRoom) => {
      setRoom(updatedRoom);
    });

    return () => {
      socket.off('roomUpdate');
    };
  }, []);

  const handleCreateGame = (name) => {
    setPlayerName(name);
    socket.emit('createGame', { playerName: name }, (response) => {
      if (response.error) {
        showError(response.error);
      } else {
        setRoomCode(response.code);
        setRoom(response.room);
      }
    });
  };

  const handleJoinGame = (code, name) => {
    setPlayerName(name);
    socket.emit('joinGame', { code, playerName: name }, (response) => {
      if (response.error) {
        showError(response.error);
      } else {
        setRoomCode(response.code);
        setRoom(response.room);
      }
    });
  };

  const handleStartGame = () => {
    socket.emit('startGame', roomCode);
  };
  
  const handleEndGameByHost = () => {
      socket.emit('endGameByHost', roomCode);
  };

  const showError = (msg) => {
    setError(msg);
    setTimeout(() => setError(null), 3000);
  };

  return (
    <div className="app-container">
      {error && <div className="error-banner">{error}</div>}
      
      {!room ? (
        <Lobby onCreate={handleCreateGame} onJoin={handleJoinGame} />
      ) : (
        <GameBoard 
          room={room} 
          roomCode={roomCode} 
          socket={socket} 
          playerName={playerName}
          onStart={handleStartGame}
          onEndGameByHost={handleEndGameByHost}
        />
      )}

      {room && <Chat room={room} roomCode={roomCode} socket={socket} />}
    </div>
  );
}

export default App;
