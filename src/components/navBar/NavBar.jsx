import styles from "../navBar/navBar.module.scss";
import { IoSearchSharp } from "react-icons/io5";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { useFilterContext } from "../../../utils/userFilter";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../../../utils/useCart";
const NavBar = ({
  home_icon,
  cart_icon,
  pageHeader,
  back_icon,
  menu_icon,
  company_name,
  sortClick,
  showOptions,
  cart_number,
}) => {
  const navigate = useNavigate();
  const { selected_product, setSelected_product } = useFilterContext();
  const { cart } = useCartContext();

  const goBack = () => {
    if (window.history.length >= 1) {
      navigate(-1);
    }
  };

  return (
    <div className={styles.container}>
      <nav className={styles.mobile}>
        <div>
          <h3>{company_name}</h3>
        </div>
        <div>
          <span onClick={() => navigate("/cart")}>
            {cart_icon} <p>{cart_number}</p>
          </span>
          {menu_icon && <span onClick={sortClick}>{menu_icon}</span>}
        </div>
        <div>{pageHeader}</div>
        <div>{back_icon && <button onClick={goBack}>{back_icon}</button>}</div>
      </nav>
      {showOptions && (
        <section className={styles.menu}>
          <button onClick={() => setSelected_product("bedsheets")}>
            Bedsheets
          </button>
          <button onClick={() => setSelected_product("duvets")}>Duvets</button>
          <button onClick={() => setSelected_product("pillows")}>
            Pillows
          </button>
          <button onClick={() => setSelected_product("curtains")}>
            Curtains
          </button>
        </section>
      )}
      <nav className={styles.desktop}>
        <div>
          <h3>CottonLuxe</h3>
        </div>

        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => setSelected_product("bedsheets")}>Bedsheets</li>
          <li onClick={() => setSelected_product("duvet")}>Duvets</li>
          <li onClick={() => setSelected_product("pillows")}>Pillows</li>
          <li onClick={() => setSelected_product("curtains")}>Curtains</li>
          <li>About</li>
          <li onClick={() => navigate("/contact")}>Contact</li>
        </ul>

        <section onClick={() => navigate("/cart")}>
          <HiOutlineShoppingBag />
          <p>{cart.length}</p>
        </section>
      </nav>
    </div>
  );
};

export default NavBar;
