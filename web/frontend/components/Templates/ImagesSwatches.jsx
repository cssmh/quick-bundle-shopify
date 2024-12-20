import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";
import img1 from "../../assets/shirt.png";
import img2 from "../../assets/shirt2.png";

const ImagesSwatches = ({ selectedFifthPlan, setSelectedFifthPlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedFifthPlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="space-y-2 flex-grow">
                <div
                    onClick={() => setSelectedFifthPlan("Single")}
                    className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                        selectedFifthPlan === "Single"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <img src={img1} className="w-10" alt="" />
                        <div>
                            <p className="text-lg font-bold text-gray-900">
                                Single
                            </p>
                            <span className="text-[12px] text-gray-500">
                                Standard Price
                            </span>
                        </div>
                    </div>
                    <span className="text-lg font-bold text-gray-900">
                        €20,00
                    </span>
                </div>
                {/* Duo Plan */}
                <div
                    onClick={() => setSelectedFifthPlan("Duo")}
                    className={`cursor-pointer border p-2 rounded-md ${
                        selectedFifthPlan === "Duo"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <img src={img2} className="w-10" alt="" />
                            <div className="flex-1 flex flex-col">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Duo
                                    </h3>
                                    <p>You save 15%</p>
                                </div>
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
                        {selectedFifthPlan === "Duo" && (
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
                                    <div className="flex border p-1 items-center gap-2">
                                        <div
                                            className="w-5 h-5 bg-black rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Black")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-red-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Red")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-blue-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Blue")
                                            }
                                        ></div>
                                    </div>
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
                                    <div className="flex border p-1 items-center gap-2">
                                        <div
                                            className="w-5 h-5 bg-black rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Black")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-red-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Red")
                                            }
                                        ></div>
                                        <div
                                            className="w-5 h-5 bg-blue-500 rounded-full cursor-pointer"
                                            onClick={() =>
                                                handleColorSelect("Blue")
                                            }
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div>
                <p className="font-semibold text-center mt-6">
                    Bundles with images + swatches
                </p>
                <div className="mt-2 text-center">
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=images-and-swatches",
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

export default ImagesSwatches;
