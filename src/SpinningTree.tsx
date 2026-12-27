import "./SpinningTree.css";
import tree from "./assets/tree.png";

export function SpinningTree() {
  return (
    <div className="wrapper">
      <img className="image" src={tree} />
      <h2 className="message">congrats you won!</h2>
    </div>
  )
}