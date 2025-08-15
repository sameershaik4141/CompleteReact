export const Random = () => {
  let num = Math.random() * 1000;
  return (
    <h1 style={{ backgroundColor: "green" }}>
      Random number is:{Math.floor(num)}
    </h1>
  );
};
