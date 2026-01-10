import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./Home";
// import InfiniteScroll from "./InfiniteScroll";

import withInfiniteScroll from "./withInfiniteScroll";
import InfiniteScrollLOC from "./InfiniteScrollLOC";

function App() {
  const InfiniteScroll = withInfiniteScroll(InfiniteScrollLOC, 400, 300);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scroll" element={<InfiniteScroll />} />
      </Routes>
    </>
  );
}

export default App;
