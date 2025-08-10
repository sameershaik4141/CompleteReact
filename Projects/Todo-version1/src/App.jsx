import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
const App = () => {
  return (
    <div>
      <h1>TodoApp</h1>
      <div className="container text-center mar">
        <div className="row align-items-center">
          <div className="col wid">
            <input 
              type="text"
              name=""
              placeholder="Enter your to do item"
              id=""
            />
          </div>
          <div className="col">
            <input type="date" name="" id="" />
          </div>
          <div className="col">
            <button type="button" className="btn btn-success mybtn">
              Add
            </button>
          </div>
        </div>
      </div>
      <div className="container text-center mar">
        <div className="row align-items-center">
          <div className="col wid">Buy Milk</div>
          <div className="col">21/10/2025</div>
          <div className="col">
            <button type="button" className="btn btn-danger mybtn">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default App;
