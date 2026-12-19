import "./BlockPicker.css"
import { useState } from "react"

export default function BlockPicker(){
    const [count, setCount] = useState(0)
    // Variable Name , Function Name = Initial Value
    function addBlock(){
        
        setCount(count + 1);
    }
    function removeBlock(){
        if(count > 0)
        {
            setCount(count-1);
        }
    }
    return(
        <div className="picker">
            <button type="button" onClick={removeBlock}>-</button>
            <span>{count}</span>
            <button type="button" onClick={addBlock}>+</button>

        </div>
    )
}