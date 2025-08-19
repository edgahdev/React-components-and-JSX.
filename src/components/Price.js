import product from "../product";

export default function Price() {
  return <p className="fw-bold fs-5 mb-3">${product.price.toFixed(2)}</p>;
}
