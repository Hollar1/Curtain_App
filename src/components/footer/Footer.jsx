import { FaWhatsapp, FaInstagramSquare, FaFacebook } from "react-icons/fa";
import styles from "../footer/footer.module.scss";
const Footer = () => {
  return (
    <div className={styles.container}>
      <footer className={styles.wrapper}>
        <section className={styles.sec_01}>
          <p>&copy; 2024 CottonLuxe. All Rights Reserved.</p>
          <div>
            <p>Privacy Policy </p>
            <p>Terms of Services</p>
          </div>
        </section>

        <section className={styles.sec_02}>
          <a className={styles.a} href="">
            <FaFacebook />
          </a>
          <a className={styles.a} href="">
            <FaWhatsapp />
          </a>
          <a className={styles.a} href="">
            <FaInstagramSquare />
          </a>
        </section>
      </footer>
    </div>
  );
};

export default Footer;
