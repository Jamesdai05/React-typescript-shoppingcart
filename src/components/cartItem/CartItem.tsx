import { Button } from "@mui/material"
// types
import { type CartItemType } from "../../App"
import { Wrapper } from "./cartItem.styles";




type ItemProps={
  item:CartItemType;
  addToCart:(item:CartItemType)=>void;
  removeFromCart:(id:number)=>void;
}


const CartItem = ({item,addToCart,removeFromCart}:ItemProps) => {
  return (
      <Wrapper>
          <div>
              <h3>{item.title}</h3>
              <div className="infomation">
                  <p>Price: ${item.price}</p>
                  <p>Total: ${Number(item.amount * item.price).toFixed(2)}</p>
              </div>
              <div className="buttons">
                  <Button
                      size="small"
                      disableElevation
                      variant="contained"
                      onClick={() => removeFromCart(item.id)}
                  >
                      -
                  </Button>
              </div>
              {item.amount}
              <div className="buttons">
                  <Button
                      size="small"
                      disableElevation
                      variant="contained"
                      onClick={() => addToCart(item)}
                  >
                      +
                  </Button>
              </div>
          </div>
          <img src={item.image} alt={item.title} />
      </Wrapper>
  );
}
export default CartItem