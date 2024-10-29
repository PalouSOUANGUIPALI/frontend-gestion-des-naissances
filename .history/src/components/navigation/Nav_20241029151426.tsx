import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="bg-white shadow-md w-56 fixed flex flex-col justify-between">
      <Link to={"/private/declarations"}>Les nouvelles vies</Link>
      <ul>
        <li>
          <Link to={"/private/declarations"}>Les déclarations</Link>
        </li>
      </ul>
      <button type="button" onClick={() => null}>
        Déconnexion
      </button>
    </nav>
  );
}

export default Nav;
