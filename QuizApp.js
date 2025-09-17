import React, { useState } from 'react';
const questions = [
  { q: 'ReactJS dùng để làm gì?', a: 1, o: ['Mobile App', 'Web UI', 'Hệ điều hành', 'Cơ sở dữ liệu'] },
  { q: 'JSX là gì?', a: 1, o: ['CSS', 'HTML trong JS', 'Framework', 'Thư viện'] },
  { q: 'State dùng để làm gì?', a: 0, o: ['Lưu dữ liệu động', 'Tạo giao diện', 'Kết nối API', 'Xử lý sự kiện'] },
];

export default function QuizApp() {
  const [ans, setAns] = useState(Array(3).fill(null));
  const [score, setScore] = useState(null);
  const submit = () => setScore(ans.filter((a, i) => a === questions[i].a).length);

  return (
    <div>
      {questions.map((q, i) => (
        <div key={i}>
          <p>{q.q}</p>
          {q.o.map((opt, j) => (
            <label key={j}>
              <input type="radio" checked={ans[i] === j} onChange={() => {
                const copy = [...ans]; copy[i] = j; setAns(copy);
              }} />
              {opt}
            </label>
          ))}
          {ans[i] !== null && <p style={{ color: ans[i] === q.a ? 'green' : 'red' }}>{ans[i] === q.a ? 'Đúng' : 'Sai'}</p>}
        </div>
      ))}
      <button onClick={submit}>Xem kết quả</button>
      {score !== null && <p>Bạn đúng {score}/{questions.length} câu</p>}
    </div>
  );
}
