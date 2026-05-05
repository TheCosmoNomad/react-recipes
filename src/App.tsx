import { Route, Routes } from "react-router";
import "./App.css";
import { HomePage } from "./pages/HomePage";
import { InfiniteScrollPage } from "./pages/InfiniteScrollPage";
import { NestedListPage } from "./pages/NestedListPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/infinite-scroll/:slug" element={<InfiniteScrollPage />} />
      <Route path="/nested-list" element={<NestedListPage />} />
    </Routes>
  );
}

export default App;
