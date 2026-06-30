import { useState } from "react";

export default function Chat() {

  const [message, setMessage] = useState("");

  const send = () => {

    alert("Message Sent");

    setMessage("");

  };

  return (

    <div className="chat">

      <h3>Live Chat</h3>

      <div className="messages">

        <p><b>John:</b> Hello 👋</p>

        <p><b>You:</b> Hi!</p>

      </div>

      <input
        placeholder="Type message..."
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
      />

      <button onClick={send}>

        Send

      </button>

    </div>

  );

}