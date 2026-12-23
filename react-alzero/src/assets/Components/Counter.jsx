import { useState } from "react";

function Counter(){
        

    const[count, setCount] = useState(0)


    return(
        <>
        <button type="button" onClick={()=> setCount(count + 1)}>Increase</button>
        <span> {count} </span>
        <button type="button" onClick={()=> setCount(count - 1)}>Decrease</button>
        <br />
        </>
    )
}

export default Counter ;