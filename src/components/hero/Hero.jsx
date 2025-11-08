import styles from "../hero/hero.module.scss";
import Button from "../button/Button";
const Hero = () => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div>
          <h1>Upgrade Your Home Comfort</h1>
          <p>Premium Bedsheets, Duvets, Pillows, & Contains</p>
          <div>
            <Button children={"Shop Now"} />
          </div>
        </div>
      </div>
   
    </div>
  );
};

export default Hero;
