import { Link } from "react-router";

export function HomePage() {
  return (
    <div>
      <h1>React Recipes</h1>
      <ul>
        <li>
          <Link to="/infinite-scroll/custom-hook">Infinite Scrolling with custom hook</Link>
        </li>
        <li>
          <Link to="/infinite-scroll/hoc">Infinite Scrolling with HOC + custom hook</Link>
        </li>
        <li>
          <Link to="/nested-list">Nested List</Link>
        </li>
      </ul>
      <h3>TODO</h3>
      <ul>
        <li>Error boundary</li>
      </ul>
    </div>
  )
}
