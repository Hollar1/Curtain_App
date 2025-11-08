import Footer from "../../components/footer/Footer";
import styles from "../aboutUs/aboutUs.module.scss";
import { GrLinkNext } from "react-icons/gr";
const AboutUs = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <section>
          <h3>About CottonLuxe Ltd.</h3>
          <p>
            We believe that a comfortable home is a happy home. Our mission is
            to provide high-quality, beautiful, and sustainable home textiles
            that bring comfort and style to your everyday life.
          </p>
        </section>

        <section>
          <h3>Categories</h3>
          <p>Bedsheets</p>
          <p>Duvets</p>
          <p>Pillows</p>
          <p>Curtains</p>
        </section>

        <section>
          <h3>Join Our Mailing List</h3>
          <p>Get Exclusive offer and news delivered to your inbox</p>
          <div>
            <input type="text" />
            <button>
              <GrLinkNext />
            </button>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;
