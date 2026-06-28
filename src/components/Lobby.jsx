import { useState } from 'react';

function Lobby({ onCreate, onJoin }) {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [mode, setMode] = useState('menu'); // menu, create, join

  return (
    <div className="lobby-container">
      <div className="lobby-box glass">
        <h1 className="lobby-title">Up & Down</h1>
        
        {mode === 'menu' && (
          <div className="menu-options">
            <button className="btn" onClick={() => setMode('create')}>Create Game</button>
            <button className="btn btn-secondary" onClick={() => setMode('join')}>Join Game</button>
          </div>
        )}

        {mode === 'create' && (
          <div className="create-form">
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Enter your name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={15}
              />
            </div>
            <button className="btn" onClick={() => name && onCreate(name)}>Create Room</button>
            <button className="btn btn-secondary" onClick={() => setMode('menu')}>Back</button>
          </div>
        )}

        {mode === 'join' && (
          <div className="join-form">
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Enter your name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={15}
              />
            </div>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Enter Room Code" 
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                maxLength={4}
              />
            </div>
            <button className="btn" onClick={() => name && code && onJoin(code, name)}>Join Room</button>
            <button className="btn btn-secondary" onClick={() => setMode('menu')}>Back</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Lobby;
