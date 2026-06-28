import { useState } from 'react';
import Card from './Card';

function GameBoard({ room, roomCode, socket, playerName, onStart, onEndGameByHost }) {
  const [selectedCard, setSelectedCard] = useState(null);

  const isHost = room.players.find(p => p.name === playerName)?.isHost;
  const myPlayer = room.players.find(p => p.id === socket.id);
  const myTurn = room.players[room.turnIndex]?.id === socket.id;

  if (room.status === 'lobby') {
    return (
      <div className="lobby-container">
        <div className="lobby-box glass">
          <h2 className="lobby-title">Waiting Room</h2>
          <div className="room-info" style={{marginBottom: '1rem'}}>
            Room Code: <strong>{roomCode}</strong>
          </div>
          <p>Share this code with your friends to play.</p>
          
          <div className="player-list">
            {room.players.map(p => (
              <div key={p.id} className="player-item">
                <span>{p.name}</span>
                {p.isHost && <span style={{color: '#fcd34d'}}>Host</span>}
              </div>
            ))}
          </div>

          {isHost && (
            <button className="btn" onClick={onStart} disabled={room.players.length < 1}>
              Start Game
            </button>
          )}
          {!isHost && <p>Waiting for host to start...</p>}
        </div>
      </div>
    );
  }

  const handleCardClick = (cardVal) => {
    if (!myTurn) return;
    if (selectedCard === cardVal) {
      setSelectedCard(null); // deselect
    } else {
      setSelectedCard(cardVal);
    }
  };

  const handleStackClick = (stackId) => {
    if (!myTurn || !selectedCard) return;
    
    socket.emit('playCard', {
      code: roomCode,
      card: selectedCard,
      stackId
    });
    setSelectedCard(null);
  };

  const handleEndTurn = () => {
    if (myTurn) {
      socket.emit('endTurn', roomCode);
    }
  };

  const minRequired = room.deck.length > 0 ? 2 : 1;
  const canEndTurn = room.cardsPlayedThisTurn >= Math.min(minRequired, (myPlayer?.hand.length || 0) + room.cardsPlayedThisTurn);

  return (
    <div className="game-board">
      {(room.status === 'won' || room.status === 'lost') && (
        <div className="game-over-screen">
          <div className="game-over-content glass">
            {room.status === 'won' ? (
              <>
                <h1 className="game-over-title win">Congratulations!</h1>
                <p style={{fontSize: '1.5rem'}}>You beat the game!</p>
              </>
            ) : (
              <>
                <h1 className="game-over-title lose">Game Over</h1>
                <p style={{fontSize: '1.5rem'}}>No valid moves left.</p>
              </>
            )}
          </div>
        </div>
      )}

      <div className="top-bar glass">
        <div className="room-info">Room: {roomCode}</div>
        <div className="turn-info">
          <div className={`turn-indicator ${myTurn ? 'active' : ''}`}>
            {myTurn ? 'Your Turn' : `${room.players[room.turnIndex]?.name}'s Turn`}
          </div>
        </div>
        <div className="action-bar">
          {isHost && (
            <button className="btn btn-secondary" style={{marginBottom: 0, padding: '0.5rem 1rem'}} onClick={onEndGameByHost}>
              End Game
            </button>
          )}
        </div>
      </div>

      <div className="center-area">
        <div className="stacks-group up-stacks">
          <div 
            className={`stack glass ${selectedCard ? 'selected-target' : ''}`} 
            onClick={() => handleStackClick('up1')}
          >
            <div className="stack-label">UP &#8593;</div>
            <Card value={room.stacks.up1[room.stacks.up1.length - 1]} />
          </div>
          <div 
            className={`stack glass ${selectedCard ? 'selected-target' : ''}`} 
            onClick={() => handleStackClick('up2')}
          >
            <div className="stack-label">UP &#8593;</div>
            <Card value={room.stacks.up2[room.stacks.up2.length - 1]} />
          </div>
        </div>

        <div className="deck-area">
          <div className="deck">
            <span className="deck-count">{room.deck.length}</span>
          </div>
          <div style={{color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '0.5rem'}}>CARDS LEFT</div>
        </div>

        <div className="stacks-group down-stacks">
          <div 
            className={`stack glass ${selectedCard ? 'selected-target' : ''}`} 
            onClick={() => handleStackClick('down1')}
          >
            <div className="stack-label">DOWN &#8595;</div>
            <Card value={room.stacks.down1[room.stacks.down1.length - 1]} />
          </div>
          <div 
            className={`stack glass ${selectedCard ? 'selected-target' : ''}`} 
            onClick={() => handleStackClick('down2')}
          >
            <div className="stack-label">DOWN &#8595;</div>
            <Card value={room.stacks.down2[room.stacks.down2.length - 1]} />
          </div>
        </div>
      </div>

      {myPlayer && (
        <div className="player-hand">
          <div className="hand-cards">
            {myPlayer.hand.map(cardVal => (
              <Card 
                key={cardVal} 
                value={cardVal} 
                isSelected={selectedCard === cardVal}
                onClick={() => handleCardClick(cardVal)}
              />
            ))}
          </div>
          
          <div className="action-bar" style={{marginTop: '1rem'}}>
            <button 
              className={`btn ${!myTurn || !canEndTurn ? 'btn-secondary' : ''}`}
              onClick={handleEndTurn}
              disabled={!myTurn || !canEndTurn}
              style={{width: '200px'}}
            >
              End Turn ({room.cardsPlayedThisTurn}/{minRequired})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default GameBoard;
