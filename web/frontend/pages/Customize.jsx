import React, { useState } from "react";

const Customize = () => {
    const [selectedPlan, setSelectedPlan] = useState("Single");
    const [visibility, setVisibility] = useState("All products");

    return (
        <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-100 min-h-screen">
            <div className="w-full md:w-1/2 bg-white shadow-lg rounded-lg p-6 space-y-6">
                <h2 className="text-base font-bold text-gray-800">
                    Settings & Style
                </h2>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Name
                    </label>
                    <input
                        type="text"
                        placeholder="Bundle #2"
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                        Block Title
                    </label>
                    <input
                        type="text"
                        placeholder="Enter block title"
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">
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
                                    onChange={() => setVisibility(option)}
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <span className="text-gray-600">{option}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div className="space-y-4">
                    <label className="block text-sm font-semibold text-gray-600">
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
                <div>
                    <h3 className="font-semibold text-gray-700">Variants</h3>
                    <div className="space-y-2 mt-2">
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="checkbox" />
                            <span>
                                Let customers choose different variants for each
                                item
                            </span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="checkbox" />
                            <span>Hide theme variant picker</span>
                        </label>
                    </div>
                    <div className="flex gap-4 mt-4">
                        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">
                            Add Swatches
                        </button>
                        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">
                            Set Default Variants
                        </button>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold text-gray-700">Pricing</h3>
                    <div className="space-y-2 mt-2">
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="checkbox" />
                            <span>Show prices per item</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="checkbox" />
                            <span>Use product compare-at price</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="checkbox" />
                            <span>Price rounding</span>
                        </label>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold text-gray-700">Cart</h3>
                    <label className="flex items-center space-x-2 mt-2">
                        <input type="checkbox" className="checkbox" />
                        <span>Skip cart and go to checkout directly</span>
                    </label>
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
