import { useCartContext } from "../../../utils/useCart";
import NavBar from "../../components/navBar/NavBar";
import styles from "../cart/cart.module.scss";
import Button, { Sec_Button } from "../../components/button/Button";
import MakeOrder from "../makeOrder/MakeOrder";
import { IoCloseSharp } from "react-icons/io5";
import curtain_03 from "../../assets/images/products/curtain_03.jpg";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const { cart, handleRemoveFromCart } = useCartContext([]);
  console.log(cart);

  const sum = cart.reduce(
    (acc, curr) => acc + Number(curr.items_price || 0),
    0
  );

  console.log(sum);

  const delivery_charge = Number((5 * sum) / 100);
  console.log("This is delivery charge", delivery_charge);
  const total_price = Number(sum) + Number(delivery_charge);
  console.log("this is total price", total_price);
  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.wrapper}>
        {cart.length === 0 ? (
          <div className={styles.empty_cart}>
            <div>
              <h3>You don’t have any items in your cart</h3>
              <button onClick={() => navigate("/")}>Customize Order</button>
            </div>
          </div>
        ) : (
          <article>
            {cart.map((item, index) => (
              <figure key={index}>
                <div>
                  <aside>
                    <strong>
                      {item.material_name}
                      <i>(Red)</i>
                    </strong>
                    <p>
                      Sheets: <span>{item.bedSheet_size}</span>
                    </p>
                    <p>
                      Duvet: <span>{item.duvet_size}</span>
                    </p>
                    <p>
                      Pillow: <span>{item.pillow_size}</span>
                    </p>
                    <p>
                      Curtain:{" "}
                      <span>
                        {item.curtain_width}cm x {item.curtain_height}cm
                      </span>
                    </p>
                  </aside>
                </div>

                <div>
                  <button onClick={() => handleRemoveFromCart(item)}>
                    Remove
                  </button>
                  <strong>
                    &pound;{Number(item.items_price).toLocaleString()}
                  </strong>
                </div>
              </figure>
            ))}

            {cart.length === 0 ? null : (
              <section className={styles.price_details}>
                <h3>Order Summary</h3>
                <p>
                  Subtotal <span>&pound;{Number(sum).toLocaleString()}</span>
                </p>
                <p>
                  Delivery{" "}
                  <span>&pound;{Number(delivery_charge).toLocaleString()}</span>
                </p>
                <strong>
                  Total Price{" "}
                  <span>&pound;{Number(total_price).toLocaleString()}</span>
                </strong>

                <div className={styles.btn_div}>
                  <Button children={"Checkout"} />
                </div>
              </section>
            )}
          </article>
        )}
      </div>
    </div>
  );
}

export default Cart;
