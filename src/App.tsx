import { Route, Routes } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage";
import { InfiniteScrollPage } from "./pages/InfiniteScrollPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/infinite-scroll/:slug" element={<InfiniteScrollPage />} />
    </Routes>
  );
}

export default App;
