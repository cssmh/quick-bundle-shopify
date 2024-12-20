import { Button, RangeSlider, ColorPicker } from "@shopify/polaris";
import React, { useEffect, useRef, useState } from "react";
import check from "../assets/check.png";
import { CiSettings, CiShoppingTag } from "react-icons/ci";
import { MdOutlineFileCopy } from "react-icons/md";
import { RiDeleteBin6Line, RiListSettingsLine } from "react-icons/ri";
import {
    FaArrowDown,
    FaChevronDown,
    FaChevronUp,
    FaPlus,
    FaStar,
} from "react-icons/fa";
import { TbCircleDashedPercentage } from "react-icons/tb";
import { useLocation, useSearchParams } from "react-router-dom";
import FancyBadgeTemplate from "../components/CustomizeTemplates/FancyBadgeTemplate";
import CompactTemplate from "../components/CustomizeTemplates/CompactTemplate";
import ImageWithFreeGiftTemplate from "../components/CustomizeTemplates/ImageWithFreeGiftTemplate";
import MinimalTemplate from "../components/CustomizeTemplates/MinimalTemplate";
import ImagesAndSwatchesTemplate from "../components/CustomizeTemplates/ImagesAndSwatchesTemplate";
import BogoWithFreeGiftTemplate from "../components/CustomizeTemplates/BogoWithFreeGiftTemplate";
import GridTemplate from "../components/CustomizeTemplates/GridTemplate";
import PlainTemplate from "../components/CustomizeTemplates/PlainTemplate";
import HorizontalTemplate from "../components/CustomizeTemplates/HorizontalTemplate";

const Customize = () => {
    const { state } = useLocation();
    const [searchParams] = useSearchParams();
    console.log("fake data", state);
    const templateName = searchParams.get("template");

    const [isExpanded, setIsExpanded] = useState(true);
    const [isExpandedOne, setIsExpandedOne] = useState(true);
    const [isExpandedTwo, setIsExpandedTwo] = useState(true);
    const [isExpandedThird, setIsExpandedThird] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState("Single");
    const [visibility, setVisibility] = useState("All products");
    const [selectedColor, setSelectedColor] = useState(null);
    const [blockTitle, setBlockTitle] = useState("BUNDLE & SAVE");

    const handleInputChange = (value) => {
        setBlockTitle(value);
    };

    const colorPickerRef = useRef(null);
    const [colorBoxes, setColorBoxes] = useState([
        "#ededed",
        "#ffffff",
        "#000000",
        "#000000",
        "#000000",
        "#555555",
        "#000000",
        "#555555",
        "#e5e5e5",
        "#000000",
        "#000000",
        "#ffffff",
        "#b2b2b2",
        "#000000",
        "#000000",
        "#ffffff",
        "#b2b6ba",
        "#000000",
        "#b2b6ba",
        "#000000",
    ]);

    const toggleExpand = () => {
        setIsExpanded((prev) => !prev);
    };

    const toggleExpandOne = () => {
        setIsExpandedOne((prev) => !prev);
    };

    const toggleExpandTwo = () => {
        setIsExpandedTwo((prev) => !prev);
    };

    const toggleExpandThird = () => {
        setIsExpandedThird((prev) => !prev);
    };

    const [color, setColor] = useState({
        hue: 120,
        brightness: 1,
        saturation: 1,
    });

    const [opacity, setOpacity] = useState(1);

    const handleColorBoxClick = (index) => {
        setSelectedColor(index);
    };

    const handleColorChange = (newColor) => {
        setColor(newColor);
        const updatedColor = `hsl(${newColor.hue}, ${newColor.saturation * 100}%, ${newColor.brightness * 100}%)`;
        const updatedColorBoxes = [...colorBoxes];
        updatedColorBoxes[selectedColor] = updatedColor;
        setColorBoxes(updatedColorBoxes);
    };

    const handleColorCodeChange = (e) => {
        const newColor = e.target.value;
        const updatedColorBoxes = [...colorBoxes];
        updatedColorBoxes[selectedColor] = newColor;
        setColorBoxes(updatedColorBoxes);
    };

    const handleOpacityChange = (e) => {
        const newOpacity = e.target.value;
        setOpacity(newOpacity);

        const updatedColor = `hsla(${color.hue}, ${color.saturation * 100}%, ${color.brightness * 100}%, ${newOpacity})`;
        const updatedColorBoxes = [...colorBoxes];
        updatedColorBoxes[selectedColor] = updatedColor;
        setColorBoxes(updatedColorBoxes);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                colorPickerRef.current &&
                !colorPickerRef.current.contains(event.target)
            ) {
                setSelectedColor(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const colorOptions = [
        "Cards background",
        "Selected background",
        "Border color",
        "Block title",
        "Title",
        "Subtitle",
        "Price",
        "Full price",
        "Label background",
        "Label text",
        "Badge background",
        "Badge text",
        "Gift background",
        "Gift text",
        "Gift selected background",
        "Gift selected text",
        "Upsell background",
        "Upsell text",
        "Upsell selected background",
        "Upsell selected text",
    ];

    const [selectedProducts, setSelectedProducts] = useState([]);
    const [selectedCollections, setSelectedCollections] = useState([]);

    const handleProductPicker = async (visibilityOption) => {
        try {
            let pickerType = "product";
            let preselected = selectedProducts;
            if (visibilityOption === "Products in selected collections") {
                pickerType = "collection";
                preselected = selectedCollections;
            }

            const selectedItems = await window.shopify.resourcePicker({
                type: pickerType,
                action: "select",
                multiple: true,
                filter: {
                    variants: false,
                },
                selectionIds: preselected,
            });

            if (selectedItems) {
                if (pickerType === "product") {
                    const products = selectedItems.map((item) => ({
                        id: item.id,
                        title: item.title,
                        handle: item.handle,
                        image: item.images[0]?.originalSrc,
                    }));
                    setSelectedProducts(products);
                } else if (pickerType === "collection") {
                    const collections = selectedItems.map((item) => ({
                        id: item.id,
                        title: item.title,
                    }));
                    setSelectedCollections(collections);
                }
            }
        } catch (error) {
            console.error("Error selecting items:", error);
        }
    };

    const renderTemplate = () => {
        switch (templateName) {
            case "fancy-badge":
                return (
                    <FancyBadgeTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "compact":
                return (
                    <CompactTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "image-with-free-gift":
                return (
                    <ImageWithFreeGiftTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "minimal":
                return (
                    <MinimalTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "images-and-swatches":
                return (
                    <ImagesAndSwatchesTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "bogo-with-free-gift":
                return (
                    <BogoWithFreeGiftTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "grid":
                return (
                    <GridTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "plain":
                return (
                    <PlainTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
            case "horizontal":
                return (
                    <HorizontalTemplate
                        blockTitle={blockTitle}
                        selectedPlan={selectedPlan}
                        colorBoxes={colorBoxes}
                        setSelectedPlan={setSelectedPlan}
                    />
                );
        }
    };
    const [isSticky, setIsSticky] = useState(false);
    const sidebarRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const sidebar = sidebarRef.current;

            if (sidebar) {
                const rect = sidebar.getBoundingClientRect();
                const sidebarHeight = rect.height;
                const viewportHeight = window.innerHeight;

                if (rect.top <= 20) {
                    if (
                        window.scrollY + viewportHeight >=
                        sidebarHeight + rect.top
                    ) {
                        setIsSticky(true);
                    } else {
                        setIsSticky(false);
                    }
                } else {
                    setIsSticky(false);
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className="pb-5">
            <div className="flex flex-col md:flex-row gap-6 px-6">
                <div className="w-full md:w-1/2 rounded-lg space-y-4">
                    <div className="bg-white p-4 rounded-xl">
                        <button
                            onClick={toggleExpand}
                            className="flex items-center gap-1 text-base font-semibold text-gray-800"
                        >
                            <CiSettings className="text-xl" /> Settings & Style
                            <p className="text-gray-600">
                                {isExpanded ? (
                                    <FaChevronUp className="text-sm" />
                                ) : (
                                    <FaChevronDown className="text-sm" />
                                )}
                            </p>
                        </button>
                        {isExpanded && (
                            <div className="bg-white mt-2">
                                <div className="border-b pb-4">
                                    <label className="block text-sm font-semibold mb-1">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="Bundle"
                                        className="w-full p-[6px] border border-gray-800 rounded-lg"
                                    />
                                </div>
                                <div className="border-b pb-3">
                                    <label className="block text-sm font-semibold mb-1">
                                        Block Title
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="BUNDLE & SAVE"
                                        onChange={(e) =>
                                            handleInputChange(e.target.value)
                                        }
                                        className="w-full p-[6px] border border-gray-800 rounded-lg"
                                    />
                                </div>
                                <div className="mt-2">
                                    <label className="block text-sm font-bold text-gray-600 mb-2">
                                        Visibility
                                    </label>
                                    <div className="space-y-2">
                                        {[
                                            "All products",
                                            "All products except selected",
                                            "Specific selected products",
                                            "Products in selected collections",
                                        ].map((option, index) => (
                                            <label
                                                key={index}
                                                className="flex items-center gap-2 cursor-pointer"
                                            >
                                                <input
                                                    type="radio"
                                                    name="visibility"
                                                    value={option}
                                                    checked={
                                                        visibility === option
                                                    }
                                                    onChange={() =>
                                                        setVisibility(option)
                                                    }
                                                    className="radio accent-black"
                                                    style={{
                                                        transform: "scale(1.5)",
                                                    }}
                                                />
                                                <span className="text-gray-600">
                                                    {option}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                    {visibility !== "All products" && (
                                        <div className="border-b pb-4 mt-3">
                                            <Button
                                                onClick={() =>
                                                    handleProductPicker(
                                                        visibility,
                                                    )
                                                }
                                                fullWidth
                                                variant="primary"
                                            >
                                                {visibility.includes(
                                                    "collections",
                                                )
                                                    ? "Select collections"
                                                    : "Select products"}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-3 border-b pb-4 mt-2">
                                    <label className="block text-sm font-bold text-gray-600">
                                        Active Dates
                                    </label>
                                    <div className="flex gap-4">
                                        <input
                                            type="date"
                                            className="w-1/2 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                        />
                                        <input
                                            type="date"
                                            className="w-1/2 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                        />
                                    </div>
                                </div>
                                <div className="border-b pb-4">
                                    <h3 className="font-bold text-gray-700">
                                        Variants
                                    </h3>
                                    <div className="space-y-2 mt-2">
                                        <label className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                className="checkbox"
                                            />
                                            <span>
                                                Let customers choose different
                                                variants for each item
                                            </span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                className="checkbox"
                                            />
                                            <span>
                                                Hide theme variant picker
                                            </span>
                                        </label>
                                    </div>
                                    <div className="w-full flex gap-4 mt-4">
                                        <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                            <MdOutlineFileCopy /> Add Swatches
                                        </button>
                                        <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                            <RiListSettingsLine /> Set Default
                                            Variants
                                        </button>
                                    </div>
                                </div>
                                <div className="border-b pb-4">
                                    <h3 className="font-bold text-gray-700">
                                        Pricing
                                    </h3>
                                    <div className="space-y-2 mt-2">
                                        <label className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                className="checkbox"
                                            />
                                            <span>Show prices per item</span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                className="checkbox"
                                            />
                                            <span>
                                                Use product compare-at price
                                            </span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input
                                                type="checkbox"
                                                className="checkbox"
                                            />
                                            <span>Price rounding</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="border-b pb-4">
                                    <h3 className="font-bold text-gray-700">
                                        Cart
                                    </h3>
                                    <label className="flex items-center space-x-2 mt-2">
                                        <input
                                            type="checkbox"
                                            className="checkbox"
                                        />
                                        <span>
                                            Skip cart and go to checkout
                                            directly
                                        </span>
                                    </label>
                                </div>
                                <div className="border-b pb-4">
                                    <h3 className="mb-2 font-bold text-gray-700">
                                        Style
                                    </h3>
                                    <div className="flex w-full justify-center gap-4">
                                        <p className="w-1/2">
                                            <RangeSlider
                                                label="Corner radius"
                                                value="32"
                                                output
                                            />
                                        </p>
                                        <p className="w-1/2">
                                            <RangeSlider
                                                label="Spacing"
                                                value="32"
                                                output
                                            />
                                        </p>
                                    </div>
                                </div>
                                <div className="border-b pb-4">
                                    <h3 className="mb-4 font-bold text-gray-700">
                                        Colors
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {colorOptions.map((label, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center space-x-2 rounded-md relative"
                                            >
                                                <div
                                                    className="w-16 h-8 border rounded-md"
                                                    style={{
                                                        backgroundColor:
                                                            colorBoxes[index],
                                                    }}
                                                    onClick={() =>
                                                        handleColorBoxClick(
                                                            index,
                                                        )
                                                    }
                                                ></div>
                                                <span className="text-sm text-gray-700">
                                                    {label}
                                                </span>
                                                {selectedColor === index && (
                                                    <div
                                                        ref={colorPickerRef}
                                                        className="absolute top-full left-0 right-0 z-10"
                                                    >
                                                        <div className="bg-white p-4 border rounded-md shadow-lg">
                                                            <ColorPicker
                                                                onChange={
                                                                    handleColorChange
                                                                }
                                                                color={color}
                                                                allowAlpha
                                                            />
                                                            <div className="mt-4 space-y-4">
                                                                <div className="flex space-x-4">
                                                                    <div className="flex-1">
                                                                        <input
                                                                            type="text"
                                                                            id="colorCode"
                                                                            value={
                                                                                colorBoxes[
                                                                                    selectedColor
                                                                                ]
                                                                            }
                                                                            onChange={
                                                                                handleColorCodeChange
                                                                            }
                                                                            className="mt-1 p-2 w-full border rounded-md"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="border-b pb-4">
                                    <h3 className="mb-2 font-bold text-gray-700">
                                        Typography
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <h3 className="mb-2 font-bold text-gray-700">
                                                Block title
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="price"
                                                    id="price"
                                                    defaultValue={11}
                                                    className="w-full p-2 border border-gray-500 rounded-lg"
                                                />
                                                <select className="w-full p-2 border border-gray-500 rounded-md text-gray-700 focus:outline-none">
                                                    <option value="light">
                                                        Light
                                                    </option>
                                                    <option value="light-italic">
                                                        Light Italic
                                                    </option>
                                                    <option value="regular">
                                                        Regular
                                                    </option>
                                                    <option value="italic">
                                                        Italic
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="medium-italic">
                                                        Medium Italic
                                                    </option>
                                                    <option value="bold">
                                                        Bold
                                                    </option>
                                                    <option value="bold-italic">
                                                        Bold Italic
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 font-bold text-gray-700">
                                                Title
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="price"
                                                    id="price"
                                                    defaultValue={11}
                                                    className="w-full p-2 border border-gray-500 rounded-lg"
                                                />
                                                <select className="w-full p-2 border border-gray-500 rounded-md text-gray-700 focus:outline-none">
                                                    <option value="light">
                                                        Light
                                                    </option>
                                                    <option value="light-italic">
                                                        Light Italic
                                                    </option>
                                                    <option value="regular">
                                                        Regular
                                                    </option>
                                                    <option value="italic">
                                                        Italic
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="medium-italic">
                                                        Medium Italic
                                                    </option>
                                                    <option value="bold">
                                                        Bold
                                                    </option>
                                                    <option value="bold-italic">
                                                        Bold Italic
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 font-bold text-gray-700">
                                                Subtitle
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="price"
                                                    id="price"
                                                    defaultValue={11}
                                                    className="w-full p-2 border border-gray-500 rounded-lg"
                                                />
                                                <select className="w-full p-2 border border-gray-500 rounded-md text-gray-700 focus:outline-none">
                                                    <option value="light">
                                                        Light
                                                    </option>
                                                    <option value="light-italic">
                                                        Light Italic
                                                    </option>
                                                    <option value="regular">
                                                        Regular
                                                    </option>
                                                    <option value="italic">
                                                        Italic
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="medium-italic">
                                                        Medium Italic
                                                    </option>
                                                    <option value="bold">
                                                        Bold
                                                    </option>
                                                    <option value="bold-italic">
                                                        Bold Italic
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 font-bold text-gray-700">
                                                Label
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="price"
                                                    id="price"
                                                    defaultValue={11}
                                                    className="w-full p-2 border border-gray-500 rounded-lg"
                                                />
                                                <select className="w-full p-2 border border-gray-500 rounded-md text-gray-700 focus:outline-none">
                                                    <option value="light">
                                                        Light
                                                    </option>
                                                    <option value="light-italic">
                                                        Light Italic
                                                    </option>
                                                    <option value="regular">
                                                        Regular
                                                    </option>
                                                    <option value="italic">
                                                        Italic
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="medium-italic">
                                                        Medium Italic
                                                    </option>
                                                    <option value="bold">
                                                        Bold
                                                    </option>
                                                    <option value="bold-italic">
                                                        Bold Italic
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 font-bold text-gray-700">
                                                Gift
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="price"
                                                    id="price"
                                                    defaultValue={11}
                                                    className="w-full p-2 border border-gray-500 rounded-lg"
                                                />
                                                <select className="w-full p-2 border border-gray-500 rounded-md text-gray-700 focus:outline-none">
                                                    <option value="light">
                                                        Light
                                                    </option>
                                                    <option value="light-italic">
                                                        Light Italic
                                                    </option>
                                                    <option value="regular">
                                                        Regular
                                                    </option>
                                                    <option value="italic">
                                                        Italic
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="medium-italic">
                                                        Medium Italic
                                                    </option>
                                                    <option value="bold">
                                                        Bold
                                                    </option>
                                                    <option value="bold-italic">
                                                        Bold Italic
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="mb-2 font-bold text-gray-700">
                                                Upsell
                                            </h3>
                                            <div className="flex items-center gap-1">
                                                <input
                                                    type="number"
                                                    name="price"
                                                    id="price"
                                                    defaultValue={11}
                                                    className="w-full p-2 border border-gray-500 rounded-lg"
                                                />
                                                <select className="w-full p-2 border border-gray-500 rounded-md text-gray-700 focus:outline-none">
                                                    <option value="light">
                                                        Light
                                                    </option>
                                                    <option value="light-italic">
                                                        Light Italic
                                                    </option>
                                                    <option value="regular">
                                                        Regular
                                                    </option>
                                                    <option value="italic">
                                                        Italic
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="medium-italic">
                                                        Medium Italic
                                                    </option>
                                                    <option value="bold">
                                                        Bold
                                                    </option>
                                                    <option value="bold-italic">
                                                        Bold Italic
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Bar #1 - Single */}
                    <div className="bg-white p-4 rounded-xl">
                        <button
                            onClick={toggleExpandOne}
                            className="w-full flex justify-between text-base font-semibold text-gray-800"
                        >
                            <div className="flex items-center gap-1">
                                <TbCircleDashedPercentage className="text-xl" />{" "}
                                Bar #1 - Single
                                <p className="text-gray-600">
                                    {isExpandedOne ? (
                                        <FaChevronUp className="text-sm" />
                                    ) : (
                                        <FaChevronDown className="text-sm" />
                                    )}
                                </p>
                            </div>
                            <span className="flex items-center gap-2">
                                <FaArrowDown />
                                <RiDeleteBin6Line />
                            </span>
                        </button>
                        {isExpandedOne && (
                            <div className="mt-3">
                                <form className="grid grid-cols-6 gap-3">
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="quantity"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Quantity
                                        </label>
                                        <input
                                            type="number"
                                            id="quantity"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="1"
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="title"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="Single"
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="subtitle"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Subtitle
                                        </label>
                                        <input
                                            type="text"
                                            id="subtitle"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="Enter subtitle"
                                        />
                                    </div>

                                    {/* Price Option */}
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="price"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Price Option
                                        </label>
                                        <select
                                            id="price"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        >
                                            <option>Select price</option>
                                            <option>
                                                Discount % (e.g. 25% off)
                                            </option>
                                            <option>
                                                Discount PKR % (e.g. PKR10 off)
                                            </option>
                                            <option>
                                                Specific % (e.g. 25% off)
                                            </option>
                                        </select>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="price"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Discount per item
                                        </label>
                                        <input
                                            type="text"
                                            id="subtitle"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="%"
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="badge-text"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Badge Text
                                        </label>
                                        <input
                                            type="text"
                                            id="badge-text"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="badge-style"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Badge Style
                                        </label>
                                        <select
                                            id="badge-style"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        >
                                            <option>Select style</option>
                                            <option>Simple</option>
                                            <option>Most Popular</option>
                                        </select>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="label"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Label
                                        </label>
                                        <input
                                            type="text"
                                            id="label"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="Enter label"
                                        />
                                    </div>
                                    <div className="col-span-3 flex items-center space-x-2 mt-5">
                                        <input
                                            type="checkbox"
                                            id="selected-by-default"
                                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label
                                            htmlFor="selected-by-default"
                                            className="text-sm font-medium text-gray-700"
                                        >
                                            Selected by Default
                                        </label>
                                    </div>
                                    <div className="col-span-6 flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            id="show-variants"
                                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label
                                            htmlFor="show-variants"
                                            className="text-sm font-medium text-gray-700"
                                        >
                                            Show Product Variants Selection
                                        </label>
                                    </div>
                                </form>
                                <div className="w-full flex gap-4 mt-4">
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <MdOutlineFileCopy /> Add Image
                                    </button>
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <RiListSettingsLine /> Add free gift
                                    </button>
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <CiShoppingTag /> Add upsell
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Bar #2 - Duo */}
                    <div className="bg-white p-4 rounded-xl">
                        <button
                            onClick={toggleExpandTwo}
                            className="w-full flex justify-between text-base font-semibold text-gray-800"
                        >
                            <div className="flex items-center gap-1">
                                <TbCircleDashedPercentage className="text-xl" />{" "}
                                Bar #2 - Duo
                                <p className="text-gray-600">
                                    {isExpandedTwo ? (
                                        <FaChevronUp className="text-sm" />
                                    ) : (
                                        <FaChevronDown className="text-sm" />
                                    )}
                                </p>
                            </div>
                            <span className="flex items-center gap-2">
                                <FaArrowDown />
                                <RiDeleteBin6Line />
                            </span>
                        </button>
                        {isExpandedTwo && (
                            <div className="mt-3">
                                <form className="grid grid-cols-6 gap-3">
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="quantity"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Quantity
                                        </label>
                                        <input
                                            type="number"
                                            id="quantity"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="1"
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="title"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="Duo"
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="subtitle"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Subtitle
                                        </label>
                                        <input
                                            type="text"
                                            id="subtitle"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="You save {{saved_percentage}}"
                                        />
                                    </div>

                                    {/* Price Option */}
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="price"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Price Option
                                        </label>
                                        <select
                                            id="price"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        >
                                            <option>Select price</option>
                                            <option>
                                                Discount % (e.g. 25% off)
                                            </option>
                                            <option>
                                                Discount PKR % (e.g. PKR10 off)
                                            </option>
                                            <option>
                                                Specific % (e.g. 25% off)
                                            </option>
                                        </select>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="price"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Discount per item
                                        </label>
                                        <input
                                            type="text"
                                            id="subtitle"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="%"
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="badge-text"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Badge Text
                                        </label>
                                        {/* <input
                                        type="text"
                                        id="badge-text"
                                        className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                    /> */}
                                        <p className="bg-[#f2f2f2] p-2 py-4"></p>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="badge-style"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Badge Style
                                        </label>
                                        <select
                                            id="badge-style"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        >
                                            <option>Select style</option>
                                            <option>Simple</option>
                                            <option>Most Popular</option>
                                        </select>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="label"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Label
                                        </label>
                                        <input
                                            type="text"
                                            id="label"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="FREE SHIPPING"
                                        />
                                    </div>
                                    <div className="col-span-3 flex items-center space-x-2 mt-5">
                                        <input
                                            type="checkbox"
                                            id="selected-by-default"
                                            className="h-4 w-4 text-black border-gray-300 rounded"
                                            defaultChecked
                                        />
                                        <label
                                            htmlFor="selected-by-default"
                                            className="text-sm font-medium text-gray-700"
                                        >
                                            Selected by Default
                                        </label>
                                    </div>
                                    <div className="col-span-6 flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            id="show-variants"
                                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label
                                            htmlFor="show-variants"
                                            className="text-sm font-medium text-gray-700"
                                        >
                                            Show Product Variants Selection
                                        </label>
                                    </div>
                                </form>
                                <div className="w-full flex gap-4 mt-4">
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <MdOutlineFileCopy /> Add Image
                                    </button>
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <RiListSettingsLine /> Add free gift
                                    </button>
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <CiShoppingTag /> Add upsell
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Bar #3 - Trio */}
                    <div className="bg-white p-4 rounded-xl">
                        <button
                            onClick={toggleExpandThird}
                            className="w-full flex justify-between text-base font-semibold text-gray-800"
                        >
                            <div className="flex items-center gap-1">
                                <TbCircleDashedPercentage className="text-xl" />{" "}
                                Bar #3 - Trio
                                <p className="text-gray-600">
                                    {isExpandedThird ? (
                                        <FaChevronUp className="text-sm" />
                                    ) : (
                                        <FaChevronDown className="text-sm" />
                                    )}
                                </p>
                            </div>
                            <span className="flex items-center gap-2">
                                <FaArrowDown />
                                <RiDeleteBin6Line />
                            </span>
                        </button>
                        {isExpandedThird && (
                            <div className="mt-3">
                                <form className="grid grid-cols-6 gap-3">
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="quantity"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Quantity
                                        </label>
                                        <input
                                            type="number"
                                            id="quantity"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="3"
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="title"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Title
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="Trio"
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label
                                            htmlFor="subtitle"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Subtitle
                                        </label>
                                        <input
                                            type="text"
                                            id="subtitle"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="You save {{saved_percentage}}"
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="price"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Price Option
                                        </label>
                                        <select
                                            id="price"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        >
                                            <option>Select price</option>
                                            <option>
                                                Discount % (e.g. 25% off)
                                            </option>
                                            <option>
                                                Discount PKR % (e.g. PKR10 off)
                                            </option>
                                            <option>
                                                Specific % (e.g. 25% off)
                                            </option>
                                        </select>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="price"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Discount per item
                                        </label>
                                        <input
                                            type="text"
                                            id="subtitle"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="%"
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="badge-text"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Badge Text
                                        </label>
                                        <input
                                            type="text"
                                            id="badge-text"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        />
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="badge-style"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Badge Style
                                        </label>
                                        <select
                                            id="badge-style"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                        >
                                            <option>Select style</option>
                                            <option>Simple</option>
                                            <option>Most Popular</option>
                                        </select>
                                    </div>
                                    <div className="col-span-3">
                                        <label
                                            htmlFor="label"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Label
                                        </label>
                                        <input
                                            type="text"
                                            id="label"
                                            className="mt-1 p-1 block w-full border border-gray-600 rounded-lg"
                                            placeholder="Enter label"
                                        />
                                    </div>
                                    <div className="col-span-3 flex items-center space-x-2 mt-5">
                                        <input
                                            type="checkbox"
                                            id="selected-by-default"
                                            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                        <label
                                            htmlFor="selected-by-default"
                                            className="text-sm font-medium text-gray-700"
                                        >
                                            Selected by Default
                                        </label>
                                    </div>
                                </form>
                                <div className="w-full flex gap-4 mt-4">
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <MdOutlineFileCopy /> Add Image
                                    </button>
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <RiListSettingsLine /> Add free gift
                                    </button>
                                    <button className="flex items-center gap-1 justify-center w-1/2 font-semibold border px-4 py-1 rounded-lg">
                                        <CiShoppingTag /> Add upsell
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="mt-2 text-center">
                        <Button variant="primary" fullWidth>
                            <span className="flex items-center gap-1">
                                <FaPlus />
                                Add Bar
                            </span>
                        </Button>
                    </div>
                </div>
                <div
                    ref={sidebarRef}
                    className={`w-full md:w-1/2 space-y-4 transition-all ease-in-out duration-300`}
                    style={{
                        position: isSticky ? "sticky" : "relative",
                        top: isSticky ? "0" : "auto",
                        zIndex: 100,
                        alignSelf: "flex-start",
                        right: isSticky ? "0" : "auto",
                        overflowY: "scroll",
                        height: "100vh",
                        transition: "top 0.3s ease-in-out",
                        msOverflowStyle: "none",
                        scrollbarWidth: "none",
                    }}
                >
                    {renderTemplate()}
                    <div className="bg-white shadow-md rounded-lg p-4 mt-4">
                        <h1 className="text-base font-semibold mb-2">
                            Check out our new app!
                        </h1>
                        <div className="flex items-center gap-3">
                            <img
                                src={check}
                                className="w-14 rounded-md"
                                alt=""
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
                        <p className="mt-3 text-sm mb-4 text-gray-500">
                            Offer one-click upsells after checkout to boost your
                            AOV even further. Easy setup, seamless
                            personalization. If you love our bundle app, you
                            will love this as well!
                        </p>
                        <Button fullWidth>See on App store</Button>
                    </div>
                </div>
            </div>
            <div className="flex justify-end gap-2 mx-6">
                <Button>Save as draft</Button>
                <Button variant="primary">Publish</Button>
            </div>
        </div>
    );
};

export default Customize;
