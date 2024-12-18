import { Button, Page } from "@shopify/polaris";
import React, { useState } from "react";
import img1 from "../assets/shirt.png";
import img2 from "../assets/shirt2.png";
import { Link } from "react-router-dom";
import FancyBadge from "../components/Templates/FancyBadge";
import Compact from "../components/Templates/Compact";
import ImageFreeGift from "../components/Templates/ImageFreeGift";
import Minimal from "../components/Templates/Minimal";
import ImagesSwatches from "../components/Templates/ImagesSwatches";
import BogoWithGift from "../components/Templates/BogoWithGift";
import Grid from "../components/Templates/Grid";
import Plain from "../components/Templates/Plain";
import Horizontal from "../components/Templates/Horizontal";

const Template = () => {
    const [selectedPlan, setSelectedPlan] = useState("Single");
    const [selectedSecondPlan, setSelectedSecondPlan] = useState("Single");
    const [selectedThirdPlan, setSelectedThirdPlan] = useState("Single");
    const [selectedFourthPlan, setSelectedFourthPlan] = useState("Single");
    const [selectedFifthPlan, setSelectedFifthPlan] = useState("Single");
    const [selectedSixPlan, setSelectedSixPlan] = useState("Single");
    const [selectedSevenPlan, setSelectedSevenPlan] = useState("Single");
    const [visibility, setVisibility] = useState("Single");
    const [selectedNinePlan, setSelectedNinePlan] = useState("Single");

    return (
        <Page
            title="Choose a template to start with"
            backAction={{ content: "Index", url: "/" }}
            subtitle="You can fully customize it later."
        >
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <FancyBadge
                        selectedPlan={selectedPlan}
                        setSelectedPlan={setSelectedPlan}
                    />
                    <Compact
                        selectedSecondPlan={selectedSecondPlan}
                        setSelectedSecondPlan={setSelectedSecondPlan}
                    />
                    <ImageFreeGift
                        selectedThirdPlan={selectedThirdPlan}
                        setSelectedThirdPlan={setSelectedThirdPlan}
                    />
                    <Minimal
                        selectedFourthPlan={selectedFourthPlan}
                        setSelectedFourthPlan={setSelectedFourthPlan}
                    />
                    <ImagesSwatches
                        selectedFifthPlan={selectedFifthPlan}
                        setSelectedFifthPlan={setSelectedFifthPlan}
                    />
                    <BogoWithGift
                        selectedSixPlan={selectedSixPlan}
                        setSelectedSixPlan={setSelectedSixPlan}
                    />
                    <Grid
                        selectedSevenPlan={selectedSevenPlan}
                        setSelectedSevenPlan={setSelectedSevenPlan}
                    />
                    <Plain
                        visibility={visibility}
                        setVisibility={setVisibility}
                    />
                    <Horizontal
                        selectedNinePlan={selectedNinePlan}
                        setSelectedNinePlan={setSelectedNinePlan}
                    />
                </div>
            </div>
        </Page>
    );
};

export default Template;
