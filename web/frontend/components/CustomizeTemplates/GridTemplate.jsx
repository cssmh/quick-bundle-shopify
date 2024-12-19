import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const plans = [
    { id: "Single", name: "Buy 1", price: "Rs.20,00", discount: null },
    { id: "Duo", name: "Buy 2", price: "Rs.35,00", discount: "-15%" },
    { id: "Trio", name: "Buy 3", price: "Rs.45,00", discount: "-30%" },
    { id: "Quad", name: "Buy 4", price: "Rs.55,00", discount: "-40%" },
    { id: "Quint", name: "Buy 5", price: "Rs.65,00", discount: "-50%" },
    { id: "Hex", name: "Buy 6", price: "Rs.75,00", discount: "-60%" },
];

const GridTemplate = ({
    blockTitle,
    selectedPlan,
    setSelectedPlan,
    colorBoxes,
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
            <div className="mt-5 grid grid-cols-2 gap-2">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`cursor-pointer border p-2 rounded-xl flex items-center justify-between ${
                            selectedPlan === plan.id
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
                                value={plan.id}
                                checked={selectedPlan === plan.id}
                                onChange={() => setSelectedPlan(plan.id)}
                                className="radio accent-black"
                                style={{ transform: "scale(1.5)" }}
                            />
                            <div>
                                <h3 className="text-base font-semibold text-gray-900">
                                    {plan.name}
                                </h3>
                                {plan.discount && (
                                    <p className="text-[8px] p-[2px] px-[6px] rounded-lg bg-[#a7a6a6]">
                                        {plan.discount}
                                    </p>
                                )}
                            </div>
                        </div>
                        <p>
                            <span className="text-base font-semibold text-gray-900">
                                {plan.price}
                            </span>
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GridTemplate;
