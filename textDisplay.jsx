import { useState } from 'react';
function TextDisplay() {
    const[currentDisplay, setDisplay] = useState("")

return (
<>
<input
type="text"
placeholder="Введите текст"
onChange={(event) => setDisplay(event.target.value)}
/>

<p>Вы ввели: {currentDisplay}</p>
</>
);
}
export default TextDisplay;