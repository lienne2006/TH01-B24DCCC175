import React, { useState } from 'react';
export default function TodoList() {
  const [task, setTask] = useState('');
  const [list, setList] = useState([]);
  return (
    <div>
      <h3>Bài 1</h3>
      <input value={task} onChange={e => setTask(e.target.value)} />
      <button onClick={() => { setList([...list, task]); setTask(''); }}>Thêm</button>
      <ul>{list.map((t, i) => <li key={i}>{t} <button onClick={() => setList(list.filter((_, idx) => idx !== i))}>Xóa</button></li>)}</ul>
    </div>
  );
}
