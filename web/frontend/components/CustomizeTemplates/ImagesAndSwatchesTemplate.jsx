import React from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import img1 from "../../assets/shirt.png";
import img2 from "../../assets/shirt2.png";

const ImagesAndSwatchesTemplate = ({
    blockTitle,
    selectedPlan,
    colorBoxes,
    setSelectedPlan,
    handleColorSelect,
}) => {
    return (
        <div className="bg-white p-6 flex flex-col">
            {/* Header Section */}
            <div className="flex justify-between">
                <div className="flex items-center gap-1">
                    <h2 className="text-base font-bold text-gray-800">
                        {blockTitle}
                    </h2>
                    <FaArrowUpRightFromSquare />
                </div>
                <button className="font-semibold border px-2 py-1 rounded-lg">
                    Run A/B test
                </button>
            </div>

            {/* Divider Section */}
            <div className="flex mt-2 items-center">
                <div
                    style={{
                        borderColor: colorBoxes[2],
                    }}
                    className="flex-grow border-t-2"
                ></div>
                <span
                    className="mx-4 font-bold text-sm"
                    style={{
                        color: colorBoxes[3],
                    }}
                >
                    Preview
                </span>
                <div
                    style={{
                        borderColor: colorBoxes[2],
                    }}
                    className="flex-grow border-t-2"
                ></div>
            </div>

            {/* Plans Section */}
            <div className="space-y-2 flex-grow mt-4">
                {/* Single Plan */}
                <div
                    onClick={() => setSelectedPlan("Single")}
                    className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                        selectedPlan === "Single"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                    style={{
                        borderColor: colorBoxes[2],
                        backgroundColor:
                            selectedPlan === "Single"
                                ? colorBoxes[1]
                                : "transparent",
                    }}
                >
                    <div className="flex items-center gap-3">
                        <img src={img1} className="w-10" alt="Single Plan" />
                        <div>
                            <p className="text-lg font-bold text-gray-900">
                                Single
                            </p>
                            <span className="text-[12px] text-gray-500">
                                Standard Price
                            </span>
                        </div>
                    </div>
                    <span className="text-xl font-bold text-gray-900">
                        Rs.205.40
                    </span>
                </div>

                {/* Duo Plan */}
                <div
                    onClick={() => setSelectedPlan("Duo")}
                    className={`cursor-pointer border p-2 rounded-md ${
                        selectedPlan === "Duo"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                    style={{
                        borderColor: colorBoxes[2],
                        backgroundColor:
                            selectedPlan === "Duo"
                                ? colorBoxes[1]
                                : "transparent",
                    }}
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <img src={img2} className="w-10" alt="Duo Plan" />
                            <div className="flex-1 flex flex-col">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Duo
                                    </h3>
                                    <p>You save 15%</p>
                                </div>
                            </div>
                        </div>
                        <p>
                            <p className="text-xl font-bold text-gray-900">
                                Rs.349.18
                            </p>
                            <p className="line-through text-right">
                                €40,00
                            </p>
                        </p>
                    </div>
                    <div className="mt-2">
                        {selectedPlan === "Duo" && (
                            <div>
                                <p className="text-[10px] text-gray-500">
                                    Size, Color
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                    <p>#1</p>
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-[3px] border border-gray-300 rounded-md"
                                    >
                                        <option value="Small">Small</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Large">Large</option>
                                    </select>
                                    <div className="flex border p-1 items-center gap-2">
                                        <div
                                            className="w-5 h-5 bg-black rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Black")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-red-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Red")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-blue-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Blue")
                                            }
                                        ></div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <p>#2</p>
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-[3px] border border-gray-300 rounded-md"
                                    >
                                        <option value="Small">Small</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Large">Large</option>
                                    </select>
                                    <div className="flex border p-1 items-center gap-2">
                                        <div
                                            className="w-5 h-5 bg-black rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Black")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-red-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Red")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-blue-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Blue")
                                            }
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImagesAndSwatchesTemplate;
