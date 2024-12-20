import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";

const Minimal = ({ selectedFourthPlan, setSelectedFourthPlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedFourthPlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="space-y-2 flex-grow">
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
                            onChange={() => setSelectedFourthPlan("Single")}
                            className="radio accent-black"
                            style={{ transform: "scale(1.5)" }}
                        />
                        <h3 className="text-base py-2 text-gray-900">Single</h3>
                    </div>
                    <span className="text-lg text-gray-900">€20,00</span>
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
                                onChange={() => setSelectedFourthPlan("Duo")}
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
                            <p className="text-base text-gray-900">€35,00</p>
                            <p className="line-through text-right">€40,00</p>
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
                                onChange={() => setSelectedFourthPlan("Trio")}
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
                            <p className="text-base text-gray-900">€45,00</p>
                            <p className="line-through text-right">€60,00</p>
                        </p>
                    </div>
                </div>
            </div>
            <div>
                <p className="font-semibold text-center mt-6">Minimal</p>
                <div className="mt-2 text-center">
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=minimal",
                        }}
                        state={fakeData}
                    >
                        <Button variant="primary" fullWidth>
                            Choose & Customize
                        </Button>{" "}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Minimal;
