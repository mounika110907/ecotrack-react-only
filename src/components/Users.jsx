import { loadDB } from "../db";

export default function Users({ setUser }) {

  const users = loadDB().users;

  return (
    <div className="login-box">
      <h3>Select user</h3>

      {users.map(u=>(
        <button key={u.name} onClick={()=>setUser(u.name)}>
          {u.name} (trust {u.trust})
        </button>
      ))}
    </div>
  );
}