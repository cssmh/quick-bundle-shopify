import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const HorizontalTemplate = ({
    blockTitle,
    selectedPlan,
    setSelectedPlan,
    colorBoxes,
}) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-6">
            <div className="flex justify-between">
                <div className="flex items-center gap-1">
                    <h2 className="text-base font-bold text-gray-800">
                        Preview
                    </h2>
                    <FaArrowUpRightFromSquare />
                </div>
                <button className="font-semibold border px-2 py-1 rounded-lg">
                    Run A/B test
                </button>
            </div>
            <div className="flex mt-2 items-center px-4">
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
                    {blockTitle}
                </span>
                <div
                    style={{
                        borderColor: colorBoxes[2],
                    }}
                    className="flex-grow border-t-2"
                ></div>
            </div>
            <div className="space-y-2 flex-grow mt-4">
                <div className="flex justify-center gap-5">
                    <div
                        onClick={() => setSelectedPlan("Single")}
                        className={`cursor-pointer border rounded-md ${
                            selectedPlan === "Single"
                                ? "bg-white border-2 border-black"
                                : "bg-[#ededed]"
                        }`}
                    >
                        <h1 className="bg-gray-400 text-[10px] text-center py-2">
                            Free Shipping
                        </h1>
                        <div className="p-3 flex flex-col items-center justify-center">
                            <input
                                type="radio"
                                name="plan"
                                value="Single"
                                checked={selectedPlan === "Single"}
                                onChange={() => setSelectedPlan("Single")}
                                className="radio accent-black"
                                style={{ transform: "scale(1.5)" }}
                            />
                            <h3 className="text-center font-medium mt-1 text-gray-900">
                                Single
                            </h3>
                            <p className="text-center text-[8px] my-2">
                                Standard price
                            </p>
                            <p>€20,00</p>
                        </div>
                    </div>
                    <div
                        onClick={() => setSelectedPlan("Duo")}
                        className={`cursor-pointer border rounded-md ${
                            selectedPlan === "Duo"
                                ? "bg-white border-2 border-black"
                                : "bg-[#ededed]"
                        }`}
                    >
                        <div>
                            <h1 className="bg-gray-400 text-[10px] text-center py-2">
                                Free Shipping
                            </h1>
                            <div className="p-3 flex flex-col justify-center">
                                <input
                                    type="radio"
                                    name="plan"
                                    value="Duo"
                                    checked={selectedPlan === "Duo"}
                                    onChange={() => setSelectedPlan("Duo")}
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
                    <div
                        onClick={() => setSelectedPlan("Trio")}
                        className={`cursor-pointer border rounded-md ${
                            selectedPlan === "Trio"
                                ? "bg-white border-2 border-black"
                                : "bg-[#ededed]"
                        }`}
                    >
                        <div>
                            <h1 className="bg-gray-400 text-[10px] text-center py-2">
                                Free Shipping
                            </h1>
                            <div className="p-3 flex flex-col justify-center">
                                <input
                                    type="radio"
                                    name="plan"
                                    value="Trio"
                                    checked={selectedPlan === "Trio"}
                                    onChange={() => setSelectedPlan("Trio")}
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
        </div>
    );
};

export default HorizontalTemplate;
