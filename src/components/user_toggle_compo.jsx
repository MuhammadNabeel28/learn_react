import { useState } from "react";
function UserToggle() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      <h1>Toggle in React Js</h1>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle Button</button>
      {isLoggedIn ? <h1>Nabeel Mansoori</h1> : null}
    </>
  );
}

export default UserToggle;
