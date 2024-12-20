import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";

const BogoWithGift = ({ selectedSixPlan, setSelectedSixPlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedSixPlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="space-y-2 flex-grow">
                <div
                    onClick={() => setSelectedSixPlan("Single")}
                    className={`cursor-pointer border p-2 rounded-xl flex items-center justify-between gap-4 ${
                        selectedSixPlan === "Single"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center gap-3">
                        <input
                            type="radio"
                            name="planc"
                            value="Single"
                            checked={selectedSixPlan === "Single"}
                            onChange={() => setSelectedSixPlan("Single")}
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
                    onClick={() => setSelectedSixPlan("Duo")}
                    className={`cursor-pointer border p-2 rounded-md ${
                        selectedSixPlan === "Duo"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <input
                                type="radio"
                                name="planc"
                                value="Duo"
                                checked={selectedSixPlan === "Duo"}
                                onChange={() => setSelectedSixPlan("Duo")}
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
                    onClick={() => setSelectedSixPlan("Trio")}
                    className={`cursor-pointer border p-2 rounded-md ${
                        selectedSixPlan === "Trio"
                            ? "bg-white border-2 border-black"
                            : "bg-[#ededed]"
                    }`}
                >
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <input
                                type="radio"
                                name="planc"
                                value="Trio"
                                checked={selectedSixPlan === "Trio"}
                                onChange={() => setSelectedSixPlan("Trio")}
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
                        className={`p-1 rounded-lg ${selectedSixPlan === "Trio" ? "bg-black text-white" : "bg-[#a5a5a5]"}`}
                    >
                        + FREE special gift worth €15,00!
                    </p>
                </div>
            </div>
            <div>
                <p className="font-semibold text-center mt-6">
                    BOGO high volume with free gift
                </p>
                <div className="mt-2 text-center">
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=bogo-with-free-gift",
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

export default BogoWithGift;
