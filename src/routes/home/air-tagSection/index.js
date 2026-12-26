import React from "react";
import './airtag.scss'
import generative from '../../../assets/logos/Generative_Object.svg'
export default function AirTagSection(){
    return(
        <div class='header-air-tag'>
            <a>
                <img src={generative} alt="generative"/>
                <span>Shamwari Air Shuttle</span>
            </a>
        </div>
    )
}