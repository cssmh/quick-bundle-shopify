import {
    RangeSlider,
} from "@shopify/polaris";
import React, { useState } from "react";
import { CiSettings } from "react-icons/ci";
import { MdOutlineFileCopy } from "react-icons/md";
import { RiDeleteBin6Line, RiListSettingsLine } from "react-icons/ri";
import { FaArrowDown, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { TbCircleDashedPercentage } from "react-icons/tb";

const Customize = () => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isExpandedOne, setIsExpandedOne] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState("Single");
    const [visibility, setVisibility] = useState("All products");
    const [selectedColor, setSelectedColor] = useState(null);
    const [colorBoxes, setColorBoxes] = useState(
        Array.from({ length: 20 }, () =>
            Math.random() > 0.5 ? "#000000" : "#ffffff",
        ),
    );

    const toggleExpand = () => {
        setIsExpanded((prev) => !prev);
    };

    const toggleExpandOne = () => {
        setIsExpandedOne((prev) => !prev);
    };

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

    const handleColorBoxClick = (index) => {
        setSelectedColor(index);
    };

    const handleColorChange = (e, index) => {
        const newColorBoxes = [...colorBoxes];
        newColorBoxes[index] = e.target.value;
        setColorBoxes(newColorBoxes);
        setSelectedColor(null);
    };

    const handleColorCodeChange = (e, index) => {
        const newColorBoxes = [...colorBoxes];
        newColorBoxes[index] = e.target.value;
        setColorBoxes(newColorBoxes);
        setSelectedColor(null);
    };

    return (
        <div className="flex flex-col md:flex-row gap-6 p-6 min-h-screen">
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
                            <div className="border-b pb-3">
                                <label className="block text-sm font-semibold mb-1">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Bundle"
                                    className="w-full p-[6px] border border-gray-800 rounded-lg"
                                />
                            </div>
                            <div className="border-b pb-3">
                                <label className="block text-sm font-semibold mb-1">
                                    Block Title
                                </label>
                                <input
                                    type="text"
                                    placeholder="BUNDLE & SAVE"
                                    className="w-full p-[6px] border border-gray-800 rounded-lg"
                                />
                            </div>
                            <div className="border-b pb-3">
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
                                                checked={visibility === option}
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
                            </div>
                            <div className="space-y-4 border-b pb-4">
                                <label className="block text-sm font-bold text-gray-600">
                                    Active Dates
                                </label>
                                <div className="flex gap-4">
                                    <input
                                        type="date"
                                        className="w-1/2 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                    />
                                    <input
                                        type="date"
                                        className="w-1/2 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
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
                                        <span>Hide theme variant picker</span>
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
                                        Skip cart and go to checkout directly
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
                                                    handleColorBoxClick(index)
                                                }
                                            ></div>
                                            <span className="text-sm text-gray-700">
                                                {label}
                                            </span>
                                            {selectedColor === index && (
                                                <div className="absolute top-full left-0 right-0 z-10">
                                                    <div className="bg-white p-4 border rounded-md shadow-lg">
                                                        <input
                                                            type="color"
                                                            value={
                                                                colorBoxes[
                                                                    index
                                                                ]
                                                            }
                                                            onChange={(e) =>
                                                                handleColorChange(
                                                                    e,
                                                                    index,
                                                                )
                                                            }
                                                            className="w-full h-10 rounded-md"
                                                        />
                                                        <input
                                                            type="text"
                                                            value={
                                                                colorBoxes[
                                                                    index
                                                                ]
                                                            }
                                                            onChange={(e) =>
                                                                handleColorCodeChange(
                                                                    e,
                                                                    index,
                                                                )
                                                            }
                                                            placeholder="Enter color code"
                                                            className="mt-2 w-full p-2 border rounded-md"
                                                        />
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
                            <TbCircleDashedPercentage className="text-xl" /> Bar
                            #1 - Single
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
                                    <RiListSettingsLine /> Add upsell
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="w-full md:w-1/2 bg-white shadow-lg rounded-lg p-6">
                <h2 className="text-base font-bold text-gray-800">
                    Choose Plan
                </h2>
                <div className="flex mt-2 items-center">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-4 font-bold text-sm">
                        BUNDLE & SAVE
                    </span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>
                <div className="p-4 space-y-4">
                    {["Single", "Duo", "Trio"].map((plan, index) => (
                        <div
                            key={index}
                            className={`p-4 border rounded-lg cursor-pointer ${
                                selectedPlan === plan
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                            onClick={() => setSelectedPlan(plan)}
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="radio"
                                            name="plan"
                                            value={plan}
                                            checked={selectedPlan === plan}
                                            onChange={() =>
                                                setSelectedPlan(plan)
                                            }
                                            className="radio accent-black"
                                            style={{ transform: "scale(1.5)" }}
                                        />
                                        <h3 className="text-xl font-bold">
                                            {plan}
                                        </h3>
                                    </div>
                                    {plan === "Duo" && (
                                        <div>
                                            <p className="text-sm">
                                                FREE SHIPPING
                                            </p>
                                            <p className="text-sm">
                                                You save 15%
                                            </p>
                                        </div>
                                    )}
                                    {plan === "Trio" && (
                                        <div>
                                            <p className="text-sm">
                                                FREE SHIPPING
                                            </p>
                                            <p className="text-sm">
                                                You save 15%
                                            </p>
                                        </div>
                                    )}
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold">
                                        {plan === "Single"
                                            ? "Rs.205.40"
                                            : plan === "Duo"
                                              ? "Rs.349.18"
                                              : "Rs.462.15"}
                                    </p>
                                    {plan !== "Single" && (
                                        <p className="text-sm line-through text-gray-500">
                                            {plan === "Duo"
                                                ? "Rs.410.80"
                                                : "Rs.616.20"}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {plan !== "Single" && selectedPlan === plan && (
                                <div className="mt-4">
                                    <p className="text-sm text-gray-600">
                                        Color
                                    </p>
                                    {Array.from({
                                        length: plan === "Duo" ? 2 : 3,
                                    }).map((_, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-4 mt-2"
                                        >
                                            <p>#{idx + 1}</p>
                                            <select className="p-2 border rounded-md">
                                                <option value="Green">
                                                    Green
                                                </option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                                <option value="Red">Red</option>
                                            </select>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Customize;
