import React from "react";
import "./experiences.scss";
import highres from "../../../assets/images/Reserve_High-Res.jpg";
import highres1 from "../../../assets/images/Reserve_High-Res1.jpg";
import highres2 from "../../../assets/images/Reserve_High-Res2.jpg";
export default function ExperiencesSection() {
  return (
    <div class="experiences">
      <div class="experiences-container">
        <div class="columns">
          <div class="columns-left">
            <div class="left-columns">
              <p>The Shamwari Experiences</p>
              <h2>The stay, as it unfolds</h2>
              <div class="inside-para">
                <p>
                  No two stays follow the same rhythm. Seasons shift. Wilderness
                  moves. Each visit is shaped by what the land offers at the
                  moment. Explore itineraries that respond to this, from family
                  stays to slower, more private escapes across the reserve.
                </p>
              </div>
              <div class="btn">
                <div class="btn-content">
                  <a>
                    <span>Explore Packages</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div class="columns-right">
            <div class="right-columns">
              <div class="images-container">
                <div class="one-img">
                  <img src={highres} alt="highres" />
                </div>
                <div class="two-img">
                  <img src={highres1} alt="highres1" class="img1" />
                  <img src={highres2} alt="highres2" class="img2" />
                </div>
              </div>
            </div>
          </div>
          <div class='lion-img'></div>
        </div>
      </div>
    </div>
  );
}
