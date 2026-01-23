import ImageWithShimmer from "./ImageWithShimmer";
import type { InfiniteScrollBaseProps } from "../types";

function InfiniteScrollBase({
  images,
  ref,
  loading,
  error,
  width,
  height
}: InfiniteScrollBaseProps) {

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="w-full">
        {images.map((imgUrl) => (
          <ImageWithShimmer
            key={imgUrl}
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
  );
}

export default InfiniteScrollBase;
