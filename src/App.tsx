import { useQuery } from '@tanstack/react-query'
import { useState } from "react";
import { getProducts } from './api';

// COMPONENTS
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import Badge from "@mui/material/Badge";
import { CircularProgress, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import {Drawer} from '@mui/material';
import Cart from "./components/cart/Cart";

// styles
import { Wrapper, StyledButton } from './App.styles';
import Item from './components/item/Item';

export type CartItemType={
  id:number;
  category:string;
  description:string;
  image:string;
  price:number;
  title:string;
  amount:number;
}


function App() {
  const [cartOpen,setCartOpen]=useState(false)
  const [cartItems,setCartItems]=useState([] as CartItemType[])

  const {isLoading,error,data}=useQuery<CartItemType[]>({
    queryKey:["products"],
    queryFn: getProducts,
})

  // console.log(data)

  const getTotalItems = (items: CartItemType[]) =>
    items.reduce((sum, item) => sum + item.amount, 0);

  const handleAddToCart = (clickedItem: CartItemType) =>setCartItems(prev=>{
    const isInTheCart=prev.find(cartItem=>cartItem.id === clickedItem.id)

    if(isInTheCart){
      return prev.map(item=>item.id ===clickedItem.id ? {...item,amount:item.amount+1} : item)
    }
    return [...prev,{...clickedItem,amount:1}]
  });

  const handleRemoveFromCart=(id:number)=>setCartItems(prev=>{
    return prev.reduce((a,item)=>{
      if(item.id===id){
        if(item.amount===1) return a
        return [...a,{...item,amount:item.amount-1}]
      }else{
        return [...a,item]
      }
      // inital state as [] to cast the type.
    },[] as CartItemType[])
  })

  // console.log(getTotalItems(cartItems))

  return (
      <>
          {isLoading && (
              <CircularProgress
                  sx={{
                      position: "fixed",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                  }}
                  size={"5rem"}
              />
          )}
          {error && <div>Something wrong with page loading...</div>}
          <Wrapper>
              {/* <Typography
                  variant="h2"
                  component="h1"
                  gutterBottom
                  sx={{ textAlign: "center", my: 4, fontWeight: "bold" }}
              >
                  Shopping
              </Typography> */}
              <Drawer
                  anchor="right"
                  open={cartOpen}
                  onClose={() => setCartOpen(false)}
                  onClick={() => console.log("clicked")}
              >
                  <Cart cartItems={cartItems} addToCart={handleAddToCart} removeFromCart={handleRemoveFromCart} />
              </Drawer>
              <div className="header">
                  <StyledButton onClick={() => setCartOpen(true)}>
                      <Badge
                          badgeContent={getTotalItems(cartItems)}
                          color="error"
                      >
                          <AddShoppingCartIcon />
                      </Badge>
                  </StyledButton>
              </div>

              <div className="content">
                  <Grid
                      container
                      spacing={4}
                      justifyContent="center"
                      alignItems="center"
                  >
                      {data?.map((item) => (
                          <Grid
                              key={item.id}
                              // xs={6}
                              // sm={3}
                              sx={{ display: "flex", justifyContent: "center" }}
                          >
                              <Item
                                  item={item}
                                  handleAddCart={handleAddToCart}
                              />
                          </Grid>
                      ))}
                  </Grid>
              </div>
          </Wrapper>
      </>
  );
}

export default App
