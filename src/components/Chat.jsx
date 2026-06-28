import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';

function Chat({ room, roomCode, socket }) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [room.chat, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim()) {
      socket.emit('sendChat', { code: roomCode, message: message.trim() });
      setMessage('');
    }
  };

  return (
    <div className="chat-widget">
      <div 
        className={`chat-window glass ${!isOpen ? 'hidden' : ''}`}
      >
        <div style={{
          padding: '1rem',
          borderBottom: '1px solid var(--glass-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontWeight: '600'
        }}>
          Game Chat
          <X 
            size={20} 
            style={{cursor: 'pointer'}} 
            onClick={() => setIsOpen(false)} 
          />
        </div>
        
        <div className="chat-messages">
          {room.chat.length === 0 ? (
            <div style={{color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: '1rem'}}>
              No messages yet
            </div>
          ) : (
            room.chat.map(msg => (
              <div key={msg.id} className="chat-message">
                <div className="sender">{msg.sender}</div>
                <div className="text">{msg.message}</div>
              </div>
            ))
          )}
          <div ref={chatEndRef} />
        </div>

        <form className="chat-input" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder="Type a message..." 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>

      {!isOpen && (
        <div className="chat-toggle" onClick={() => setIsOpen(true)}>
          <MessageSquare size={24} />
        </div>
      )}
    </div>
  );
}

export default Chat;
