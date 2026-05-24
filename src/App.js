import { React, useState } from "react";
import Home from "./Home";
import Ai from "./components/Ai";

function App() {
  const [refresh, setRefresh] = useState(0);
  return (
    <main>
      <Home key={refresh} />
      <Ai onTaskChange={() => setRefresh((r) => r + 1)} />
    </main>
  );
}

export default App;
