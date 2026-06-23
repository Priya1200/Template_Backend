import { useState } from "react";

function Main() {
  const [screen, remote] = useState(0);

  let cnt = 0;

  console.log("rendered value", screen);

  // if state change ---> re-render(re-run)
  function handleClick() {
    cnt++;
    remote(screen + 1); //noted!
    console.log(screen); //notes!
  }

  console.log(cnt);

  return (
    <div>
      <h1>Hello {screen}</h1>
      <button onClick={handleClick}>Click</button>
    </div>
  );

}

export default Main;