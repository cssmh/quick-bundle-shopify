import { Button } from "@shopify/polaris";
import { Link } from "react-router-dom";
const plans2 = [
    {
        id: "Single",
        name: "Buy 1",
        price: "€20,00",
        discount: null,
        disPrice: null,
    },
    {
        id: "Duo",
        name: "Buy 2",
        price: "€35,00",
        discount: "-15%",
        disPrice: "€35,00",
    },
    {
        id: "Trio",
        name: "Buy 3",
        price: "€45,00",
        discount: "-30%",
        disPrice: "€35,00",
    },
    {
        id: "Quad",
        name: "Buy 4",
        price: "€55,00",
        discount: "-40%",
        disPrice: "€35,00",
    },
    {
        id: "Quint",
        name: "Buy 5",
        price: "€65,00",
        discount: "-50%",
        disPrice: "€35,00",
    },
    {
        id: "Hex",
        name: "Buy 6",
        price: "€75,00",
        discount: "-60%",
        disPrice: "€35,00",
    },
];

const Plain = ({ visibility, setVisibility }) => {
    const fakeData = {
        plans: [
            { name: "Single", price: 20 },
            { name: "Duo", price: 35, discount: "15%" },
            { name: "Trio", price: 45, discount: "25%" },
        ],
        visibility,
    };
    return (
        <div className="bg-white p-4 flex flex-col">
            <div className="grid grid-cols-1 gap-1 flex-grow">
                {plans2.map((plan) => (
                    <div
                        key={plan.id}
                        className="cursor-pointer rounded-md flex items-center justify-between"
                        onClick={() => setVisibility(plan.id)}
                    >
                        <div
                            className="flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <input
                                type="radio"
                                name="visibility"
                                value={plan.id}
                                checked={visibility === plan.id}
                                onChange={() => setVisibility(plan.id)}
                                className="radio accent-black"
                                style={{ transform: "scale(1.5)" }}
                            />
                            <h3 className="text-[12px] text-gray-900">
                                {plan.name}
                            </h3>
                            {plan.discount && (
                                <p className="text-[9px] py-[4px] px-[6px] rounded-lg bg-[#d5d5d5]">
                                    {plan.discount}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-1">
                            <p className="text-gray-900">{plan.price}</p>
                            <p className="line-through text-gray-500">
                                {plan.disPrice}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <div>
                <p className="font-semibold text-center mt-6">Plain</p>
                <div className="mt-2 text-center">
                    <Link
                        to={{
                            pathname: "/customize",
                            search: "?template=plain",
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

export default Plain;
