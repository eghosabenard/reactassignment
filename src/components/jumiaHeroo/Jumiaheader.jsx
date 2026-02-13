import React from "react";
import "./JumiaHero.css";

const JumiaHeader = () => {
  return (
    <div className="jh-wrapper">
      <div className="jh-container">

        {/* Categories Sidebar */}
        <aside className="jh-sidebar">
          <ul>
            <li>Appliances</li>
            <li>Phones & Tablets</li>
            <li>Health & Beauty</li>
            <li>Home & Office</li>
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Supermarket</li>
            <li>Computing</li>
            <li>Baby Products</li>
            <li>Gaming</li>
            <li>Musical Instruments</li>
            <li>Other Categories</li>
          </ul>
        </aside>

        {/* Main Banner */}
        <section className="jh-banner">
          <div className="jh-text">
            <h1>Top deals<br />on TVs</h1>

            <div className="jh-price">
              Starting from <span>₦89,999</span>
            </div>

            <p>Exclusive to Jumia</p>
          </div>

          <img
            src="/images/tv-banner.png"
            alt="TV Deals"
            className="jh-image"
          />
        </section>

        {/* Right Promo Card */}
        <aside className="jh-promo">
          <h2>JUMIA</h2>
          <p>FORCE</p>
          <button>JOIN NOW</button>
        </aside>

      </div>
    </div>
  );
};

export default JumiaHeader;
