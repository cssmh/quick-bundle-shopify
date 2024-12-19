import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const BogoWithFreeGiftTemplate = ({
    blockTitle,
    selectedPlan,
    colorBoxes,
    setSelectedPlan,
}) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-6">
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

            {/* Plan Selection */}
            <div className="space-y-2 mt-5 flex-grow">
                {/* Single Plan */}
                <div
                    onClick={() => setSelectedPlan("Single")}
                    className={`cursor-pointer border p-3 rounded-xl flex items-center justify-between gap-4 ${
                        selectedPlan === "Single"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                    style={{
                        borderColor: colorBoxes[2],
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
                        <h3 className="text-[12px] font-bold py-2 text-gray-900">
                            Buy 1, get 1 free
                        </h3>
                        <p className="text-[8px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
                            Save -50%
                        </p>
                    </div>
                    <p>
                        <p className="text-base text-gray-900">€35,00</p>
                        <p className="line-through text-right">€40,00</p>
                    </p>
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
                            <p className="text-base text-gray-900">€35,00</p>
                            <p className="line-through text-right">€40,00</p>
                        </p>
                    </div>
                </div>

                {/* Trio Plan */}
                <div
                    onClick={() => setSelectedPlan("Trio")}
                    className={`cursor-pointer border p-3 rounded-xl ${
                        selectedPlan === "Trio"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                    style={{
                        borderColor: colorBoxes[2],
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
                            <p className="text-base text-gray-900">€45,00</p>
                            <p className="line-through text-right">€60,00</p>
                        </p>
                    </div>
                    <p
                        className={`p-1 rounded-lg ${selectedPlan === "Trio" ? "bg-black text-white" : "bg-[#a5a5a5]"}`}
                    >
                        + FREE special gift worth €15,00!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BogoWithFreeGiftTemplate;
