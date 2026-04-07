import { useState } from "react";
import useAuthStore from "./store/authStore";

function App() {
    const [name, setName] = useState("");

  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  

  return (
  

     <div style={{ textAlign: "center", marginTop: "50px" }}>
      {!isLoggedIn ? (
        <>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br /><br />
          <button onClick={() => login({ name })}>Login</button>
        </>
      ) : (
        <>
          <h2>Welcome {user.name} 😎</h2>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>

  )
}

export default App
