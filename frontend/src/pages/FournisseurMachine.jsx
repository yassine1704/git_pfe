import React, { useState } from "react";

const FournisseurMachine = () => {
    const [expandedSection, setExpandedSection] = useState(null);
    const [values, setValues] = useState({
        international: { quantity: 10, price: 0, delivery: 10, setup: 10 },
        national: { quantity: 10, price: 0, delivery: 10, setup: 10 },
        competitors: { quantity: 10, price: 10000, delivery: 10, setup: 10 },
    });

    const toggleSection = (section) => {
        setExpandedSection(expandedSection === section ? null : section);
    };

    const adjustValue = (section, field, delta) => {
        const step = field === "price" ? 100 : 1;
        setValues((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: Math.max(0, prev[section][field] + delta * step),
            },
        }));
    };

    const NumberInput = ({ section, field }) => (
        <div className="relative flex items-center">
            <input
                type="number"
                readOnly
                value={values[section][field]}
                className="w-full h-10 rounded-md border border-gray-300 bg-gray-50 text-center text-sm pr-14"
            />
            <div className="absolute right-2 flex gap-1">
                <button
                    onClick={() => adjustValue(section, field, -1)}
                    className="w-5 h-5 rounded bg-blue-100 text-blue-500 text-xs hover:bg-blue-200"
                >
                    −
                </button>
                <button
                    onClick={() => adjustValue(section, field, 1)}
                    className="w-5 h-5 rounded bg-blue-100 text-blue-500 text-xs hover:bg-blue-200"
                >
                    +
                </button>
            </div>
        </div>
    );

    const Section = ({ title, section }) => (
        <>
            <button
                onClick={() => toggleSection(section)}
                className="w-full flex justify-between items-center px-3 py-3 border border-gray-300 rounded-t-md bg-gradient-to-r from-gray-100 to-white text-sm font-medium hover:bg-gray-200"
            >
                {title} <span>▾</span>
            </button>

            <div
                className={`border border-t-0 border-gray-300 rounded-b-md overflow-hidden transition-all duration-300 ${expandedSection === section ? "max-h-[500px] p-4" : "max-h-0 p-0"
                    }`}
            >
                {["quantity", "price", "delivery", "setup"].map((field) => (
                    <div key={field} className="mb-4">
                        <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-2">
                            {field === "quantity" && "Quantités à acheter"}
                            {field === "price" && "Prix"}
                            {field === "delivery" && "Délais de livraison"}
                            {field === "setup" && "Temps de mise en place"}
                            <span className="text-blue-500 text-xs">ⓘ</span>
                        </label>
                        <NumberInput section={section} field={field} />
                    </div>
                ))}

                <div className="mb-4">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Modalités de paiement <span className="text-blue-500 text-xs">ⓘ</span>
                    </label>
                    <select className="w-full border border-gray-300 rounded-md bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                        <option>Paypal</option>
                    </select>
                </div>
            </div>
        </>
    );

    return (
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md p-5 text-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Choix des fournisseurs de machine
            </h2>

            <div className="mb-5">
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Type de gamme
                </label>
                <select className="w-full border border-gray-300 rounded-md bg-gray-50 px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                    <option>Bas gamme</option>
                    <option>Moyen de gamme</option>
                    <option>Haut de gamme</option>
                </select>
            </div>

            <Section title="Fournisseurs internationaux" section="international" />
            <Section title="Fournisseurs nationaux" section="national" />
            <Section title="Achat après des concurrents" section="competitors" />

            <div className="flex gap-4 mt-6 max-sm:flex-col">
                <button className="flex-1 border border-gray-300 rounded-md py-3 hover:bg-gray-100">
                    Annuler
                </button>
                <button className="flex-1 bg-blue-800 text-white rounded-md py-3 hover:bg-blue-700">
                    Confirmer
                </button>
            </div>
        </div>
    );
};

export default FournisseurMachine;
