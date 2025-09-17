import React, { useState } from 'react';
export default function Post({ content }) {
  const [like, setLike] = useState(0), [dislike, setDislike] = useState(0);
  return (
    <div>
      <p>{content}</p>
      <button onClick={() => setLike(like + 1)}>👍 {like}</button>
      <button onClick={() => setDislike(dislike + 1)}>👎 {dislike}</button>
    </div>
  );
}
