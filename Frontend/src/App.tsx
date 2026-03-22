import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MemberPage from "./pages/MemberPage";
import MembersPage from "./pages/MembersPage";

function App() {
  return (
    <Router>
      <header>
        <a href="/">SmartFit</a>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<MembersPage />} />
          <Route path="/members/:id" element={<MemberPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
