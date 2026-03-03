import { useEffect, useState } from "react";
import Items from "./components/Items";
import Chat from "./components/Chat";
import Requests from "./components/Requests";
import Users from "./components/Users";
import { channel } from "./realtime";

function App(){

  const [user,setUser] = useState("");

  useEffect(()=>{

    if(!("Notification" in window)) return;

    Notification.requestPermission();

    const handler = e=>{
      if(e.data.type==="notify" && e.data.payload===user){
        new Notification("EcoTrack",{
          body:"Someone requested your item!"
        });
      }
    };

    channel.addEventListener("message", handler);
    return ()=>channel.removeEventListener("message", handler);

  },[user]);

  if(!user){
    return <Users setUser={setUser} />;
  }

  return (
    <div className="app-container">

      <h2>EcoTrack – React Only Portal</h2>
      <p className="user-line">Logged as: {user}</p>

      <Items currentUser={user} />
      <Requests />
      <Chat currentUser={user} />

    </div>
  );
}

export default App;