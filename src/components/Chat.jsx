import { useEffect, useState } from "react";
import { loadDB, saveDB } from "../db";
import { channel, broadcast } from "../realtime";

export default function Chat({ currentUser }) {

  const [msg,setMsg] = useState("");
  const [list,setList] = useState([]);

  const load = ()=>{
    setList(loadDB().chats);
  };

  useEffect(()=>{
    load();

    const handler = e=>{
      if(e.data.type==="chat"){
        load();
      }
    };

    channel.addEventListener("message", handler);
    return ()=>channel.removeEventListener("message", handler);
  },[]);

  const send = ()=>{
    if(!msg) return;

    const db = loadDB();

    db.chats.push({
      user: currentUser,
      text: msg,
      time: new Date().toLocaleTimeString()
    });

    saveDB(db);
    broadcast("chat");

    setMsg("");
    load();
  };

  return (
    <section>
      <h3>Live Chat</h3>

      <div className="chat-box">
        {list.map((c,i)=>(
          <div className="chat-msg" key={i}>
            <b>{c.user}</b>: {c.text}
          </div>
        ))}
      </div>

      <input
        value={msg}
        onChange={e=>setMsg(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={send}>Send</button>
    </section>
  );
}