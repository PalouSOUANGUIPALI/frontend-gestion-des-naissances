import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav>
      <Link to={"/private/declarations"}>Les nouvelles vies</Link>
      <ul></ul>
      <button onClick={() => null}>Déconnexion</button>
    </nav>
  );
}

export default Nav;
