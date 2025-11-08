import { useState } from "react";
import styles from "../home/home.module.scss";
import { RiMenuFoldLine } from "react-icons/ri";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import NavBar from "../../components/navBar/NavBar";
import Hero from "../../components/hero/Hero";
import NewArrivals from "../../components/newArrivals/NewArrivals";
import Products from "../../components/products/Products";
import AboutUs from "../aboutUs/AboutUs";
import Footer from "../../components/footer/Footer";
import { useCartContext } from "../../../utils/useCart";

const Home = () => {
  const [selected_product, setSelected_product] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const { cart } = useCartContext([]);
  return (
    <div className={styles.container}>
      <div className={styles.navBar}>
        <NavBar
          cart_icon={<HiOutlineShoppingBag />}
          company_name={"CottonLuxe"}
          menu_icon={<RiMenuFoldLine />}
          cart_number={cart.length}
          sortClick={() => setShowOptions(!showOptions)}
          showOptions={showOptions ? true : false}
        />
      </div>

      
      <div className={styles.hero}>
        <Hero />
      </div>
      <main>
        <div>
          <NewArrivals />
        </div>
        <div>
          <Products />
        </div>
        <div>
          <AboutUs />
        </div>
      </main>
      {/* <Footer /> */}
      
    </div>
  );
};

export default Home;
