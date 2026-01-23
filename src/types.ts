export interface InfiniteScrollBaseProps {
  images: string[],
  ref: (node?: Element | null) => void,
  loading: boolean,
  error: string | null
  width: number
  height: number
}
