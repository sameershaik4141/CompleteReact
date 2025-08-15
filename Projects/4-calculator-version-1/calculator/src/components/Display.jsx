import styles from "./Display.module.css";
const Display = ({ textShow }) => {
  return (
    <input
      className={styles.display}
      type="text"
      name=""
      id=""
      value={textShow}
    />
  );
};
export default Display;
