import { Link } from "react-router";

function Home() {
  return (
    <div>
      <h1>React Recipes</h1>
      <ul>
        <li>
          <Link to="/scroll-hook">Infinite Scrolling with custom hook</Link>
        </li>
        <li>
          <Link to="/scroll-hoc">Infinite Scrolling with HOC + custom hook</Link>
        </li>
      </ul>
      <h3>TODO</h3>
      <ul>
        <li>Error boundary</li>
      </ul>
    </div>
  )
}

export default Home;
