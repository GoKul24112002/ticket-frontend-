import { Routes,Route } from "react-router-dom";
import Home from "./Home.jsx";
import ViewTable from "./viewTable";


// ---------------- API Setup ----------------

function App() {
  // ---------------- State ----------------
 
  // ---------------- UI ----------------
  return (
    
<div style={{width:"100dvw",height:"100dvh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
  <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ViewTable" element={<ViewTable/>} />
      </Routes>
  
    </div>
  );
}

export default App;