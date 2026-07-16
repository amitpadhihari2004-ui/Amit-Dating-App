import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Proposal from "./pages/Proposal";
import DateType from "./pages/DateType";
import FinalPage from "./pages/FinalPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proposal" element={<Proposal />} />
      <Route path="/date" element={<DateType />} />
      <Route path="/final" element={<FinalPage />} />
    </Routes>
  );
}

export default App;