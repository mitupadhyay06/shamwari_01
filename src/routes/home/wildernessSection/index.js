import React from "react";
import "./wilderness.scss";
import sariliboma from "../../../assets/images/Sarili-Boma.jpg";
export default function WildernessSection() {
  return (
    <div class="wilderness">
      <div class="elephant"></div>
      <div class="text-container">
        <div class="side-margin">
          <p>YOUR PRIVATE WILDERNESS</p>
          <h2>Six Lodges, One Explorer Camp, Many Landscapes</h2>
          <div class="inside-para">
            <p>
              Stays at Shamwari unfold across six lodges and an explorer camp,
              each positioned in relation to the land. Some sit high above open
              plains. Others settle into riverine bush, close to water where
              wildlife gathers. Generous suites, private decks and uninterrupted
              views create a sense of quiet luxury, where space, comfort and
              seclusion feel entirely natural to the setting. The experience
              shifts with the location, but the principle remains the same,
              space, privacy and proximity to what moves beyond the lodge.
            </p>
          </div>
          <div class="two-btn">
            <div class="btn">
              <a>
                <span>Explore</span>
              </a>
            </div>
            <div class="btn1">
              <a>
                <span>Reserve</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div class="image-container">
        <div class="outline">
          <img src={sariliboma} alt="sariliboma" />
        </div>
      </div>
    </div>
  );
}
