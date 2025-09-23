import { Link } from "react-router-dom";
import "./style.scss";

import dashboardIcon from "../../assets/light-dashboard.svg";
import tagIcon from "../../assets/light-tag.svg";
import logoutIcon from "../../assets/light-logout.svg";

export default function Menu() {
  return (
    <nav>
      <ul>
        <li className="active">
          <Link to={"/"}>
            <img src={dashboardIcon} alt="Icone Dashboard" />
            <span>Dashboard</span>
          </Link>
        </li>
        <li>
          <Link to={"/"}>
            <img src={tagIcon} alt="Icone produtos" />
            <span>Produtos</span>
          </Link>
        </li>

        <li>
          <Link to={"/"}>
            <img src={logoutIcon} alt="Icon logout" />
            <span>Sair</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
