

import { useState } from 'react';

export default function Light() {
  const [color, setColor] = useState('red');

  const next = () =>
    setColor(color === 'red' ? 'yellow' : color === 'yellow' ? 'green' : 'red');

  return (
    <div onClick={next}>
      <div style={{ width: 50, height: 50, backgroundColor: 'red', opacity: color === 'red' ? 1 : 0.5 }} />
      <div style={{ width: 50, height: 50, backgroundColor: 'yellow', opacity: color === 'yellow' ? 1 : 0.5 }} />
      <div style={{ width: 50, height: 50, backgroundColor: 'green', opacity: color === 'green' ? 1 : 0.5 }} />
    </div>
  );
}