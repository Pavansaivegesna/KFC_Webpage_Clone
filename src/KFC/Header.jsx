import React from "react";
import Loc from "./Loc";
import StartOrder from "./StartOrder";
export default class Header extends React.Component{
  render(){
     return (<>
      <Loc/>
      <header className="headSection">
       <img id="kfc_logo" src="https://lap-static-cdn.plm.com.co/images/places/KFC.webp" alt="KFC" />
       <span id="s1">Menu</span>
       <span id="s2">Deals</span>
       <button>Sign in</button>
       <img id="kfc_bucket" src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQAwHa1Q955ajLdgVxAI0AZKfcGP81nckbIUPKRizsypEc9suRp" alt="" />
      </header>
      <StartOrder/>
      </>
    );
  }
}