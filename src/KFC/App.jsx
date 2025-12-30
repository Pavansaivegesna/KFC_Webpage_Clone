import React from "react";
import Header from "./Header";
import Home from "./Home";
import MenuGrid from "./MenuGrid";
import OffersSection from "./OffersSection";
import Footer from "./Footer";
import { offerData } from "./offerData";
export default class App extends React.Component{
  render(){
    return <>
    <Header/>
    <Home/>
    <MenuGrid/>
    <div className="red">
        <img id="redtape" src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Four_Freedoms_Flag_or_United_Nations_Honour_Flag_ca_1943-1948.svg/1200px-Four_Freedoms_Flag_or_United_Nations_Honour_Flag_ca_1943-1948.svg.png" alt="" />
      <p id="redp">Save More as you order</p>
      </div>
    <div style={{display:"flex", flexWrap:"wrap", gap:"20px", overflow:"auto"}}>
      {/* <OffersSection/> */}
    {offerData.map((data)=><OffersSection
    bannerImage={data.bannerImage}
    title={data.title}
    minOrderValue={data.minOrderValue}
    ctaText={data.ctaText}
    />)}
    </div>
    <Footer/>
    </>
  }
}