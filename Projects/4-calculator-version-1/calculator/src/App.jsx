import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./App.module.css";
import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";
const App = () => {
  let [textShow, setTextShow] = useState("");
  const handleClick = (event, buttonText) => {
    if (buttonText === "=") {
      const result = eval(textShow);
      setTextShow(result);
    } else if (buttonText === "C") {
      setTextShow("");
    } else {
      setTextShow(textShow + buttonText);
    }
  };
  return (
    <div className={styles.calculator}>
      <Display textShow={textShow}></Display>
      <ButtonsContainer handleClick={handleClick}></ButtonsContainer>
    </div>
  );
};
export default App;
