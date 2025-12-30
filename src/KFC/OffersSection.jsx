import React from "react";

class OffersSection extends React.Component {
  constructor(props){
    super(props)
  }
  render() {
    return (<>

      <div className="offers-section">
           <div className="offer-card">
             <img src={this.props.bannerImage} alt="" />
            <h4>{this.props.title}</h4>
            <p>Min. order Value{this.props.minOrderValue}</p>
            <button>{this.props.ctaText}</button>
           </div>

        {/* <div className="offer-card">
          <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87" />
          <h4>FREE CLASSIC ZINGER</h4>
          <p>Min. Order Value 499</p>
          <button>Apply Offer</button>
        </div> */}

        {/* <div className="offer-card">
          <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87" />
          <h4>2 PC HOT & CRISPY @ RS 99</h4>
          <p>Min. Order Value 499</p>
          <button>Apply Offer</button>
        </div>

        <div className="offer-card">
          <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=75.87" />
          <h4>UPTO RS 100 OFF</h4>
          <p>Min. Order Value 699</p>
          <button>Apply Offer</button>
        </div>

        <div className="offer-card">
          <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=75.87" />
          <h4>RS 75 OFF</h4>
          <p>Min. Order Value 599</p>
          <button>Apply Offer</button>
        </div>

         <div className="offer-card">
          <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" />
          <h4>FREE VEG ZINGER</h4>
          <p>Min. Order Value 499</p>
          <button>Apply Offer</button>
        </div> */}
      </div>
    </>);
  }
}

export default OffersSection;
