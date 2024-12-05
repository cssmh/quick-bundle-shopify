import { Button } from "@shopify/polaris";
import React, { useState } from "react";
import img1 from "../assets/shirt.png";
import img2 from "../assets/shirt2.png";
import img3 from "../assets/shirt3.png";

const Template = () => {
    const [selectedPlan, setSelectedPlan] = useState("Single");
    const [selectedSecondPlan, setSelectedSecondPlan] = useState("Single");
    const [selectedThirdPlan, setSelectedThirdPlan] = useState("Single");
    const [selectedFourthPlan, setSelectedFourthPlan] = useState("Single");
    const [selectedFifthPlan, setSelectedFifthPlan] = useState("Single");

    return (
        <div className="max-w-5xl mx-auto p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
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
                                    name="plana"
                                    value="Single"
                                    checked={selectedPlan === "Single"}
                                    onChange={() => setSelectedPlan("Single")}
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <div className="flex-1 flex flex-col">
                                    <h3 className="text-lg font-bold text-gray-900">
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
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="plana"
                                        value="Duo"
                                        checked={selectedPlan === "Duo"}
                                        onChange={() => setSelectedPlan("Duo")}
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg font-bold text-gray-900">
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* Trio Plan */}
                        <div
                            onClick={() => setSelectedPlan("Trio")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedPlan === "Trio"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="plana"
                                        value="Trio"
                                        checked={selectedPlan === "Trio"}
                                        onChange={() => setSelectedPlan("Trio")}
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg font-bold text-gray-900">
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
                            <div className="mt-2">
                                {selectedPlan === "Trio" && (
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#3</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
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
                <div className="bg-white p-4">
                    <div className="space-y-2">
                        <div
                            onClick={() => setSelectedSecondPlan("Single")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedSecondPlan === "Single"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    name="plan"
                                    value="Single"
                                    checked={selectedSecondPlan === "Single"}
                                    onChange={() =>
                                        setSelectedSecondPlan("Single")
                                    }
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <div className="flex-1 flex flex-col">
                                    <h3 className="text-lg font-medium text-gray-900">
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
                            onClick={() => setSelectedSecondPlan("Duo")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedSecondPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="plan"
                                        value="Duo"
                                        checked={selectedSecondPlan === "Duo"}
                                        onChange={() =>
                                            setSelectedSecondPlan("Duo")
                                        }
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg font-medium text-gray-900">
                                                Duo
                                            </h3>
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
                            <div className="mt-2">
                                {selectedSecondPlan === "Duo" && (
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* Trio Plan */}
                        <div
                            onClick={() => setSelectedSecondPlan("Trio")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedSecondPlan === "Trio"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="plan"
                                        value="Trio"
                                        checked={selectedSecondPlan === "Trio"}
                                        onChange={() =>
                                            setSelectedSecondPlan("Trio")
                                        }
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg font-medium text-gray-900">
                                                Trio
                                            </h3>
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
                            <div className="mt-2">
                                {selectedSecondPlan === "Trio" && (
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#3</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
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
                                alert(`Selected Plan: ${selectedSecondPlan}`)
                            }
                        >
                            Choose & Customize
                        </Button>
                    </div>
                </div>
                <div className="bg-white p-4">
                    <div className="space-y-2">
                        <div
                            onClick={() => setSelectedThirdPlan("Single")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedThirdPlan === "Single"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-2">
                                <img src={img1} className="w-10" alt="" />
                                <h3 className="text-lg font-bold text-gray-900">
                                    Single T-shirt
                                </h3>
                            </div>
                            <span className="text-lg font-bold text-gray-900">
                                €20,00
                            </span>
                        </div>
                        {/* Duo Plan */}
                        <div
                            onClick={() => setSelectedThirdPlan("Duo")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedThirdPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <img src={img2} className="w-10" alt="" />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg font-bold text-gray-900">
                                                2x T-shir
                                            </h3>
                                            <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                                -15%
                                            </p>
                                        </div>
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
                            <div className="mt-2">
                                {selectedThirdPlan === "Duo" && (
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {/* Trio Plan */}
                        <div
                            onClick={() => setSelectedThirdPlan("Trio")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedThirdPlan === "Trio"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <img src={img3} className="w-10" alt="" />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg font-bold text-gray-900">
                                                3x T-shirt
                                            </h3>
                                            <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                                -30%
                                            </p>
                                        </div>
                                        <p className="text-[12px] text-gray-500">
                                            €14,00 per item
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
                            <div className="mt-2">
                                {selectedThirdPlan === "Trio" && (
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#3</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="p-1 bg-black text-white mt-2">
                                + FREE 50pcs sticker pack!
                            </div>
                        </div>
                    </div>
                    <p className="font-semibold text-center mt-6">
                        Bundles with images + free gift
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
                <div className="bg-white p-4">
                    <div className="space-y-2">
                        <div
                            onClick={() => setSelectedFourthPlan("Single")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedFourthPlan === "Single"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    name="planb"
                                    value="Single"
                                    checked={selectedFourthPlan === "Single"}
                                    onChange={() =>
                                        setSelectedFourthPlan("Single")
                                    }
                                    className="radio accent-black"
                                    style={{ transform: "scale(1.5)" }}
                                />
                                <h3 className="text-lg py-2 text-gray-900">
                                    Single
                                </h3>
                            </div>
                            <span className="text-lg font-bold text-gray-900">
                                €20,00
                            </span>
                        </div>
                        {/* Duo Plan */}
                        <div
                            onClick={() => setSelectedFourthPlan("Duo")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedFourthPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="planb"
                                        value="Duo"
                                        checked={selectedFourthPlan === "Duo"}
                                        onChange={() =>
                                            setSelectedFourthPlan("Duo")
                                        }
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg text-gray-900">
                                                Duo
                                            </h3>
                                            <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                                -15%
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <p>
                                    <p className="text-base text-gray-900">
                                        €35,00
                                    </p>
                                    <p className="line-through text-right">
                                        €40,00
                                    </p>
                                </p>
                            </div>
                        </div>
                        {/* Trio Plan */}
                        <div
                            onClick={() => setSelectedFourthPlan("Trio")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedFourthPlan === "Trio"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="planb"
                                        value="Trio"
                                        checked={selectedFourthPlan === "Trio"}
                                        onChange={() =>
                                            setSelectedFourthPlan("Trio")
                                        }
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center gap-1">
                                            <h3 className="text-lg text-gray-900">
                                                Trio
                                            </h3>
                                            <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                                -30%
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <p>
                                    <p className="text-base text-gray-900">
                                        €45,00
                                    </p>
                                    <p className="line-through text-right">
                                        €60,00
                                    </p>
                                </p>
                            </div>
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
                                alert(`Selected Plan: ${selectedFourthPlan}`)
                            }
                        >
                            Choose & Customize
                        </Button>
                    </div>
                </div>
                <div className="bg-white p-4">
                    <div className="space-y-2">
                        <div
                            onClick={() => setSelectedFifthPlan("Single")}
                            className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                                selectedFifthPlan === "Single"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center gap-2">
                                <img src={img1} className="w-10" alt="" />
                                <div>
                                    <p className="text-lg font-bold text-gray-900">
                                        Single
                                    </p>
                                    <span className="text-[12px] text-gray-500">
                                        Standard Price
                                    </span>
                                </div>
                            </div>
                            <span className="text-lg font-bold text-gray-900">
                                €20,00
                            </span>
                        </div>
                        {/* Duo Plan */}
                        <div
                            onClick={() => setSelectedFifthPlan("Duo")}
                            className={`cursor-pointer border p-2 rounded-md ${
                                selectedFifthPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <img src={img2} className="w-10" alt="" />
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
                                    <p className="text-lg font-bold text-gray-900">
                                        €35,00
                                    </p>
                                    <p className="line-through text-right">
                                        €40,00
                                    </p>
                                </p>
                            </div>
                            <div className="mt-2">
                                {selectedFifthPlan === "Duo" && (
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
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p>#2</p>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-[3px] border border-gray-300 rounded-md"
                                            >
                                                <option value="Small">
                                                    Small
                                                </option>
                                                <option value="Medium">
                                                    Medium
                                                </option>
                                                <option value="Large">
                                                    Large
                                                </option>
                                            </select>
                                            <select
                                                name="category"
                                                id="category"
                                                className="p-1 border border-gray-300 rounded-md"
                                            >
                                                <option value="Black">
                                                    Black
                                                </option>
                                                <option value="Red">Red</option>
                                                <option value="Blue">
                                                    Blue
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <p className="font-semibold text-center mt-6">
                        Bundles with images + free gift
                    </p>
                    <div className="mt-2 text-center">
                        <Button
                            variant="primary"
                            fullWidth
                            onClick={() =>
                                alert(`Selected Plan: ${selectedFifthPlan}`)
                            }
                        >
                            Choose & Customize
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Template;
