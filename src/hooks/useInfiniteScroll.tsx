import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Type } from 'typebox';
import type { InfiniteScrollBaseProps } from "../types";
import { fetchValidatedData } from "../utils/fetchValidatedData";

const PicsumImageSchema = Type.Object({
  id: Type.String(),
  author: Type.String(),
  width: Type.Number(),
  height: Type.Number(),
  url: Type.String(),
  download_url: Type.String(),
});

const PicsumImageArraySchema = Type.Array(PicsumImageSchema);

function useInfiniteScroll(width: number, height: number): Omit<InfiniteScrollBaseProps, "width" | "height"> {
  const itemsPerPage = 5;
  const [page, setPage] = useState(1);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { ref, inView } = useInView({
    threshold: 0.5, // Trigger when 50% of element is visible
  });

  useEffect(() => {
    const fetchData = async () => {
      setError(null);
      setLoading(true);
      try {
        const response = await fetchValidatedData(`https://picsum.photos/v2/list?page=${page}&limit=${itemsPerPage}`, PicsumImageArraySchema);
        const lowResUrls = response.map(img => `https://picsum.photos/id/${img.id}/${width}/${height}`);
        setImages(prev => [...prev, ...lowResUrls]);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [page, width, height])

  useEffect(() => {
    if (inView && !loading && error === null) {
      setPage(prev => prev + 1);
    }
  }, [inView, loading, error]);

  return { images, ref, loading, error }
}

export default useInfiniteScroll;
