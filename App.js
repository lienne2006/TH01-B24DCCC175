import React, { useState } from 'react';
import TodoList from './BT/TodoList';
import ColorBox from './BT/ColorBox';
import ProductItem from './BT/ProductItem';
import Post from './BT/Post';
import QuizApp from './BT/QuizApp';

const products = [
  { name: 'Sách', price: 10000 },
  { name: 'Bút', price: 5000 },
  { name: 'Vở', price: 7000 },
];

export default function App() {
  const [color, setColor] = useState('');
  const [cart, setCart] = useState([]);
  const total = cart.reduce((s, p) => s + p.price, 0);

  return (
    <div style={{ padding: 20 }}>
      <TodoList />
      <hr />
      <h3>Bài 2</h3>
      {['red', 'blue', 'yellow'].map(c => (
        <button key={c} onClick={() => setColor(c)}>{c}</button>
      ))}
      <ColorBox color={color} />
      <hr />
      <h3>Bài 3</h3>
      {products.map(p => (
        <ProductItem key={p.name} product={p} onAdd={() => setCart([...cart, p])} />
      ))}
      <ul>{cart.map((i, idx) => <li key={idx}>{i.name} - {i.price}₫</li>)}</ul>
      <p>Tổng: {total}₫</p>
      <hr />
      <h3>Bài 4</h3>
      {['Học ReactJS có khó không?', 'Props và State là gì?', 'Lập trình web có vui không?']
        .map((q, i) => <Post key={i} content={q} />)}
      <hr />
      <h3>Bài 5</h3>
      <QuizApp />
    </div>
  );
}
