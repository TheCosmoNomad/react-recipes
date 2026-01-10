export interface InfiniteScrollProps {
  images: string[],
  ref: (node?: Element | null) => void,
  loading: boolean,
  error: string | null
}
