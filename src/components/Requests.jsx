import { useEffect, useState } from "react";
import { loadDB } from "../db";
import { channel } from "../realtime";

export default function Requests(){

  const [list,setList] = useState([]);

  const load = ()=>{
    setList(loadDB().requests);
  };

  useEffect(()=>{
    load();

    const handler = e=>{
      if(e.data.type==="requests"){
        load();
      }
    };

    channel.addEventListener("message", handler);
    return ()=>channel.removeEventListener("message", handler);
  },[]);

  return (
    <section>
      <h3>Requests</h3>

      {list.length===0 && <p>No requests yet</p>}

      {list.map(r=>(
        <div className="request-row" key={r.id}>
          <b>{r.item}</b> | {r.requester} → {r.owner} ({r.status})
        </div>
      ))}
    </section>
  );
}