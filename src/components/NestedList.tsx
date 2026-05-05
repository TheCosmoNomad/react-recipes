interface NestedListProps {
  title: string;
  sub?: NestedListProps[]
}

export function NestedList({ data }: { data: NestedListProps[] }) {
  return (
    <ul>
      {data.map((item) => (
        <li key={item.title}>
          {item.title}
          {item.sub && <NestedList data={item.sub} />}
        </li>
      ))}
    </ul>
  )
}
