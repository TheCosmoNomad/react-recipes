import useInfiniteScroll from "./hooks/useInfiniteScroll";
import type { InfiniteScrollProps } from "./types";

function withInfiniteScroll(DisplayComp: React.FC<InfiniteScrollProps>, width: number, height: number) {
  
  return function() {
    const { images, ref, loading, error } = useInfiniteScroll(width, height);
  
    return (
      <DisplayComp 
        images={images} 
        ref={ref} 
        loading={loading} 
        error={error} 
      />
    )
  }
}

export default withInfiniteScroll;
