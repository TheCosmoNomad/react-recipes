import { useParams } from "react-router";
import withInfiniteScroll from "../hocs/withInfiniteScroll";
import InfiniteScrollBase from "../components/InfiniteScrollBase";
import InfiniteScrollComp from "../components/InfiniteScrollComp";

export function InfiniteScrollPage() {
  const { slug } = useParams();
  const width = 400;
  const height = 300;
  const InfiniteScrollEnhanced = withInfiniteScroll(InfiniteScrollBase, width, height);

  return (
    <>
      <h1>Infinite Scroll Demo: {slug}</h1>
      {slug === "custom-hook" ? <InfiniteScrollComp width={width} height={height} /> : <InfiniteScrollEnhanced />}
    </>
  )
}
