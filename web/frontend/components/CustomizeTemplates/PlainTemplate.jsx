import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const PlainTemplate = ({
    blockTitle,
    selectedPlan,
    setSelectedPlan,
    colorBoxes,
}) => {
    const plans2 = [
        {
            id: "Single",
            name: "Buy 1",
            price: "Rs.20,00",
            discount: null,
            disPrice: null,
        },
        {
            id: "Duo",
            name: "Buy 2",
            price: "Rs.35,00",
            discount: "-15%",
            disPrice: "Rs.35,00",
        },
        {
            id: "Trio",
            name: "Buy 3",
            price: "Rs.45,00",
            discount: "-30%",
            disPrice: "Rs.35,00",
        },
        {
            id: "Quad",
            name: "Buy 4",
            price: "Rs.55,00",
            discount: "-40%",
            disPrice: "Rs.35,00",
        },
        {
            id: "Quint",
            name: "Buy 5",
            price: "Rs.65,00",
            discount: "-50%",
            disPrice: "Rs.35,00",
        },
        {
            id: "Hex",
            name: "Buy 6",
            price: "Rs.75,00",
            discount: "-60%",
            disPrice: "Rs.35,00",
        },
    ];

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

            {/* Divider Section */}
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
            <div className="mt-5 grid grid-cols-1 gap-1 flex-grow px-4">
                {plans2.map((plan) => (
                    <div
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className="cursor-pointer rounded-md flex items-center justify-between"
                        style={{
                            borderColor: colorBoxes[2],
                        }}
                    >
                        <div
                            className="flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <input
                                type="radio"
                                name="plan"
                                value={plan.id}
                                checked={selectedPlan === plan.id}
                                onChange={() => setSelectedPlan(plan.id)}
                                className="radio accent-black"
                                style={{ transform: "scale(1.5)" }}
                            />
                            <h3
                                className="text-lg ml-2 font-semibold text-gray-900 cursor-pointer"
                                onClick={() => setSelectedPlan(plan.id)} // Make the plan name clickable too
                            >
                                {plan.name}
                            </h3>
                            {plan.discount && (
                                <p className="text-[9px] py-[4px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                    {plan.discount}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <p className="text-gray-900 text-lg font-semibold">
                                {plan.price}
                            </p>
                            {plan.disPrice && (
                                <p className="line-through text-base text-gray-500">
                                    {plan.disPrice}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlainTemplate;
