import React from "react";
import Herosection from "./heroSection";
import AirTagSection from "./air-tagSection";
import FindsResort from "./findsResortSection";
import WildernessSection from "./wildernessSection";
import ExperiencesSection from "./experiencesSection";
export default function HomeSection(){
    return(
        <div>
            <Herosection/>
            <AirTagSection/>
            <FindsResort/>
            <WildernessSection/>
            <ExperiencesSection/>
        </div>
    )
}