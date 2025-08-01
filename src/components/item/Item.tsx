import { Button, Typography } from "@mui/material"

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
              <Typography
              variant="h4"
              component="h4"
              noWrap={true}>{item.title}</Typography>
              <Typography
                component="p"
                noWrap={false}>{item.description.slice(0,150)}</Typography>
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