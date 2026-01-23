import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import type { InfiniteScrollBaseProps } from "../types";

function useInfiniteScroll(width: number, height: number): Omit<InfiniteScrollBaseProps, "width" | "height"> {
  const [page, setPage] = useState(0);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { ref, inView } = useInView({
    threshold: 0.5, // Trigger when 50% of element is visible
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=5`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const lowResUrls = data.map(img => `https://picsum.photos/id/${img.id}/${width}/${height}`);
        // console.log(lowResUrls);
        setImages(prev => [...prev, ...lowResUrls]);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page])

  useEffect(() => {
    if (inView && !loading) {
      setPage(prev => prev + 1);
    }
  }, [inView]);

  return { images, ref, loading, error }
}

export default useInfiniteScroll;
