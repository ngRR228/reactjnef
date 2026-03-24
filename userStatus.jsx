import { useState } from 'react';

function UserStatus() {

    const[status, setStatus] = useState('online')
// Объявите состояние для статуса
const toggleStatus = () => {
    setStatus(status === 'online' ? 'offline' : 'online')
// Меняйте статус на противоположный
};
return (
<div>
<p>Пользователь: <strong>Анна</strong> — статус: {status}</p>
<button onClick={toggleStatus}>
Переключить статус
</button>
</div>
);
}

export default UserStatus;