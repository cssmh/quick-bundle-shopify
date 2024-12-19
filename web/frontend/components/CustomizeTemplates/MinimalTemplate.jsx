import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const MinimalTemplate = ({
    blockTitle,
    selectedPlan,
    colorBoxes,
    setSelectedPlan,
}) => {
    return (
        <div className="bg-white p-4 flex flex-col">
            {/* Header Section */}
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
                    {blockTitle}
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
                    className={`cursor-pointer border p-2 rounded-xl flex items-center justify-between gap-4 ${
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
                        <input
                            type="radio"
                            name="plan"
                            value="Single"
                            checked={selectedPlan === "Single"}
                            onChange={() => setSelectedPlan("Single")}
                            className="radio accent-black"
                            style={{ transform: "scale(1.5)" }}
                        />
                        <h3
                            className="text-base py-2 text-gray-900"
                            style={{ color: colorBoxes[4] }}
                        >
                            Single
                        </h3>
                    </div>
                    <span className="text-lg text-gray-900">€20,00</span>
                </div>

                {/* Duo Plan */}
                <div
                    onClick={() => setSelectedPlan("Duo")}
                    className={`cursor-pointer border p-3 rounded-xl ${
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
                            <span className="text-base text-gray-900">
                                €35,00
                            </span>
                            <span className="line-through text-right">
                                €40,00
                            </span>
                        </p>
                    </div>
                </div>

                {/* Trio Plan */}
                <div
                    onClick={() => setSelectedPlan("Trio")}
                    className={`cursor-pointer border p-3 bg-[#ededed] rounded-xl ${
                        selectedPlan === "Trio"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                    style={{
                        borderColor: colorBoxes[2],
                        backgroundColor:
                            selectedPlan === "Trio"
                                ? colorBoxes[1]
                                : "transparent",
                    }}
                >
                    <div className="flex items-center justify-between gap-4">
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
                            <span className="text-base text-gray-900">
                                €45,00
                            </span>
                            <span className="line-through text-right">
                                €60,00
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MinimalTemplate;
