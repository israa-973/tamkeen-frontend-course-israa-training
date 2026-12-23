import "./productCard.css"
import { useState } from "react"

function ProductCard({title,price = 0, spical = false, challenges, lessons, descroption}) {
    const [isVis, setDescVis] = useState(false);

  return (
    <>
    <div className="productCard">
        
        {/* {spical ? <h4>is spical</h4> :null}     */}
    {/* {spical && <h3>is spical</h3>} */}
     {spical === true ? <h3>is spical</h3> : <br />}


        <h1 className="title">{title}</h1>
    {/* <span>price is: {price === 0 ? "Free" : `${price} $`}</span> */}
    {price === 0 ? <span>Free</span> : <span>{price} $</span>}
    <h2>{lessons === undefined ? "No Lessons" : `Lessons Count: ${lessons}`}</h2>

<p>{challenges === "yes" ? "Has Challenges" : "No Challenges"}</p>

{descroption && <button type="button" 
onClick={() => setDescVis(!isVis)}> 
{isVis ? "Hide" : "Show"}
</button>}

{isVis && <p>{descroption}</p>}

    </div>
    </>
  )
}

export default ProductCard