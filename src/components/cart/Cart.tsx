import CartItem from "../cartItem/CartItem"
import { Wrapper } from "./cart.styles"

// type
import { type CartItemType } from "../../App"


type CartProps={
  cartItems: CartItemType[];
  addToCart:(item:CartItemType)=>void;
  removeFromCart:(id:number)=>void;
}


// const Cart:React.FC<CartProps> = (CartItems,addToCart,removeFromCart) => {
//   return (
//     <div>Cart</div>
//   )
// }

const Cart = ({cartItems, addToCart, removeFromCart}:CartProps) => {

    const calculateTotal=(cartItems:CartItemType[])=>{
      return cartItems.reduce((a,c)=>a + c.amount * c.price,0)
    }

    return (
    <Wrapper>
      <h2>Your shopping cart</h2>
      {cartItems?.length===0 && <p>No Items in the cart.</p>}
      {cartItems?.map((item:CartItemType)=><CartItem key={item.id} item={item} addToCart={addToCart} removeFromCart={removeFromCart}/>)}
      <h2 className="total">Total:${calculateTotal(cartItems).toFixed(2)}</h2>
    </Wrapper>);
};
export default Cart