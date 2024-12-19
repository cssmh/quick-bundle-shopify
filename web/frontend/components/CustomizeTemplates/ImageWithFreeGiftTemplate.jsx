import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import img1 from "../../assets/shirt.png";
import img2 from "../../assets/shirt2.png";
import img3 from "../../assets/shirt3.png";

const ImageWithFreeGiftTemplate = ({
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
                            <div className="flex justify-start">
                                <div className="flex items-center gap-4">
                                    {plan === "Single" && (
                                        <img
                                            src={img1}
                                            alt="Single T-shirt"
                                            className="w-16 h-16 mx-auto object-contain"
                                        />
                                    )}
                                    {plan === "Duo" && (
                                        <img
                                            src={img2}
                                            alt="Duo T-shirt"
                                            className="w-16 h-16 mx-auto object-contain"
                                        />
                                    )}
                                    {plan === "Trio" && (
                                        <img
                                            src={img3}
                                            alt="Trio T-shirt"
                                            className="w-16 h-16 mx-auto object-contain"
                                        />
                                    )}
                                </div>
                            </div>
                            <div>
                                <div className="flex ">
                                    <h3
                                        style={{
                                            color: colorBoxes[4],
                                        }}
                                        className="text-xl font-semibold"
                                    >
                                        {plan === "Single"
                                            ? "Single WOMENS LONG CARDIGAN"
                                            : plan === "Duo"
                                              ? "2x WOMENS LONG CARDIGAN"
                                              : "3x WOMENS LONG CARDIGAN"}
                                    </h3>
                                </div>
                                {plan === "Single" && (
                                    <div className="text-sm text-gray-500">
                                        Rs.205.40
                                    </div>
                                )}
                                {plan === "Duo" && (
                                    <div>
                                        <p
                                            style={{
                                                backgroundColor: colorBoxes[8],
                                                color: colorBoxes[9],
                                            }}
                                            className="text-sm"
                                        >
                                            -15%
                                        </p>
                                        <p
                                            style={{
                                                color: colorBoxes[5],
                                            }}
                                            className="text-sm"
                                        >
                                            Rs.174.59 per item
                                        </p>
                                        <div className="flex justify-between">
                                            <p
                                                style={{
                                                    color: colorBoxes[6],
                                                }}
                                                className="text-lg font-semibold"
                                            >
                                                Rs.349.18
                                            </p>
                                            <p
                                                style={{
                                                    color: colorBoxes[7],
                                                }}
                                                className="text-sm line-through text-gray-500"
                                            >
                                                Rs.410.80
                                            </p>
                                        </div>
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
                                            -30%
                                        </p>
                                        <p
                                            style={{
                                                color: colorBoxes[5],
                                            }}
                                            className="text-sm"
                                        >
                                            Rs.143.78 per item
                                        </p>
                                        <div className="flex justify-between">
                                            <p
                                                style={{
                                                    color: colorBoxes[6],
                                                }}
                                                className="text-lg font-semibold"
                                            >
                                                Rs.431.34
                                            </p>
                                            <p
                                                style={{
                                                    color: colorBoxes[7],
                                                }}
                                                className="text-sm line-through text-gray-500"
                                            >
                                                Rs.616.20
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        {(plan === "Duo" || plan === "Trio") &&
                            selectedPlan === plan && (
                                <div className="mt-2">
                                    <p
                                        style={{
                                            color: colorBoxes[4],
                                        }}
                                        className="text-sm font-semibold"
                                    >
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
                                            <option value="Medium">
                                                Medium
                                            </option>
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
                                            <option value="Medium">
                                                Medium
                                            </option>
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
                        {plan === "Trio" && selectedPlan === "Trio" && (
                            <div className="mt-2 p-1 bg-black text-white">
                                + FREE 50pcs sticker pack!
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageWithFreeGiftTemplate;
