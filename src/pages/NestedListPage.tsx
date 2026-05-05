import data from "../data/list.json"
import { NestedList } from "../components/NestedList"

export function NestedListPage() {
  return (
    <>
      <h1>Nested List Demo</h1>
      <NestedList data={data} />
    </>
  )
}
