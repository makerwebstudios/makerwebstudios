import { Routes, Route, Navigate } from "react-router-dom";
import MainSite from "./pages/MainSite";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSite />} />
      <Route path="/mfg" element={<Navigate to="/" replace />} />
      <Route path="/privacy" element={<Layout><PrivacyPolicy /></Layout>} />
      <Route path="/portfolio" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
