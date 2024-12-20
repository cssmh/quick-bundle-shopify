import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";
import img1 from "../../assets/shirt.png";
import img2 from "../../assets/shirt2.png";
import img3 from "../../assets/shirt3.png";

const ImageWithGift = ({ selectedThirdPlan, setSelectedThirdPlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedThirdPlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="space-y-2 flex-grow">
                <div
                    onClick={() => setSelectedThirdPlan("Single")}
                    className={`cursor-pointer border p-2 rounded-md flex items-center justify-between gap-4 ${
                        selectedThirdPlan === "Single"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <img src={img1} className="w-10" alt="" />
                        <h3 className="text-lg font-bold text-gray-900">
                            Single T-shirt
                        </h3>
                    </div>
                    <span className="text-lg font-bold text-gray-900">
                        €20,00
                    </span>
                </div>
                {/* Duo Plan */}
                <div
                    onClick={() => setSelectedThirdPlan("Duo")}
                    className={`cursor-pointer border p-2 rounded-md ${
                        selectedThirdPlan === "Duo"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <img src={img2} className="w-10" alt="" />
                            <div className="flex-1 flex flex-col">
                                <div className="flex items-center gap-1">
                                    <h3 className="text-lg font-bold text-gray-900">
                                        2x T-shirt
                                    </h3>
                                    <p className="text-[9px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                        -15%
                                    </p>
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
                        {selectedThirdPlan === "Duo" && (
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
                                        <option value="Medium">Medium</option>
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
                    </div>
                </div>
                {/* Trio Plan */}
                <div
                    onClick={() => setSelectedThirdPlan("Trio")}
                    className={`cursor-pointer border p-2 rounded-md ${
                        selectedThirdPlan === "Trio"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <img src={img3} className="w-10" alt="" />
                            <div className="flex-1 flex flex-col">
                                <div className="flex items-center gap-1">
                                    <h3 className="text-lg font-bold text-gray-900">
                                        3x T-shirt
                                    </h3>
                                    <p className="text-[9px] p-[3px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                        -30%
                                    </p>
                                </div>
                                <p className="text-[12px] text-gray-500">
                                    €14,00 per item
                                </p>
                            </div>
                        </div>
                        <p>
                            <p className="text-lg font-bold text-gray-900">
                                €45,00
                            </p>
                            <p className="line-through text-right">€60,00</p>
                        </p>
                    </div>
                    <div className="mt-2">
                        {selectedThirdPlan === "Trio" && (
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
                                        <option value="Medium">Medium</option>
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
                                    <p>#3</p>
                                    <select
                                        name="category"
                                        id="category"
                                        className="p-[3px] border border-gray-300 rounded-md"
                                    >
                                        <option value="Small">Small</option>
                                        <option value="Medium">Medium</option>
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
                    </div>
                    <div className="p-1 bg-black text-white mt-2">
                        + FREE 50pcs sticker pack!
                    </div>
                </div>
            </div>
            <div>
                <p className="font-semibold text-center mt-6">
                    Bundles with images + free gift
                </p>
                <div className="mt-2 text-center">
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=image-with-free-gift",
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

export default ImageWithGift;
