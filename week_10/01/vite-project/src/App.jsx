import React, { useEffect, useRef, useState } from 'react';

function App() {
  const [messages, setMessages] = useState(["Hello!", "How are you?"]);
  const chatBoxRef = useRef(null);

  // Function to simulate adding new messages
  const addMessage = () => {
    setMessages((prevMessages) => [...prevMessages, "New message!"]);
  };

  // Scroll to the bottom whenever a new message is added
  useEffect(() => {
    chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
  }, [messages]);

  return (
    <div>
      <div 
        ref={chatBoxRef} 
        style={{ height: "200px", overflowY: "scroll", border: "1px solid black" }}
      >
        {messages.map((msg, index) => (
          <div key={index}>{msg}</div>
        ))}
      </div>
      <button onClick={addMessage}>Add Message</button>
    </div>
  );
}

export default App;

/*
import { useRef, useState } from "react"
// Clock with start and stop button
function App(){
  const [currentCount, setCurrentCount]= useState(1);
  const timer = useRef(0);

  function startClock(){
    let value = setInterval(function(){
      setCurrentCount(c => c + 1)
    }, 1000)
    timer.current= value;
  }
  

  function stopClock(){
    clearInterval(timer.current);
  }

  return<div>
    {currentCount}
    <br />
    <br />
    <button onClick={startClock}>Start</button>
    <button onClick={stopClock}>Stop</button>
  </div>
}


export default App
*/