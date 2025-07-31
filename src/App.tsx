import { useQuery } from '@tanstack/react-query'
import { useState } from "react";
import { getProducts } from './api';

// COMPONENTS
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import BadgeIcon from "@mui/icons-material/Badge";
import { CircularProgress } from "@mui/material";

import { Grid,LinearProgress, Drawer } from '@mui/material';

// styles
import { Wrapper } from './App.styles';
import { WidthFull } from '@mui/icons-material';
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

  const {isLoading,error,data}=useQuery<CartItemType[]>({
    queryKey:["products"],
    queryFn: getProducts,
})

  console.log(data)

  const getTotalItems=()=>null

  const handleAddToCart=()=>null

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
          <div>
              <h1>Shopping</h1>
              {data?.map(item=><Item key={item.id} item={item} handleAddCart={handleAddToCart}/>)}
          </div>
      </>
  );
}

export default App
