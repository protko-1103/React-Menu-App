//Individual rendering of specific menu items
import React from "react"

const MenuItem = ({items}) => {
return(
       <div className = "menu-item" id={items.itemId}>
        <span>${items.itemPrice}</span>
        <h2>{items.itemName}</h2>
        <p>{items.itemDescription}</p>
        <button>Add to Cart</button>
       </div>
);
}

export default MenuItem; 
