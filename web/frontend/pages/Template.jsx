import { Button, Page } from "@shopify/polaris";
import React, { useState } from "react";
import img1 from "../assets/shirt.png";
import img2 from "../assets/shirt2.png";
import img3 from "../assets/shirt3.png";
import { Link } from "react-router-dom";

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

    const plans = [
        { id: "Single", name: "Buy 1", price: "€20,00", discount: null },
        { id: "Duo", name: "Buy 2", price: "€35,00", discount: "-15%" },
        { id: "Trio", name: "Buy 3", price: "€45,00", discount: "-30%" },
        { id: "Quad", name: "Buy 4", price: "€55,00", discount: "-40%" },
        { id: "Quint", name: "Buy 5", price: "€65,00", discount: "-50%" },
        { id: "Hex", name: "Buy 6", price: "€75,00", discount: "-60%" },
    ];

    const plans2 = [
        {
            id: "Single",
            name: "Buy 1",
            price: "€20,00",
            discount: null,
            disPrice: null,
        },
        {
            id: "Duo",
            name: "Buy 2",
            price: "€35,00",
            discount: "-15%",
            disPrice: "€35,00",
        },
        {
            id: "Trio",
            name: "Buy 3",
            price: "€45,00",
            discount: "-30%",
            disPrice: "€35,00",
        },
        {
            id: "Quad",
            name: "Buy 4",
            price: "€55,00",
            discount: "-40%",
            disPrice: "€35,00",
        },
        {
            id: "Quint",
            name: "Buy 5",
            price: "€65,00",
            discount: "-50%",
            disPrice: "€35,00",
        },
        {
            id: "Hex",
            name: "Buy 6",
            price: "€75,00",
            discount: "-60%",
            disPrice: "€35,00",
        },
    ];

    return (
        <Page
            title="Choose a template to start with"
            backAction={{ content: 'Index', url: '/' }}
            subtitle="You can fully customize it later.">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div
                                onClick={() => setSelectedPlan("Single")}
                                className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${selectedPlan === "Single"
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedPlan === "Duo"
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
                                                <p className="text-[9px] px-[6px] py-[5px] rounded-lg bg-[#d5d5d5]">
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedPlan === "Trio"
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
                                                <p className="text-[9px] px-[6px] py-[5px] rounded-lg bg-[#d5d5d5]">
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
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Standard with fancy badge
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(`Selected Plan: ${selectedPlan}`)
                                        }
                                    >
                                        Choose & Customize
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div
                                onClick={() => setSelectedSecondPlan("Single")}
                                className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${selectedSecondPlan === "Single"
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedSecondPlan === "Duo"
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedSecondPlan === "Trio"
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
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Standard with fancy badge
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedSecondPlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div
                                onClick={() => setSelectedThirdPlan("Single")}
                                className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${selectedThirdPlan === "Single"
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedThirdPlan === "Duo"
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
                                                    2x T-shirt
                                                </h3>
                                                <p className="text-[9px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedThirdPlan === "Trio"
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
                                                <p className="text-[9px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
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
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Bundles with images + free gift
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(`Selected Plan: ${selectedPlan}`)
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div
                                onClick={() => setSelectedFourthPlan("Single")}
                                className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${selectedFourthPlan === "Single"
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
                                    <h3 className="text-base py-2 text-gray-900">
                                        Single
                                    </h3>
                                </div>
                                <span className="text-lg text-gray-900">
                                    €20,00
                                </span>
                            </div>
                            {/* Duo Plan */}
                            <div
                                onClick={() => setSelectedFourthPlan("Duo")}
                                className={`cursor-pointer border p-2 rounded-md ${selectedFourthPlan === "Duo"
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
                                                <p className="text-[9px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedFourthPlan === "Trio"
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
                                                <p className="text-[9px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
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
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Minimal
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedFourthPlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div
                                onClick={() => setSelectedFifthPlan("Single")}
                                className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${selectedFifthPlan === "Single"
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
                                className={`cursor-pointer border p-2 rounded-md ${selectedFifthPlan === "Duo"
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
                                                <div className="flex border p-1 items-center gap-2">
                                                    <div
                                                        className="w-5 h-5 bg-black rounded-full cursor-pointer"
                                                        onClick={() =>
                                                            handleColorSelect(
                                                                "Black",
                                                            )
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
                                                            handleColorSelect(
                                                                "Blue",
                                                            )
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
                                                <div className="flex border p-1 items-center gap-2">
                                                    <div
                                                        className="w-5 h-5 bg-black rounded-full cursor-pointer"
                                                        onClick={() =>
                                                            handleColorSelect(
                                                                "Black",
                                                            )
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
                                                            handleColorSelect(
                                                                "Blue",
                                                            )
                                                        }
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Bundles with images + swatches
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedFifthPlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div
                                onClick={() => setSelectedSixPlan("Single")}
                                className={`cursor-pointer border p-2 rounded-xl flex items-center justify-between gap-4 ${selectedSixPlan === "Single"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <input
                                        type="radio"
                                        name="planc"
                                        value="Single"
                                        checked={selectedSixPlan === "Single"}
                                        onChange={() =>
                                            setSelectedSixPlan("Single")
                                        }
                                        className="radio accent-black"
                                        style={{ transform: "scale(1.5)" }}
                                    />
                                    <h3 className="text-[12px] font-bold py-2 text-gray-900">
                                        Buy 1, get 1 free
                                    </h3>
                                    <p className="text-[8px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                        Save -50%
                                    </p>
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
                            {/* Duo Plan */}
                            <div
                                onClick={() => setSelectedSixPlan("Duo")}
                                className={`cursor-pointer border p-2 rounded-md ${selectedSixPlan === "Duo"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                                    }`}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="radio"
                                            name="planc"
                                            value="Duo"
                                            checked={selectedSixPlan === "Duo"}
                                            onChange={() =>
                                                setSelectedSixPlan("Duo")
                                            }
                                            className="radio accent-black"
                                            style={{ transform: "scale(1.5)" }}
                                        />
                                        <div className="flex-1 flex flex-col">
                                            <div className="flex items-center gap-1">
                                                <h3 className="text-[12px] font-bold text-gray-900">
                                                    Buy 1, get 1 free
                                                </h3>
                                                <p className="text-[8px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                                    Save -15%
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
                                onClick={() => setSelectedSixPlan("Trio")}
                                className={`cursor-pointer border p-2 rounded-md ${selectedSixPlan === "Trio"
                                    ? "bg-white border-2 border-black"
                                    : "bg-[#ededed]"
                                    }`}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="radio"
                                            name="planc"
                                            value="Trio"
                                            checked={selectedSixPlan === "Trio"}
                                            onChange={() =>
                                                setSelectedSixPlan("Trio")
                                            }
                                            className="radio accent-black"
                                            style={{ transform: "scale(1.5)" }}
                                        />
                                        <div className="flex-1 flex flex-col">
                                            <div className="flex items-center gap-1">
                                                <h3 className="text-[12px] font-bold text-gray-900">
                                                    Buy 3, get 6 free
                                                </h3>
                                                <p className="text-[8px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                                    Save -67%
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
                                <p
                                    className={`p-1 rounded-lg ${selectedSixPlan === "Trio" ? "bg-black text-white" : "bg-[#a5a5a5]"}`}
                                >
                                    + FREE special gift worth €15,00!
                                </p>
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-center mt-6">
                                BOGO high volume with free gift
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedSixPlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="grid grid-cols-2 gap-2 flex-grow">
                            {plans.map((plan) => (
                                <div
                                    key={plan.id}
                                    onClick={() => setSelectedSevenPlan(plan.id)}
                                    className={`cursor-pointer p-1 border rounded-md flex items-center justify-between ${selectedSevenPlan === plan.id
                                        ? "bg-white border-2 border-black"
                                        : "bg-[#ededed]"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-[11px] text-gray-900">
                                            {plan.name}
                                        </h3>
                                        {plan.discount && (
                                            <p className="text-[9px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                                {plan.discount}
                                            </p>
                                        )}
                                    </div>
                                    <span className="text-gray-900">
                                        {plan.price}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Minimal high volume quantity breaks
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedSevenPlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="grid grid-cols-1 gap-1 flex-grow">
                            {plans2.map((plan) => (
                                <div
                                    key={plan.id}
                                    className="cursor-pointer rounded-md flex items-center justify-between"
                                    onClick={() => setVisibility(plan.id)}
                                >
                                    <div
                                        className="flex items-center gap-2"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <input
                                            type="radio"
                                            name="visibility"
                                            value={plan.id}
                                            checked={visibility === plan.id}
                                            onChange={() => setVisibility(plan.id)}
                                            className="radio accent-black"
                                            style={{ transform: "scale(1.5)" }}
                                        />
                                        <h3 className="text-[12px] text-gray-900">
                                            {plan.name}
                                        </h3>
                                        {plan.discount && (
                                            <p className="text-[9px] py-[4px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                                {plan.discount}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <p className="text-gray-900">
                                            {plan.price}
                                        </p>
                                        <p className="line-through text-gray-500">
                                            {plan.disPrice}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="font-semibold text-center mt-6">Plain</p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedNinePlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-4 flex flex-col">
                        <div className="space-y-2 flex-grow">
                            <div className="flex gap-2">
                                <div
                                    onClick={() => setSelectedNinePlan("Single")}
                                    className={`cursor-pointer border rounded-md ${selectedNinePlan === "Single"
                                        ? "bg-white border-2 border-black"
                                        : "bg-[#ededed]"
                                        }`}
                                >
                                    <h1 className="bg-gray-400 text-[10px] text-center py-2">
                                        Free Shipping
                                    </h1> 
                                    <div className="p-2 flex flex-col items-center justify-center">
                                        <input
                                            type="radio"
                                            name="planb"
                                            value="Single"
                                            checked={selectedNinePlan === "Single"}
                                            onChange={() =>
                                                setSelectedNinePlan("Single")
                                            }
                                            className="radio accent-black"
                                            style={{ transform: "scale(1.5)" }}
                                        />{" "}
                                        <h3 className="text-center font-medium mt-1 text-gray-900">
                                            Single
                                        </h3>
                                        <p className="text-center text-[8px] my-2">Standard price</p>
                                        <p>€20,00</p>
                                    </div>
                                </div>
                                {/* Duo Plan */}
                                <div
                                    onClick={() => setSelectedNinePlan("Duo")}
                                    className={`cursor-pointer border rounded-md ${selectedNinePlan === "Duo"
                                        ? "bg-white border-2 border-black"
                                        : "bg-[#ededed]"
                                        }`}
                                >
                                    <div>
                                        <h1 className="bg-gray-400 text-[10px] text-center py-2">
                                            Free Shipping
                                        </h1>
                                        <div className="p-2 flex flex-col justify-center">
                                            <input
                                                type="radio"
                                                name="planb"
                                                value="Duo"
                                                checked={selectedNinePlan === "Duo"}
                                                onChange={() =>
                                                    setSelectedNinePlan("Duo")
                                                }
                                                className="radio accent-black"
                                                style={{ transform: "scale(1.5)" }}
                                            />
                                            <h3 className="text-center font-medium mt-1 text-gray-900">
                                                Duo
                                            </h3>
                                            <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                                You save 25%
                                            </p>
                                            <p className="text-sm text-center text-gray-900">
                                                €45,00
                                            </p>
                                            <p className="line-through text-center">
                                                €60,00
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                {/* Trio Plan */}
                                <div
                                    onClick={() => setSelectedNinePlan("Trio")}
                                    className={`cursor-pointer border rounded-md ${selectedNinePlan === "Trio"
                                        ? "bg-white border-2 border-black"
                                        : "bg-[#ededed]"
                                        }`}
                                >
                                    <div>
                                        <h1 className="bg-gray-400 text-[10px] text-center py-2">
                                            Free Shipping
                                        </h1>
                                        <div className="p-2 flex flex-col justify-center">
                                            <input
                                                type="radio"
                                                name="planb"
                                                value="Trio"
                                                checked={
                                                    selectedNinePlan === "Trio"
                                                }
                                                onChange={() =>
                                                    setSelectedNinePlan("Trio")
                                                }
                                                className="radio accent-black"
                                                style={{ transform: "scale(1.5)" }}
                                            />
                                            <h3 className="text-center font-medium mt-1 text-gray-900">
                                                Trio
                                            </h3>
                                            <p className="text-[10px] p-[3px] rounded-lg bg-[#d5d5d5]">
                                                You save 25%
                                            </p>
                                            <p className="text-sm text-center text-gray-900">
                                                €45,00
                                            </p>
                                            <p className="line-through text-center">
                                                €60,00
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-center mt-6">
                                Horizontal layout
                            </p>
                            <div className="mt-2 text-center">
                                <Link to="/customize">
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() =>
                                            alert(
                                                `Selected Plan: ${selectedNinePlan}`,
                                            )
                                        }
                                    >
                                        Choose & Customize
                                    </Button>{" "}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Page>
    );
};

export default Template;