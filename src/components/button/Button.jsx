import styles from "../button/button.module.scss";

function Button({ children, onClick, disabled }) {
  return (
    <div className={styles.container}>
      <button disabled={disabled} onClick={onClick}>
        {children}
      </button>
    </div>
  );
}

export default Button;

export const Sec_Button = ({ children, onClick, disabled }) => {
  return (
    <div className={styles.sec_button}>
      <button disabled={disabled} onClick={onClick}>
        {children}
      </button>
    </div>
  );
};
