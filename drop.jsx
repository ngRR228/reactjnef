
import { useState } from 'react'

function Dropdown (){

const [isShow, setIsShow ] = useState()

    return(
        <>
<button onClick={()=> setIsShow(!isShow)} >
    
        {isShow ? 'скрыть' : 'раскрыть'}
</button>   
       {isShow ?  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor dolorem sapiente perspiciatis, est accusamus magnam. Mollitia quibusdam eaque non ipsum ab aliquid sapiente magnam, dolorum laudantium magni quisquam dicta nisi.</p> : null}
        </>
    )
}

export default Dropdown;