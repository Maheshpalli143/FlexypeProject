import React, { useState } from "react";
import Header from "./Header";
import ProfilePage from "./ProfilePage";

function App() {
  const [user, setUser] = useState(null); // global login state

  return (
    <>
      {/* Pass user state to Header so it can login/logout */}
      <Header user={user} setUser={setUser} />

      {/* Show profile page only if user is logged in */}
      {user ? (
        <ProfilePage user={user} onLogout={() => setUser(null)} />
      ) : (
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          Please login to view your profile.
        </p>
      )}
    </>
  );
}

export default App;



