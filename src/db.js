const KEY = "ecotrack_db";

export function loadDB(){
  return JSON.parse(localStorage.getItem(KEY)) || {
    items: [],
    requests: [],
    chats: [],
    users: [
      { name:"Mounika", trust:5 },
      { name:"Student2", trust:5 }
    ]
  };
}

export function saveDB(db){
  localStorage.setItem(KEY, JSON.stringify(db));
}