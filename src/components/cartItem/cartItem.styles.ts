import styled from "styled-components";


export const Wrapper = styled.div`
  font-family: Arial, Helvetica, sans-serif;
  width:500px;
  display:flex;
  justify-content:space-around;
  /* flex-direction:column; */
  border-bottom:1px solid lightblue;
  padding:10px;
  margin:0 auto;
  margin-bottom:0.2rem;

  div {
    flex:1;
  }

  aside h3{
    margin:0.2em;
  }

  img {
    max-width:80px;
    object-fit:contain;
    margin-left:10px;
  }

  .buttons {
    display:flex;
    justify-content:space-between;
  }

  button {
    padding:0.5rem;
    font-size:1.2em;
  }

  .information{
    display: flex;
    justify-content:space-between;
  }

  .information p {
    font-size:1.2em;
  }
`