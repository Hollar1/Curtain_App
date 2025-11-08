import styles from "../products/products.module.scss";
import productsData from "../../data/productsData";
import Button from "../button/Button";
import { useCartContext } from "../../../utils/useCart";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();
  const { handleAddToCart } = useCartContext([]);
  return (
    <div className={styles.container}>
      <h3>Explore Our Products</h3>
      <div className={styles.wrapper}>
        {productsData.map((item) => (
          <div key={item.id}>
            <img src={item.pictures[0]} alt="" />
            <div>
              <strong> {item.material_name}</strong>
              <p> &pound;{item.price_cm}/cm</p>
              <Button
                onClick={() => navigate(`/single-product/${item.id}`)}
                children={"Start Order"}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
