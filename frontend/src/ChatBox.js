import React, { useState } from 'react';
import axios from 'axios';

const ChatBox = () => {
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState([]); // Holds our conversation

    const askQuestion = async () => {
        if (!query) return;

        // Add user message to UI immediately
        const newMessages = [...messages, { role: 'user', text: query }];
        setMessages(newMessages);
        setQuery('');

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/chat/', { query });
            // Add AI response to UI
            setMessages([...newMessages, { role: 'bot', text: response.data.answer }]);
        } catch (error) {
            setMessages([...newMessages, { role: 'bot', text: "Error: Could not reach the AI." }]);
        }
    };

    return (
        <div style={{ marginTop: '20px', width: '400px', border: '1px solid #ddd', padding: '10px' }}>
            <div style={{ height: '300px', overflowY: 'scroll', marginBottom: '10px' }}>
                {messages.map((m, i) => (
                    <div key={i} style={{ textAlign: m.role === 'user' ? 'right' : 'left' }}>
                        <p style={{ background: m.role === 'user' ? '#e1ffc7' : '#f0f0f0', display: 'inline-block', padding: '8px', borderRadius: '10px' }}>
                            {m.text}
                        </p>
                    </div>
                ))}
            </div>
            <input 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                placeholder="Ask about the PDF..." 
                style={{ width: '80%' }}
            />
            <button onClick={askQuestion}>Send</button>
        </div>
    );
};

export default ChatBox;