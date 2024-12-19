import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const CompactTemplate = ({
    blockTitle,
    selectedPlan,
    colorBoxes,
    setSelectedPlan,
}) => {
    return (
        <div className="bg-[#ededed] shadow-md rounded-lg p-6">
            {/* Header Section */}
            <div className="flex justify-between">
                <div className="flex items-center gap-1">
                    <h2 className="text-base font-semibold text-gray-800">
                        Preview
                    </h2>
                    <FaArrowUpRightFromSquare />
                </div>
                <button className="font-semisemibold border px-2 py-1 rounded-lg">
                    Run A/B test
                </button>
            </div>
            <div className="flex mt-2 items-center">
                <div
                    style={{
                        borderColor: colorBoxes[2],
                    }}
                    className="flex-grow border-t-2"
                ></div>
                <span
                    className="mx-4 font-semibold text-sm"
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
                        style={{
                            borderColor: colorBoxes[2],
                            backgroundColor:
                                selectedPlan === plan
                                    ? colorBoxes[1]
                                    : "transparent",
                        }}
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="radio"
                                        name="plan"
                                        value={plan}
                                        checked={selectedPlan === plan}
                                        onChange={() => setSelectedPlan(plan)}
                                        className="radio accent-black"
                                        style={{
                                            transform: "scale(1.5)",
                                        }}
                                    />
                                    <h3
                                        style={{
                                            color: colorBoxes[4],
                                        }}
                                        className="text-xl font-semibold"
                                    >
                                        {plan}
                                    </h3>
                                </div>
                                {plan === "Duo" && (
                                    <div>
                                        <p
                                            style={{
                                                backgroundColor: colorBoxes[8],
                                                color: colorBoxes[9],
                                            }}
                                            className="text-sm"
                                        >
                                            FREE SHIPPING
                                        </p>
                                        <p
                                            style={{
                                                color: colorBoxes[5],
                                            }}
                                            className="text-sm"
                                        >
                                            You save 15%
                                        </p>
                                    </div>
                                )}
                                {plan === "Trio" && (
                                    <div>
                                        <p
                                            style={{
                                                backgroundColor: colorBoxes[8],
                                                color: colorBoxes[9],
                                            }}
                                            className="text-sm"
                                        >
                                            FREE SHIPPING
                                        </p>
                                        <p
                                            style={{
                                                color: colorBoxes[5],
                                            }}
                                            className="text-sm"
                                        >
                                            You save 15%
                                        </p>
                                    </div>
                                )}
                            </div>
                            <div className="text-right">
                                <p
                                    style={{
                                        color: colorBoxes[6],
                                    }}
                                    className="text-lg font-semibold"
                                >
                                    {plan === "Single"
                                        ? "Rs.205.40"
                                        : plan === "Duo"
                                          ? "Rs.349.18"
                                          : "Rs.462.15"}
                                </p>
                                {plan !== "Single" && (
                                    <p
                                        style={{
                                            color: colorBoxes[7],
                                        }}
                                        className="text-sm line-through text-gray-500"
                                    >
                                        {plan === "Duo"
                                            ? "Rs.410.80"
                                            : "Rs.616.20"}
                                    </p>
                                )}
                            </div>
                        </div>
                        {plan !== "Single" && selectedPlan === plan && (
                            <div className="mt-4">
                                <p className="text-sm text-gray-600">Color</p>
                                {Array.from({
                                    length: plan === "Duo" ? 2 : 3,
                                }).map((_, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-4 mt-2"
                                    >
                                        <p>#{idx + 1}</p>
                                        <select className="p-2 border rounded-md">
                                            <option value="Green">Green</option>
                                            <option value="Blue">Blue</option>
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
    );
};

export default CompactTemplate;
