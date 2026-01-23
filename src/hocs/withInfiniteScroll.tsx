import useInfiniteScroll from "../hooks/useInfiniteScroll";
import type { InfiniteScrollBaseProps } from "../types";

function withInfiniteScroll(
  DisplayComp: React.FC<InfiniteScrollBaseProps>,
  width: number,
  height: number
) {
  return function () {
    const { images, ref, loading, error } = useInfiniteScroll(width, height);

    return (
      <DisplayComp 
        images={images}
        ref={ref}
        loading={loading}
        error={error}
        width={width}
        height={height}
      />
    );
  };
}

export default withInfiniteScroll;
