import useInfiniteScroll from "./hooks/useInfiniteScroll";

function InfiniteScroll() {
  const width = 400;
  const height = 300;
  const { images, ref, loading, error } = useInfiniteScroll(width, height);

  return (
    <div className="container mx-auto px-4 py-4">
      <div className="w-full">
        {images.map((imgUrl) => (
          <img src={imgUrl} alt="" width={width} height={height} className="inline p-1" />
        ))}
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <div ref={ref} className="h-10"></div>
    </div>
  )
}

export default InfiniteScroll;
