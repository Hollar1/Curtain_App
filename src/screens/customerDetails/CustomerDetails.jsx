import styles from "../customerDetails/customerDetails.module.scss";
import NavBar from "../../components/navBar/NavBar";
import Button, { Sec_Button } from "../../components/button/Button";
function CustomerDetails() {
  return (
    <div className={styles.container}>
      <NavBar pageHeader={"Customer Details"} />
      <div className={styles.wrapper}>
        <div className={styles.div}>
          <h3>Contact Information</h3>
          <div>
            <label htmlFor="">
              Full Name <input type="text" />
            </label>
          </div>
          <div>
            <label htmlFor="">
              Email
              <input type="text" />
            </label>
            <label htmlFor="">
              {" "}
              Phone Number
              <input type="text" />
            </label>
          </div>
        </div>

        <div className={styles.div}>
          <h3>Contact Information</h3>
          <div>
            <label htmlFor="">
              House Number <input type="text" />
            </label>
            <label htmlFor="">
              {" "}
              Street <input type="text" />
            </label>
          </div>
          <div>
            <label htmlFor="">
              City/Town <input type="text" />
            </label>
            <label htmlFor="">
              {" "}
              Postcode <input type="text" />
            </label>
          </div>
          <div>
            <label htmlFor="">
              County
              <input type="text" />
            </label>
            <label htmlFor="">
              {" "}
              Country <input type="text" />
            </label>
          </div>
        </div>
        <div className={styles.div}>
          <div>
            <label htmlFor="">
              Important Note(Optional)
              <textarea name="" id=""></textarea>
            </label>
          </div>
        </div>
      </div>
      <div className={styles.btn_div}>
        <Button children={"Continue"} />
      </div>
    </div>
  );
}

export default CustomerDetails;
