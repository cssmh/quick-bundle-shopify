import {
    // Card,
    // Layout,
    // TextContainer,
    // Image,
    // Link,
    // Text,
    Page,
    Button,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation, Trans } from "react-i18next";
// import { trophyImage } from "../assets";
import React from "react";
// import { ProductsCard } from "../components";
import img from "../assets/deal.svg";
import { Link } from "react-router-dom";

export default function HomePage() {
    const { t } = useTranslation();
    return (
        <div className="bg-white max-w-5xl mx-auto">
            <Page narrowWidth>
                <TitleBar title={t("HomePage.title")} primaryAction={null} />
                {/* <Layout>
                <Layout.Section>
                    <Card sectioned>
                        <Stack
                            wrap={false}
                            spacing="extraTight"
                            distribution="trailing"
                            alignment="center"
                        >
                            <Stack.Item fill>
                                <TextContainer spacing="loose">
                                    <Text as="h2" variant="headingMd">
                                        {t("HomePage.heading")}
                                    </Text>
                                    <p>
                                        <Trans
                                            i18nKey="HomePage.yourAppIsReadyToExplore"
                                            components={{
                                                PolarisLink: (
                                                    <Link
                                                        url="https://polaris.shopify.com/"
                                                        external
                                                    />
                                                ),
                                                AdminApiLink: (
                                                    <Link
                                                        url="https://shopify.dev/api/admin-graphql"
                                                        external
                                                    />
                                                ),
                                                AppBridgeLink: (
                                                    <Link
                                                        url="https://shopify.dev/apps/tools/app-bridge"
                                                        external
                                                    />
                                                ),
                                            }}
                                        />
                                    </p>
                                    <p>
                                        {t("HomePage.startPopulatingYourApp")}
                                    </p>
                                    <p>
                                        <Trans
                                            i18nKey="HomePage.learnMore"
                                            components={{
                                                ShopifyTutorialLink: (
                                                    <Link
                                                        url="https://shopify.dev/apps/getting-started/add-functionality"
                                                        external
                                                    />
                                                ),
                                            }}
                                        />
                                    </p>
                                </TextContainer>
                            </Stack.Item>
                            <Stack.Item>
                                <div style={{ padding: "0 20px" }}>
                                    <Image
                                        source={trophyImage}
                                        alt={t("HomePage.trophyAltText")}
                                        width={120}
                                    />
                                </div>
                            </Stack.Item>
                        </Stack>
                    </Card>
                </Layout.Section>
                <Layout.Section>
                    <ProductsCard />
                </Layout.Section>
            </Layout> */}
            </Page>
            <div className="text-center min-h-[90vh]">
                <img src={img} className="mx-auto" alt="" />
                <p className="text-base font-semibold">
                    Your deals will show here
                </p>
                <p className="mb-5">
                    This is where you’ll create bundle deals for different
                    products and <br /> manage them.
                </p>
                <Link to="/template">
                    <Button variant="primary">Create a deal</Button>
                </Link>
            </div>
        </div>
    );
}
