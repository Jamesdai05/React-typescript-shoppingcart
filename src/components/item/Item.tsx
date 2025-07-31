import { Button, Card } from "@mui/material"

// types
import { type CartItemType } from "../../App"


// styles
import { Wrapper } from "./Item.styles";
import type React from "react";


type ItemProp={
  item:CartItemType;
  handleAddCart:(clickedItem:CartItemType)=>void
}


const Item: React.FC<ItemProp> = ({item,handleAddCart}) => {
  return (
      <Wrapper>
          <img src={item.image} alt={item.title} />
          <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <h3>${item.price}</h3>
          </div>
          <Button
              variant="contained"
              onClick={() => handleAddCart(item)}
              color="info"
          >
              Add to Cart
          </Button>
      </Wrapper>
  );
}
export default Item