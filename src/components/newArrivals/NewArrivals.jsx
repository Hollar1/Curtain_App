import styles from "../newArrivals/newArrivals.module.scss";
import newArrivalsData from "../../data/newArrivalsData";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { Sec_Button } from "../button/Button";

function NewArrivals() {
  const [sliderRef] = useKeenSlider({
    slides: { perView: 1.5, spacing: 10 },
    breakpoints: {
      "(min-width: 480px)": {
        slides: { perView: 2.3, spacing: 10 },
      },
      "(min-width: 768px)": {
        slides: { perView: 3.3, spacing: 10 },
      },
    },
  });

  return (
    <div>
      <div className={styles.mobile_tablet_container}>
        <h3>New Arrivals</h3>
        <div
          ref={sliderRef}
          className={`keen-slider ${styles.mobile_tablet_wrapper}`}
        >
          {newArrivalsData.map((item, index) => (
            <div key={index} className="keen-slider__slide">
              <img src={item.pictures[0]} alt={item.material_name} />
              <div>
                <strong>{item.material_name}</strong>
                <Sec_Button>Explore</Sec_Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.desktop_container}>
        <h3>New Arrivals</h3>
        <div className={styles.wrapper}>
          {newArrivalsData.map((item) => (
            <div key={item.id}>
              <img src={item.pictures[0]} alt={item.material_name} />
              <div>
                <strong>{item.material_name}</strong>
                <Sec_Button>Explore</Sec_Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewArrivals;
