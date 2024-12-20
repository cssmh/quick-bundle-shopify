import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";

const FancyBadge = ({ selectedPlan, setSelectedPlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedPlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="space-y-2 flex-grow">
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
                            <p className="line-through text-right">€40,00</p>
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
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-1 border border-gray-300 rounded-md"
                                    >
                                        <option value="Black">Black</option>
                                        <option value="Red">Red</option>
                                        <option value="Blue">Blue</option>
                                    </select>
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
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-1 border border-gray-300 rounded-md"
                                    >
                                        <option value="Black">Black</option>
                                        <option value="Red">Red</option>
                                        <option value="Blue">Blue</option>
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
                            <p className="line-through text-right">€60,00</p>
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
                                        <option value="Small">Small</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Large">Large</option>
                                    </select>
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-1 border border-gray-300 rounded-md"
                                    >
                                        <option value="Black">Black</option>
                                        <option value="Red">Red</option>
                                        <option value="Blue">Blue</option>
                                    </select>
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
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-1 border border-gray-300 rounded-md"
                                    >
                                        <option value="Black">Black</option>
                                        <option value="Red">Red</option>
                                        <option value="Blue">Blue</option>
                                    </select>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <p>#3</p>
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-[3px] border border-gray-300 rounded-md"
                                    >
                                        <option value="Small">Small</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Large">Large</option>
                                    </select>
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-1 border border-gray-300 rounded-md"
                                    >
                                        <option value="Black">Black</option>
                                        <option value="Red">Red</option>
                                        <option value="Blue">Blue</option>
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
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=fancy-badge",
                        }}
                        state={fakeData}
                    >
                        <Button variant="primary" fullWidth>
                            Choose & Customize
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FancyBadge;
