import { Random } from "./Random";
const App = () => {
  let add = (a, b) => {
    return a + b;
  };
  return (
    <>
      <h1 >
        The addition of 2 and 3 is {add(2, 3)}
      </h1>
      <Random ></Random>
      <Random></Random>
      <Random></Random>
      <Random></Random>
    </>
  );
};
export default App;
