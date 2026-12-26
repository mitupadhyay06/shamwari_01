import React from "react";
import "./findsresort.scss";
import right from "../../../assets/logos/right.svg";
import PrivateGame from "../../../assets/images/Shamwari-Private-Game.jpg";
export default function FindsResort() {
  return (
    <div class="findsresort">
      <div class='antelope'></div>
      <div class="container">
        <div class="findsresort-content">
          <div class="findsresort-content-part">
            <div class="left-content">
              <div class="text">
                <p>A RARE FINDS RESORT</p>
                <h2>Where the wild finds you</h2>
                <div class="inside-text">
                  <p>
                    A Rare Finds resort, Shamwari Private Game Reserve is set in
                    South Africa’s Eastern Cape, where the rhythm shifts and the
                    wilderness stretches wide. Spanning 25,000 hectares of
                    restored wilderness, the reserve is shaped by conservation,
                    wildlife and the people who protect both. Six lodges and one
                    explorer camp sit within the landscape rather than apart
                    from it, offering a refined safari experience where
                    encounters unfold naturally and the land leads each stay.
                  </p>
                  <ul>
                    <li>
                      {/* <img src={right} alt="right"/> */}
                      Big Five territory​
                    </li>
                    <li>
                      {/* <img src={right} alt="right"/> */}
                      Where Five of South Africa’s nine biomes converge​
                    </li>
                    <li>
                      {/* <img src={right} alt="right"/> */}
                      25,000 hectares of private, malaria-free wilderness​
                    </li>
                    <li>
                      {/* <img src={right} alt="right"/> */}
                      Children age three and over are welcome on game
                      drives
                    </li>
                  </ul>
                </div>
                <div class="btn">
                  <div class="btn-alignment">
                    <a>
                      <span>Discover Shamwari</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class='right-content'>
              <img src={PrivateGame} alt="PrivateGame"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
