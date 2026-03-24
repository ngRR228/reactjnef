import { useState } from 'react';

function PasswordToggle() {
// Объявите два состояния: для видимости пароля и для его значения
const[passwordValue, createPassword] = useState('');
const[showPassword, showSetPassword] = useState(false)
const toggleVisibility = () => {
// Меняйте булевое состояние видимости
showSetPassword(!showPassword)
};
return (
<div>
<input
type={showPassword ? 'text' : 'password' }
placeholder="Введите пароль"
value={passwordValue}
onChange={(e) => createPassword(e.target.value)}
/>

<button onClick={toggleVisibility}>
{showPassword ? 'hide' : 'show'}
</button>
</div>
);
}
export default PasswordToggle;