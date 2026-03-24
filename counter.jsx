import { useState } from 'react';
function SimpleCounter() {
    const [currentCount, setCount] = useState(0)
// Объявите состояние для счётчика
return (

 

<div>
<p>Текущее значение: {currentCount}</p>
<button onClick={() => setCount( currentCount +1)}>+1</button>
<button onClick={() => setCount(currentCount -1)}>-1</button>
<button onClick={() => setCount(0)}>Сброс</button>
</div>
    )

}
export default SimpleCounter;