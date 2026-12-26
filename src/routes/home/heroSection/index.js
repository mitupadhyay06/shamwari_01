import React from "react";
import "./hero.scss";
import video1 from '../../../assets/video/video.mp4'
export default function Herosection() {
  return (
    <div class="herosection">
      <div class='video'>
        <video src={video1} width={'100%'}autoPlay playsInline loop muted/>
      </div>
      <div class='text'>
        <h1>Shamwari Private Game Reserve</h1>
      </div>
    </div>
  );
}
