import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";

const Horizontal = ({ selectedNinePlan, setSelectedNinePlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedNinePlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="space-y-2 flex-grow">
                <div className="flex gap-2">
                    <div
                        onClick={() => setSelectedNinePlan("Single")}
                        className={`cursor-pointer border rounded-md ${
                            selectedNinePlan === "Single"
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
                                onChange={() => setSelectedNinePlan("Single")}
                                className="radio accent-black"
                                style={{ transform: "scale(1.5)" }}
                            />{" "}
                            <h3 className="text-center font-medium mt-1 text-gray-900">
                                Single
                            </h3>
                            <p className="text-center text-[8px] my-2">
                                Standard price
                            </p>
                            <p>€20,00</p>
                        </div>
                    </div>
                    {/* Duo Plan */}
                    <div
                        onClick={() => setSelectedNinePlan("Duo")}
                        className={`cursor-pointer border rounded-md ${
                            selectedNinePlan === "Duo"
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
                                    onChange={() => setSelectedNinePlan("Duo")}
                                    className="radio accent-black"
                                    style={{
                                        transform: "scale(1.5)",
                                    }}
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
                        className={`cursor-pointer border rounded-md ${
                            selectedNinePlan === "Trio"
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
                                    checked={selectedNinePlan === "Trio"}
                                    onChange={() => setSelectedNinePlan("Trio")}
                                    className="radio accent-black"
                                    style={{
                                        transform: "scale(1.5)",
                                    }}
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
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=horizontal",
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

export default Horizontal;
