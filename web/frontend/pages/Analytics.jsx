import { Button, Popover, ActionList } from "@shopify/polaris";
import { FaCheck } from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
import { MdErrorOutline, MdFilterList } from "react-icons/md";
import { useState, useCallback } from "react";

const Analytics = () => {
    const [active, setActive] = useState(false);
    const [activeDate, setActiveDate] = useState(false);

    const toggleActive = useCallback(() => setActive((active) => !active), []);
    const toggleActiveDate = useCallback(
        () => setActiveDate((activeDate) => !activeDate),
        [],
    );

    const activator = (
        <Button onClick={toggleActive} disclosure>
            <div className="flex items-center gap-2">
                <MdFilterList className="text-lg" />
                <span>All bundle deals</span>
            </div>
        </Button>
    );

    const activatorDate = (
        <Button onClick={toggleActiveDate} disclosure>
            <div className="flex items-center gap-2">
                <CiCalendarDate className="text-lg" />
                <span>Last 30da</span>
            </div>
        </Button>
    );

    return (
        <div className="max-w-[1080px] mx-auto my-6">
            <h1 className="text-xl font-semibold mb-5">Analytics</h1>
            <div className="flex justify-between space-x-4 mb-5">
                <Popover
                    active={active}
                    activator={activator}
                    autofocusTarget="first-node"
                    onClose={toggleActive}
                >
                    <ActionList
                        actionRole="menuitem"
                        items={[
                            {
                                content: (
                                    <p className="flex items-center gap-2">
                                        All bundle deals <FaCheck />
                                    </p>
                                ),
                            },
                        ]}
                    />
                </Popover>
                <Popover
                    active={activeDate}
                    activator={activatorDate}
                    autofocusTarget="first-node"
                    onClose={toggleActiveDate}
                >
                    <ActionList
                        actionRole="menuitem"
                        items={[
                            { content: "Today" },
                            { content: "Yesterday" },
                            { content: "Last 7d" },
                            { content: "Last 30d" },
                            { content: "Last 90d" },
                            { content: "Last 365d" },
                            { content: "Last month" },
                            { content: "Last 12 months" },
                            { content: "Last year" },
                        ]}
                    />
                </Popover>
            </div>
            <div className="flex space-x-4">
                <div className="bg-white flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg w-1/4">
                    <div className="flex justify-between w-full mb-2">
                        <span className="text-base font-semibold">
                            Visitors
                        </span>
                        <div className="relative group">
                            <MdErrorOutline className="text-lg text-[#bababa]" />
                            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-8 hidden group-hover:block text-xs p-1 rounded-md w-40 text-center whitespace-normal bg-white">
                                All visitors that reach the product with a<br />
                                bundle widget
                            </span>
                        </div>
                    </div>
                    <div className="bg-white flex items-center w-full">
                        <span className="text-3xl font-bold mr-2">0</span>
                    </div>
                </div>
                <div className="bg-white flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg w-1/4">
                    <div className="flex justify-between w-full mb-2">
                        <span className="text-base font-semibold">
                            Bundle orders
                        </span>
                        <div className="relative group">
                            <MdErrorOutline className="text-lg text-[#bababa]" />
                            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-8 hidden group-hover:block text-xs p-1 rounded-md w-40 text-center whitespace-normal bg-white">
                                All visitors that reach the product with a<br />
                                bundle widget
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center w-full">
                        <span className="text-3xl font-bold mr-2">0</span>
                    </div>
                </div>
                <div className="bg-white flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg w-1/4">
                    <div className="flex justify-between w-full mb-2">
                        <span className="text-base font-semibold">
                            Conversion to bundle
                        </span>
                        <div className="relative group">
                            <MdErrorOutline className="text-lg text-[#bababa]" />
                            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-8 hidden group-hover:block text-xs p-1 rounded-md w-40 text-center whitespace-normal bg-white">
                                All visitors that reach the product with a<br />
                                bundle widget
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center w-full">
                        <span className="text-3xl font-bold mr-2">0%</span>
                    </div>
                </div>
                <div className="bg-white flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg w-1/4">
                    <div className="flex justify-between w-full mb-2">
                        <span className="text-base font-semibold">
                            Added revenue
                        </span>
                        <div className="relative group">
                            <MdErrorOutline className="text-lg text-[#bababa]" />
                            <span className="absolute bottom-0 -left-16 transform -translate-x-1/2 mb-8 hidden group-hover:block text-xs p-1 rounded-md w-40 text-center whitespace-normal bg-white">
                                All visitors that reach the product with a<br />
                                bundle widget
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center w-full">
                        <span className="text-3xl font-bold mr-2">PKR 0.00</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
