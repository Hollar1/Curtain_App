import styles from "../singleProduct/singleProduct.module.scss";
import "keen-slider/keen-slider.min.css";
import Button from "../../components/button/Button";
import productsData from "../../data/productsData";
import ImageGallery from "react-image-gallery"; // Correct import
import "react-image-gallery/styles/css/image-gallery.css"; // Ensure the styles are included
import NavBar from "../../components/navBar/NavBar";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

const SingleProduct = () => {
  const navigate = useNavigate();

  const { product_id } = useParams();

  const findProduct = productsData.find(
    (product) => product.id === Number(product_id)
  );

  const products = findProduct.pictures.map((img) => ({
    original: img,
    thumbnail: img,
  }));

  const [selected_color, setSelected_color] = useState("");

  const handle_start_order = (product_ID) => {
    if (!selected_color) {
      alert("Please select your favorite color!");
    } else {
      localStorage.setItem("selected_color", selected_color);
      navigate(`/make-order/${product_ID}`);
    }
  };
  return (
    <div className={styles.container}>
      <NavBar pageHeader={"Product Details"} />
      <div className={styles.wrapper}>
        <section className={styles.sec_01}>
          <figure>
            <ImageGallery
              items={products}
              autoPlay={false}
              showThumbnails={false}
              slideInterval={3000}
              thumbnailPosition="bottom"
              showNav={true} // hides next/prev buttons
              showPlayButton={false}
              renderItem={(item) => (
                <img src={item.original} alt="" className={styles.img} />
              )}
            />
            <figcaption>
              <strong>{findProduct.material_name}</strong>
              <b>Price: {findProduct.price_cm}/cm</b>
              <div className={styles.color_div}>
                {findProduct.colors.map((color, index) => (
                  <button
                    key={index}
                    className={
                      selected_color === color ? styles.selected_color : null
                    }
                    onClick={() => setSelected_color(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
              <div className={styles.btn_div}>
                <Button
                  children={"Start Order"}
                  onClick={() => handle_start_order(findProduct.id)}
                />
              </div>
              <h3>Description</h3>
              <p>{findProduct.description}</p>
            </figcaption>
          </figure>
        </section>
      </div>
    </div>
  );
};

export default SingleProduct;
