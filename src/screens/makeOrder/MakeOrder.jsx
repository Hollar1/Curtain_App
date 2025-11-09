import styles from "../makeOrder/makeOrder.module.scss";
import { useCartContext } from "../../../utils/useCart";
import sheet_01 from "../../assets/images/products/sheet_03.png";
import NavBar from "../../components/navBar/NavBar";
import productsData from "../../data/productsData";
import { RiArrowDownDoubleFill } from "react-icons/ri";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FaRegMoon } from "react-icons/fa6";
import { CiWarning } from "react-icons/ci";
import Button, { Sec_Button } from "../../components/button/Button";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ShortUniqueId from "short-unique-id";

const uid = new ShortUniqueId({ length: 50 }); // optional length

import { IoReturnUpBackOutline } from "react-icons/io5";

function MakeOrder() {
  const { cart } = useCartContext([]);
  const { handleAddToCart } = useCartContext([]);
  const [showNext, setShowNext] = useState("bedsheets");
  const [items_price, setItems_price] = useState("");

  const navigate = useNavigate();

  const { item_id } = useParams();

  const findProduct = productsData.find(
    (product) => product.id === Number(item_id)
  );

  const selectedColor = localStorage.getItem("selected_color");

  const deliveryCharge = (5 * items_price) / 100;
  const item_price = items_price + deliveryCharge;

  const [orderDetails, setOrderDetails] = useState({
    material_name: findProduct.material_name,
    selected_color: selectedColor,
    bedSheet_size: "",
    duvet_size: "",
    pillow_size: "",
    curtain_width: "",
    curtain_height: "",
    black_out: "",
    bedSheetWidth: "",
    duvetWidth: "",
    pillowWidth: "",
    items_price: "",
    deliveryCharge: "",
    order_id: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handle_blackout_change = (e) => {
    const { checked } = e.target;
    setOrderDetails((prev) => ({
      ...prev,
      black_out: checked ? "yes" : "",
    }));
  };

  const handleCalculation = () => {
    const sheetPrice =
      Number(orderDetails?.bedSheetWidth) * Number(findProduct?.price_cm) || 0;

    const duvetPrice =
      Number(orderDetails?.duvetWidth) * Number(findProduct?.price_cm) || 0;

    const pillowPrice =
      Number(orderDetails?.pillowWidth) * Number(findProduct?.price_cm) || 0;

    const curtainPrice =
      Number(orderDetails?.curtain_width) * Number(findProduct?.price_cm) || 0;

    const blackoutPrice =
      orderDetails.black_out === "yes"
        ? Number(orderDetails?.curtain_width) * Number(findProduct?.price_cm) ||
          0
        : 0;

    const sub_price = [
      sheetPrice,
      duvetPrice,
      pillowPrice,
      curtainPrice,
      blackoutPrice,
    ].reduce((acc, curr) => acc + curr, 0);
    setItems_price(sub_price);

    // const order_id = uid.rnd();

    setOrderDetails((prev) => ({
      ...prev,
      items_price: sub_price,
      deliveryCharge: deliveryCharge,
      // order_id: order_id,
    }));
  };

  useEffect(() => {
    handleCalculation();
  }, [
    orderDetails.bedSheetWidth,
    orderDetails.duvetWidth,
    orderDetails.pillowWidth,
    orderDetails.curtain_width,
    orderDetails.black_out,
  ]);

const handleAdd = () => {
  const order_id = uid.rnd();

  const updated = {
    ...orderDetails,
    order_id,
  };

  setOrderDetails(updated);
  handleAddToCart(updated);
};


  return (
    <div className={styles.container}>
      <NavBar
        back_icon={<IoReturnUpBackOutline />}
        pageHeader={"Customize Order"}
        cart_icon={<HiOutlineShoppingBag />}
        cart_number={cart.length}
      />
      <div className={styles.wrapper}>
        {showNext === "bedsheets" && (
          <section className={styles.sec_01}>
            <header>
              <h2>Bedsheets</h2>
              <p>Select the size and quantity for your new bedsheet.</p>
            </header>

            <div>
              <div className={styles.dropDown}>
                <span>
                  {" "}
                  {orderDetails.bedSheet_size
                    ? orderDetails.bedSheet_size
                    : "--Select"}
                </span>
                <RiArrowDownDoubleFill size={25} />
              </div>

              <fieldset htmlFor="">
                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      bedSheetWidth: "90",
                    })
                  }
                >
                  <h4>
                    Small <span>90cm x 90cm</span>
                  </h4>
                  <input
                    type="checkbox"
                    value={"small: 90cm x 90cm"}
                    name="bedSheet_size"
                    checked={
                      orderDetails.bedSheet_size === "small: 90cm x 90cm"
                    }
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      bedSheetWidth: "120",
                    })
                  }
                >
                  <h4>
                    Single<span>120cm x 190cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"single: 120cm x 190cm"}
                    name="bedSheet_size"
                    checked={
                      orderDetails.bedSheet_size === "single: 120cm x 190cm"
                    }
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      bedSheetWidth: "135",
                    })
                  }
                >
                  <h4>
                    Double <span>135cm x 190cm</span>{" "}
                  </h4>

                  <input
                    type="checkbox"
                    value={"double: 135cm x 190cm"}
                    name="bedSheet_size"
                    checked={
                      orderDetails.bedSheet_size === "double: 135cm x 190cm"
                    }
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      bedSheetWidth: "150",
                    })
                  }
                >
                  <h4>
                    King <span>150cm x 200cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"king: 150cm x 200cm"}
                    name="bedSheet_size"
                    checked={
                      orderDetails.bedSheet_size === "king: 150cm x 200cm"
                    }
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      bedSheetWidth: "180",
                    })
                  }
                >
                  <h4>
                    X_King <span>180cm x 200cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"x_king: 180cm x 200cm"}
                    name="bedSheet_size"
                    checked={
                      orderDetails.bedSheet_size === "x_king: 180cm x 200cm"
                    }
                    onChange={handleChange}
                  />
                </div>
              </fieldset>
            </div>
            <aside>
              <Button children={"Next"} onClick={() => setShowNext("duvets")} />
              <Sec_Button
                children={"Skip"}
                onClick={() => setShowNext("duvets")}
              />
            </aside>
          </section>
        )}

        {showNext === "duvets" && (
          <section className={styles.sec_01}>
            <header>
              <h2>Duvets</h2>
              <p>Select the size and quantity for your new duvets.</p>
            </header>

            <div>
              <div className={styles.dropDown}>
                <span>
                  {orderDetails.duvet_size
                    ? orderDetails.duvet_size
                    : "--Select--"}
                </span>
                <RiArrowDownDoubleFill size={25} />
              </div>

              <fieldset htmlFor="">
                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      duvetWidth: "135",
                    })
                  }
                >
                  <h4>
                    Single <span>135cm x 200cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"small: 135cm x 200cm"}
                    name="duvet_size"
                    checked={orderDetails.duvet_size === "small: 135cm x 200cm"}
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      duvetWidth: "200",
                    })
                  }
                >
                  <h4>
                    Double <span>200cm x 200cm</span>
                  </h4>
                  <input
                    type="checkbox"
                    value={"double: 200cm x 200cm"}
                    name="duvet_size"
                    checked={
                      orderDetails.duvet_size === "double: 200cm x 200cm"
                    }
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      duvetWidth: "225",
                    })
                  }
                >
                  <h4>
                    King <span>225cm x 220cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"king: 225cm x 220cm"}
                    name="duvet_size"
                    checked={orderDetails.duvet_size === "king: 225cm x 220cm"}
                    onChange={handleChange}
                  />
                </div>
              </fieldset>
            </div>
            <aside>
              <Button
                children={"Next"}
                onClick={() => setShowNext("pillows")}
              />
              <Sec_Button
                children={"Skip"}
                onClick={() => setShowNext("pillows")}
              />
            </aside>
          </section>
        )}

        {showNext === "pillows" && (
          <section className={styles.sec_01}>
            <header>
              <h2>Pillows</h2>
              <p>Select the size and quantity for your new pillows.</p>
            </header>

            <div>
              <div className={styles.dropDown}>
                <span>
                  {orderDetails.pillow_size
                    ? orderDetails.pillow_size
                    : "--Select--"}
                </span>
                <RiArrowDownDoubleFill size={25} />
              </div>
              <fieldset htmlFor="">
                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      pillowWidth: "50",
                    })
                  }
                >
                  <h4>
                    Standard <span>50cm x 75cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"standard: 50cm x 75cm"}
                    name="pillow_size"
                    checked={
                      orderDetails.pillow_size === "standard: 50cm x 75cm"
                    }
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      pillowWidth: "50",
                    })
                  }
                >
                  <h4>
                    S_King <span>50cm x 90cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"s_king: 50cm x 90cm"}
                    name="pillow_size"
                    checked={orderDetails.pillow_size === "s_king: 50cm x 90cm"}
                    onChange={handleChange}
                  />
                </div>

                <div
                  onClick={() =>
                    setOrderDetails({
                      ...orderDetails,
                      pillowWidth: "65",
                    })
                  }
                >
                  <h4>
                    Square <span>65cm x 65cm</span>
                  </h4>

                  <input
                    type="checkbox"
                    value={"square: 65cm x 65cm"}
                    name="pillow_size"
                    checked={orderDetails.pillow_size === "square: 65cm x 65cm"}
                    onChange={handleChange}
                  />
                </div>
              </fieldset>
            </div>
            <aside>
              <Button
                children={"Next"}
                onClick={() => setShowNext("curtains")}
              />
              <Sec_Button
                children={"Skip"}
                onClick={() => setShowNext("curtains")}
              />
            </aside>
          </section>
        )}

        {showNext === "curtains" && (
          <section className={styles.sec_02}>
            <header>
              <h2>Curtains</h2>
              <p>Select the size and quantity for your new curtains.</p>
            </header>

            <strong>Curtain Size</strong>
            <div>
              <label htmlFor="">
                Width(cm)
                <input
                  type="number"
                  value={orderDetails.curtain_width}
                  name="curtain_width"
                  onChange={handleChange}
                />
              </label>
              <label htmlFor="">
                Height(cm)
                <input
                  type="number"
                  value={orderDetails.curtain_height}
                  name="curtain_height"
                  onChange={handleChange}
                />
              </label>
            </div>

            <div className={styles.addCurtains}>
              <button>Add More Curtains</button>
            </div>

            <div className={styles.blackout_options}>
              <label>
                <FaRegMoon size={25} />
                <span> Add blackout to curtains ?</span>
              </label>
              <input
                type="checkbox"
                onChange={handle_blackout_change}
                checked={orderDetails.black_out === "yes"}
              />
            </div>
            <p>
              <CiWarning size={30} />
              Blackout 99% of light for better sleep and privacy.
            </p>
            <aside>
              <Button
                children={"Next"}
                onClick={() => setShowNext("summary")}
              />
              <Sec_Button
                children={"Skip"}
                onClick={() => setShowNext("summary")}
              />
            </aside>
          </section>
        )}

        {showNext === "summary" && (
          <section className={styles.sec_03}>
            <h3>Your Selections</h3>
            <article>
              <header>
                <div>
                  <img src={findProduct.pictures[0]} alt="material" />
                </div>
                <p>
                  {orderDetails.material_name}{" "}
                  <span>{orderDetails.selected_color}</span>
                </p>
              </header>
              <div>
                <p> Bedsheets </p>
                <p>{orderDetails.bedSheet_size}</p>
              </div>
              <div>
                <p> Duvet</p>
                <p>{orderDetails.duvet_size}</p>
              </div>
              <div>
                <p>Pillow</p>
                <p>{orderDetails.pillow_size}</p>
              </div>
              <div>
                <p>Curtains</p>
                <p>
                  {orderDetails.curtain_width}
                  {orderDetails.curtain_height}
                </p>
              </div>
              <div className={styles.blackout_lining}>
                <p>Blackout Lining</p>
                <p>{orderDetails.black_out}</p>
              </div>
            </article>

            <div className={styles.price_details}>
              <h3>Order Summary</h3>
              <p>
                Items Price
                <span>&pound;{Number(items_price).toLocaleString()}</span>
              </p>
              <p>
                Delivery{" "}
                <span>&pound;{Number(deliveryCharge).toLocaleString()}</span>
              </p>
              <strong>
                Sub_Price{" "}
                <span>&pound;{Number(item_price).toLocaleString()}</span>
              </strong>
            </div>
            <div className={styles.btn_div}>
              <Sec_Button
                disabled={!orderDetails.items_price}
                onClick={handleAdd}
                children={"Add to Cart"}
              />
              <Button
                disabled={!orderDetails.items_price}
                children={"Checkout"}
                onClick={() => navigate("/cart")}
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default MakeOrder;
