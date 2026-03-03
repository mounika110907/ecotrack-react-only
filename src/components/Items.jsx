import { useEffect, useState } from "react";
import { loadDB, saveDB } from "../db";
import { channel, broadcast } from "../realtime";

export default function Items({ currentUser }) {

  const [items,setItems] = useState([]);

  const load = ()=>{
    setItems(loadDB().items);
  };

  useEffect(()=>{
    load();

    const handler = e=>{
      if(e.data.type === "items" || e.data.type==="requests"){
        load();
      }
    };

    channel.addEventListener("message", handler);

    return ()=>channel.removeEventListener("message", handler);
  },[]);

  const addItem = ()=>{
    const name = prompt("Item name");
    if(!name) return;

    const db = loadDB();

    db.items.push({
      id: Date.now(),
      title:name,
      owner:currentUser,
      isBorrowed:false
    });

    saveDB(db);
    broadcast("items");
    load();
  };

  const borrow = (item)=>{
    const db = loadDB();

    const i = db.items.find(x=>x.id===item.id);
    i.isBorrowed = true;

    db.requests.push({
      id: Date.now(),
      item: item.title,
      owner: item.owner,
      requester: currentUser,
      status: "requested"
    });

    saveDB(db);

    broadcast("items");
    broadcast("requests");
    broadcast("notify", item.owner);
  };

  return (
    <section>
      <h3>Items</h3>
      <button onClick={addItem}>Add Item</button>

      {items.map(i=>(
        <div className="item-row" key={i.id}>
          <div>
            <b>{i.title}</b> – {i.isBorrowed ? "Borrowed" : "Available"}
          </div>

          {!i.isBorrowed && i.owner!==currentUser &&
            <button onClick={()=>borrow(i)}>Borrow</button>
          }
        </div>
      ))}
    </section>
  );
}