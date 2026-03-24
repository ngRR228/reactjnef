import { useState } from 'react';
function ColorChanger() {
    const [currentColor, setColor] = useState('white')
// Объявите состояние для цвета фона
return (
<div style={{
padding: '20px',
backgroundColor: currentColor,
border: '1px solid #ccc'
}}>
<h2>Цвет фона: {/* Отобразите текущий цвет */}</h2>
<button onClick={() => setColor('#cb0505ff')}>Красный</button>
<button onClick={() => setColor('#0551cbff')}>Синий</button>
</div>
);
}
export default ColorChanger;