import {
    // Card,
    // Layout,
    // TextContainer,
    // Image,
    // Link,
    // Text,
    // Page,
    Button,
    Card,
    ProgressBar,
    Text,
} from "@shopify/polaris";
import { FaChartBar, FaEdit, FaCopy } from "react-icons/fa";
// import { TitleBar } from "@shopify/app-bridge-react";
import { useTranslation } from "react-i18next";
// import { trophyImage } from "../assets";
import React from "react";
// import { ProductsCard } from "../components";
import img from "../assets/deal.svg";
import check from "../assets/check.png";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { RiDeleteBinLine } from "react-icons/ri";

export default function HomePage() {
    const progress = 1;
    const { t } = useTranslation();
    const product = true;
    return (
        <div className="max-w-[1080px] mx-auto my-6">
            {/* <Page narrowWidth> */}
            {/* <TitleBar title={t("HomePage.title")} primaryAction={null} /> */}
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
            {/* </Page> */}
            {!product ? (
                <div className="bg-white text-center min-h-[90vh]">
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
            ) : (
                <div className="w-full">
                    <div className="flex items-center gap-5">
                        <div className="w-1/2">
                            <Card sectioned>
                                <div>
                                    <Text variant="headingSm" as="h6">
                                        <span className="flex items-center gap-3">
                                            Usage Overview
                                            <FaRegCircleQuestion />
                                        </span>
                                    </Text>
                                    <div className="mt-4">
                                        <ProgressBar progress={progress} />
                                        <div className="flex justify-between mt-1">
                                            <Text
                                                variant="bodySm"
                                                as="p"
                                                className="mt-2 text-center"
                                            >
                                                <span className="font-semibold">
                                                    $0.00 / ∞ added revenue this
                                                    month
                                                </span>
                                            </Text>
                                            <Text variant="bodySm" as="p">
                                                Resets on Jan 1
                                            </Text>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                        <div className="w-1/2 bg-white rounded-lg">
                            <div className="p-3 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="font-medium text-gray-600">
                                        This month’s added revenue
                                    </p>
                                    <p className="text-2xl font-semibold">
                                        PKR 0.00
                                    </p>
                                    <p className="text-base text-gray-600">
                                        $0.00
                                    </p>
                                </div>
                                <div>
                                    <p className="font-medium text-gray-600">
                                        All time added revenue
                                    </p>
                                    <p className="text-2xl font-semibold">
                                        PKR 0.00
                                    </p>
                                    <p className="text-base text-gray-600">
                                        $0.00
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center my-5">
                            <h1 className="font-bold text-xl">Bundle deals</h1>
                            <Link to="/template">
                                <Button variant="primary">Add new deals</Button>
                            </Link>
                        </div>
                        <div className="bg-white shadow-md rounded-xl">
                            <div className="flex flex-col">
                                <div className="p-3 bg-[#f7f7f7] flex gap-4 justify-start font-semibold border-b rounded-t-xl text-[#555555]">
                                    <div className="w-1/6">Deal</div>
                                    <div className="w-3/6">Stats</div>
                                    <div className="w-2/6">Actions</div>
                                </div>
                                <div className="p-3 flex items-center gap-6">
                                    <div className="w-1/6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold">
                                                    Bundle
                                                </p>
                                                <p className="text-[#555555]">
                                                    All Products
                                                </p>
                                            </div>
                                            <p className="bg-[#b4fed2] px-2 rounded-lg text-[#29905d]">
                                                Active
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-3/6">
                                        <div className="flex flex-wrap gap-5 text-sm">
                                            <div>
                                                <p className="text-[#6c6c6c]">
                                                    Visitors
                                                </p>
                                                <p className="font-medium text-[#555555]">
                                                    0
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[#6c6c6c]">
                                                    CR{" "}
                                                </p>
                                                <p className="font-medium text-[#555555]">
                                                    0%
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[#6c6c6c]">
                                                    {" "}
                                                    Bundles{" "}
                                                </p>
                                                <p className="font-medium text-[#555555]">
                                                    0%
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[#6c6c6c]">
                                                    AOV{" "}
                                                </p>
                                                <p className="font-medium text-[#555555]">
                                                    PKR 0.00
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[#6c6c6c]">
                                                    Added Revenue
                                                </p>
                                                <p className="font-medium text-[#555555]">
                                                    PKR 0.00
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[#6c6c6c]">
                                                    Total Revenue{" "}
                                                </p>
                                                <p className="font-medium text-[#555555]">
                                                    PKR 0.00
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-2/6">
                                        <div className="inline-flex items-center gap-3 mt-2">
                                            <Button>Run A/B Test</Button>
                                            <div className="relative group border p-1">
                                                <FaChartBar className="text-gray-600 text-lg hover:text-gray-800 cursor-pointer" />
                                                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-gray-700 text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100">
                                                    Analytics
                                                </span>
                                            </div>
                                            <div className="relative group border p-1">
                                                <FaEdit className="text-gray-600 text-lg hover:text-gray-800 cursor-pointer" />
                                                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-gray-700 text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100">
                                                    Edit
                                                </span>
                                            </div>
                                            <div className="relative group border p-1">
                                                <FaCopy className="text-gray-600 text-lg hover:text-gray-800 cursor-pointer" />
                                                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-gray-700 text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100">
                                                    Duplicate
                                                </span>
                                            </div>
                                            <div className="relative group border p-1">
                                                <RiDeleteBinLine className="text-gray-600 text-lg hover:text-gray-800 cursor-pointer" />
                                                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-gray-700 text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100">
                                                    Delete
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full bg-white shadow-md rounded-lg p-4 mt-4">
                        <h1 className="font-bold mb-2">
                            Check out our new app!
                        </h1>
                        <div className="flex">
                            <div className="w-2/6 flex items-center gap-3">
                                <img
                                    src={check}
                                    className="w-14 rounded-md"
                                    alt="App Logo"
                                />
                                <div>
                                    <p className="text-base font-semibold">
                                        Kaching Post Purchase Upsell
                                    </p>
                                    <p className="flex items-center gap-1 text-gray-500">
                                        <FaStar className="text-lg text-yellow-500" />{" "}
                                        5.0 (53 reviews)
                                    </p>
                                </div>
                            </div>
                            <div className="w-4/6 pl-4">
                                <p className="text-sm text-gray-500 w-[87%]">
                                    Offer one-click upsells after checkout to
                                    boost your AOV even further. Easy setup,
                                    seamless personalization. If you love our
                                    bundle app, you will love this as well!
                                </p>
                            </div>
                        </div>
                        <div className="mt-5">
                            <Button fullWidth className="mt-4">
                                See on App store
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
