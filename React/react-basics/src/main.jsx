import { createRoot } from "react-dom/client";

import App from "./App";

createRoot(document.getElementById("root")).render(
  <App />,
);





// // const title = <h1>Hello, hi!</h1>;
// const GetTitle = (obj) => {
//   console.log(obj);
//   return <h1>Hello, hi!</h1>;
// };
// createRoot(document.getElementById("root")).render(
// GetTitle({ 
//      name: "Sarvesh", 
//      city: "New Delhi" 
// })
// );

// element, component and function invocation