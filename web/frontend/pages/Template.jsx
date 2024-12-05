import { Button, InlineGrid } from "@shopify/polaris";
import React, { useState } from "react";

const Template = () => {
    const [selectedPlan, setSelectedPlan] = useState("Single");

    return (
        <div className="max-w-5xl mx-auto p-5">
            <InlineGrid columns={3} gap="5">
                <div className="bg-white p-4">
                    <div className="space-y-2">
                        <div
                            onClick={() => setSelectedPlan("Single")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedPlan === "Single"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    name="plan"
                                    value="Single"
                                    checked={selectedPlan === "Single"}
                                    onChange={() => setSelectedPlan("Single")}
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <div className="flex-1 flex flex-col">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Single
                                    </h3>
                                    <p className="text-[12px] text-gray-500">
                                        Standard Price
                                    </p>
                                </div>
                            </div>
                            <span className="text-lg font-bold text-gray-900">
                                €20,00
                            </span>
                        </div>

                        {/* Duo Plan */}
                        <div
                            onClick={() => setSelectedPlan("Duo")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    name="plan"
                                    value="Duo"
                                    checked={selectedPlan === "Duo"}
                                    onChange={() => setSelectedPlan("Duo")}
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <div className="flex-1 flex flex-col">
                                    <div className="flex items-center gap-1">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Duo
                                        </h3>
                                        <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                            FREE SHIPPING
                                        </p>
                                    </div>
                                    <p className="text-[12px] text-gray-500">
                                        You save 15%
                                    </p>
                                </div>
                            </div>
                            <p>
                                <p className="text-lg font-bold text-gray-900">
                                    €35,00
                                </p>
                                <p className="line-through text-right">
                                    €40,00
                                </p>
                            </p>
                        </div>

                        {/* Trio Plan */}
                        <div
                            onClick={() => setSelectedPlan("Trio")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedPlan === "Trio"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    name="plan"
                                    value="Trio"
                                    checked={selectedPlan === "Trio"}
                                    onChange={() => setSelectedPlan("Trio")}
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <div className="flex-1 flex flex-col">
                                    <div className="flex items-center gap-1">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            Trio
                                        </h3>
                                        <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                            FREE SHIPPING
                                        </p>
                                    </div>
                                    <p className="text-[12px] text-gray-500">
                                        You save 25%
                                    </p>
                                </div>
                            </div>
                            <p>
                                <p className="text-lg font-bold text-gray-900">
                                    €45,00
                                </p>
                                <p className="line-through text-right">
                                    €60,00
                                </p>
                            </p>
                        </div>
                    </div>
                    <p className="font-semibold text-center mt-6">
                        Standard with fancy badge
                    </p>
                    <div className="mt-2 text-center">
                        <Button
                            variant="primary"
                            fullWidth
                            onClick={() =>
                                alert(`Selected Plan: ${selectedPlan}`)
                            }
                        >
                            Choose & Customize
                        </Button>
                    </div>
                </div>
            </InlineGrid>
        </div>
    );
};

export default Template;
