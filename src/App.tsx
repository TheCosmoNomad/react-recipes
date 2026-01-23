import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./components/Home";
import InfiniteScrollComp from "./components/InfiniteScrollComp";
import withInfiniteScroll from "./hocs/withInfiniteScroll";
import InfiniteScrollBase from "./components/InfiniteScrollBase";

function App() {
  const width = 400;
  const height = 300;
  const InfiniteScrollEnhanced = withInfiniteScroll(InfiniteScrollBase, width, height);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scroll-hook" element={<InfiniteScrollComp width={width} height={height} />} />
        <Route path="/scroll-hoc" element={<InfiniteScrollEnhanced />} />
      </Routes>
    </>
  );
}

export default App;
