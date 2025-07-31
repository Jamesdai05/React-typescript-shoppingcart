import { useQuery } from '@tanstack/react-query'
import { useState } from "react";
import { getProducts } from './api';

// COMPONENTS
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import BadgeIcon from "@mui/icons-material/Badge";
import { CircularProgress, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";

import { LinearProgress, Drawer} from '@mui/material';

// styles
import { Wrapper } from './App.styles';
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

  console.log(data)

  const getTotalItems=()=>null

  const handleAddToCart = (clickedItem: CartItemType) => null;

  const handleRemoveFromCart=()=>null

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
              <div className="header">
                  <Typography
                      variant="h2"
                      component="h1"
                      gutterBottom
                      sx={{ textAlign: "center", my: 4, fontWeight: "bold" }}
                  >
                      Shopping
                  </Typography>
                  <Drawer anchor='right' open={cartOpen} onClose={()=>setCartOpen(false)} variant="permanent" sx={{display:"flex",alignItems:"center",width:"100px"}} onClick={()=>console.log("clicked")}>
                    <AddShoppingCartIcon />
                  </Drawer>
              </div>

              <div className="content">
                  <Grid container spacing={4}>
                      {data?.map((item) => (
                          <Grid
                              item
                              key={item.id}
                              xs={6}
                              sm={3}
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
