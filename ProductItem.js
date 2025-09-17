export default function ProductItem({ product, onAdd }) {
  return <div>{product.name} - {product.price}₫ <button onClick={onAdd}>Thêm vào giỏ</button></div>;
}
