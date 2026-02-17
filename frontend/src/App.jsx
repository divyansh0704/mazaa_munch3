import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Notworking from "./pages/Notworking";


function App() {
  // if (import.meta.env.VITE_SITE_DISABLED === "true") {
  //   return (
  //     <div style={{ textAlign: "center", marginTop: "100px" }}>
  //       <h1>Site is temporarily unavailable</h1>
  //     </div>
  //   );
  // }
  return (
    <div className="App">
      
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/" element={ <Notworking/> }/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
