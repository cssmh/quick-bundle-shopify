import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";

 const plans = [
     { id: "Single", name: "Buy 1", price: "€20,00", discount: null },
     { id: "Duo", name: "Buy 2", price: "€35,00", discount: "-15%" },
     { id: "Trio", name: "Buy 3", price: "€45,00", discount: "-30%" },
     { id: "Quad", name: "Buy 4", price: "€55,00", discount: "-40%" },
     { id: "Quint", name: "Buy 5", price: "€65,00", discount: "-50%" },
     { id: "Hex", name: "Buy 6", price: "€75,00", discount: "-60%" },
 ];

const Grid = ({ selectedSevenPlan, setSelectedSevenPlan }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        selectedSevenPlan,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="grid grid-cols-2 gap-2 flex-grow">
                {plans.map((plan) => (
                    <div
                        key={plan.id}
                        onClick={() => setSelectedSevenPlan(plan.id)}
                        className={`cursor-pointer p-1 border rounded-md flex items-center justify-between ${
                            selectedSevenPlan === plan.id
                                ? "bg-white border-2 border-black"
                                : "bg-[#ededed]"
                        }`}
                    >
                        <div className="flex items-center gap-3">
                            <h3 className="text-[11px] text-gray-900">
                                {plan.name}
                            </h3>
                            {plan.discount && (
                                <p className="text-[9px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                    {plan.discount}
                                </p>
                            )}
                        </div>
                        <span className="text-gray-900">{plan.price}</span>
                    </div>
                ))}
            </div>
            <div>
                <p className="font-semibold text-center mt-6">
                    Minimal high volume quantity breaks
                </p>
                <div className="mt-2 text-center">
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=grid",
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

export default Grid;
