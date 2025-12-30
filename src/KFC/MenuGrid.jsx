import React from "react";

class MenuGrid extends React.Component {
  render() {
    return (
       <div className="menu-grid">

        <div className="menu-card">
          <img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" />
          <p>CHICKEN BUCKETS</p>
        </div>

        <div className="menu-card">
          <img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" />
          <p>BURGERS</p>
        </div>

        <div className="menu-card">
          <img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" />
          <p>SNACKS</p>
        </div>

        <div className="menu-card">
          <img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" />
          <p>RICE BOWLZ</p>
        </div>

        <div className="menu-card">
          <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" />
          <p>BEVERAGE & DESSERTS</p>
        </div>

        <div className="menu-big-text">
          <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" />
        </div>

      </div>
    );
  }
}

export default MenuGrid;
