import {
    Page,
    Button,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation, Trans } from "react-i18next";
import React from "react";
import img from "../assets/deal.svg";

export default function HomePage() {
    const { t } = useTranslation();
    return (
        <div className="bg-white max-w-5xl mx-auto">
            <Page narrowWidth>
                <TitleBar title={t("HomePage.title")} primaryAction={null} />
            </Page>
            <div className="text-center min-h-[90vh]">
                <img src={img} className="mx-auto" alt="" />
                <p className="text-base font-semibold">Your deals will show here</p>
                <p className="mb-5">
                    This is where you’ll create bundle deals for different
                    products and manage them.
                </p>
                <Button variant="primary">Create a deal</Button>
            </div>
        </div>
    );
}