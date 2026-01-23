import useInfiniteScroll from "../hooks/useInfiniteScroll";
import ImageWithShimmer from "./ImageWithShimmer";

interface InfiniteScrollCompProps {
  width: number
  height: number
}

function InfiniteScrollComp({ width, height }: InfiniteScrollCompProps) {
  const { images, ref, loading, error } = useInfiniteScroll(width, height);

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="w-full">
        {images.map((imgUrl, index) => (
          <ImageWithShimmer
            key={`${imgUrl}-${index}`}
            src={imgUrl}
            alt=""
            width={width}
            height={height}
            className="p-1"
          />
        ))}
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <div ref={ref} className="h-10"></div>
    </div>
  )
}

export default InfiniteScrollComp;
