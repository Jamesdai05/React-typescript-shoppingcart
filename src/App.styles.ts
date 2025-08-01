import styled from "styled-components";
import { IconButton } from "@mui/material";

export const Wrapper =styled.div`
  /* display:flex;
  justify-content:center;
  align-items:center;
  width:100vw; */
  margin-top:40px;
  /* flex-direction:column; */

  .header {
    display:flex;
    justify-content:flex-end;
    width:100%;
    margin-bottom:20px;
  }

  .content{
    display:flex;
    justify-content:center;
    // width:100%;
    align-items:center;
    margin: 0 auto;
    // max-width: 1400px; /* limit max width */
    width: 100%;
  }
`

export const StyledButton = styled(IconButton)({
    position: "fixed",
    top: 0,
    right: "10px",
    zIndex: 1000,
});
