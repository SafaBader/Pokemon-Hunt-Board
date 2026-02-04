import { Link, Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div>
      <nav>
        <ul>
          <li> <Link to="/">Read Me</Link> </li>
          <li> <Link to="/pokemon">Pokemon</Link></li>
        </ul>
      </nav>

      <Outlet />
    </div>
  );
}
