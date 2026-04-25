import React, { useState } from "react";

const SUPPLIERS = [
    {
        _id: "1",
        name: "Supplier Alpha",
        type: "Bas de gamme",
        price: 1200,
        quality: "Bonne",
        image: "https://i.pravatar.cc/100?img=1",
        qualification: "exp",
        genre: "homme",
        age: 35,
    },
    {
        _id: "2",
        name: "Supplier Beta",
        type: "Moyen de gamme",
        price: 2500,
        quality: "Très bonne",
        image: "https://i.pravatar.cc/100?img=2",
        qualification: "non-exp",
        genre: "femme",
        age: 28,
    },
    {
        _id: "3",
        name: "Supplier Gamma",
        type: "Haut de gamme",
        price: 4800,
        quality: "Excellente",
        image: "https://i.pravatar.cc/100?img=3",
        qualification: "exp",
        genre: "homme",
        age: 45,
    },
];

const RANGE_LABEL = {
    bas: "Bas de gamme",
    moyen: "Moyen de gamme",
    haut: "Haut de gamme",
};

function PurchaseDepartment() {
    const [selectedRange, setSelectedRange] = useState("bas");
    const [selectedComponent, setSelectedComponent] = useState("composant1");
    const [expanded, setExpanded] = useState("international");
    const [atelier, setAtelier] = useState(1);
    const [selectedSuppliers, setSelectedSuppliers] = useState([]);
    const [filters, setFilters] = useState({
        qualification: [],
        genre: [],
        age: "",
    });

    const toggleSupplier = (id) => {
        setSelectedSuppliers((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const filteredSuppliers = SUPPLIERS.filter((s) => {
        if (s.type !== RANGE_LABEL[selectedRange]) return false;
        if (
            filters.qualification.length &&
            !filters.qualification.includes(s.qualification)
        )
            return false;
        if (filters.genre.length && !filters.genre.includes(s.genre)) return false;
        if (filters.age && s.age < Number(filters.age)) return false;
        return true;
    });

    return (
        <div className="w-full bg-[#dbe8f0] rounded-3xl p-4 sm:p-8 shadow-lg border border-white/60 space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Vos décisions : Département Achats</h2>

            {/* RANGE BUTTONS */}
            <div className="bg-white rounded-full p-1 flex flex-wrap sm:flex-nowrap gap-1 shadow-sm">
                {["bas", "moyen", "haut"].map((r) => (
                    <button
                        key={r}
                        onClick={() => setSelectedRange(r)}
                        className={`flex-1 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300
                            ${selectedRange === r ? "bg-blue-600 text-white shadow-md" : "text-gray-400 hover:text-blue-600"}`}
                    >
                        {RANGE_LABEL[r]}
                    </button>
                ))}
            </div>

            {/* COMPONENT TABS */}
            <div className="flex flex-wrap gap-4 sm:gap-8 text-xs sm:text-sm font-bold border-b border-white/40 pb-2">
                {["composant1", "composant2", "emballage"].map((c) => (
                    <span
                        key={c}
                        onClick={() => setSelectedComponent(c)}
                        className={`cursor-pointer transition-colors uppercase tracking-wider
                            ${selectedComponent === c ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-400 hover:text-gray-600"}`}
                    >
                        {c}
                    </span>
                ))}
            </div>

            {/* ACCORDION TRIGGER */}
            <div className="space-y-4">
                <button
                    onClick={() => setExpanded(expanded === "international" ? null : "international")}
                    className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-4 flex justify-between items-center shadow-sm hover:shadow-md transition-all group"
                >
                    <span className="font-bold text-gray-700">Fournisseurs internationaux</span>
                    <span className={`text-blue-600 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}>
                        ▼
                    </span>
                </button>

                {expanded && (
                    <div className="space-y-6 animate-in slide-in-from-top-2 duration-300">
                        {/* ATELIER SELECT */}
                        <div className="bg-white/50 p-4 rounded-2xl border border-white/40 space-y-2">
                            <label className="text-sm font-bold text-gray-700">Atelier de destination</label>
                            <select
                                value={atelier}
                                onChange={(e) => setAtelier(Number(e.target.value))}
                                className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold text-gray-600 outline-none focus:ring-2 focus:ring-blue-600/10 appearance-none shadow-sm"
                            >
                                <option value={1}>Atelier 1</option>
                                <option value={2}>Atelier 2</option>
                                <option value={3}>Atelier 3</option>
                            </select>
                        </div>

                        {/* FILTERS GRID */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white/40 p-4 rounded-2xl border border-white/40">
                            <div>
                                <p className="text-xs font-bold text-blue-600 uppercase mb-3">Qualification</p>
                                <div className="space-y-2">
                                    {["exp", "non-exp"].map((q) => (
                                        <label key={q} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                onChange={(e) =>
                                                    setFilters((f) => ({
                                                        ...f,
                                                        qualification: e.target.checked
                                                            ? [...f.qualification, q]
                                                            : f.qualification.filter((x) => x !== q),
                                                    }))
                                                }
                                            />
                                            <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 uppercase">{q}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-bold text-blue-600 uppercase mb-3">Genre</p>
                                <div className="space-y-2">
                                    {["homme", "femme"].map((g) => (
                                        <label key={g} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                onChange={(e) =>
                                                    setFilters((f) => ({
                                                        ...f,
                                                        genre: e.target.checked
                                                            ? [...f.genre, g]
                                                            : f.genre.filter((x) => x !== g),
                                                    }))
                                                }
                                            />
                                            <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 uppercase">{g}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <p className="text-xs font-bold text-blue-600 uppercase mb-3">Âge minimum</p>
                                <input
                                    type="number"
                                    placeholder="Âge"
                                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-600 outline-none focus:ring-2 focus:ring-blue-600/10 shadow-sm"
                                    onChange={(e) => setFilters((f) => ({ ...f, age: e.target.value }))}
                                />
                            </div>
                        </div>

                        {/* SUPPLIERS LIST */}
                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredSuppliers.length ? (
                                filteredSuppliers.map((s) => (
                                    <div
                                        key={s._id}
                                        className={`flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border-2 transition-all
                                            ${selectedSuppliers.includes(s._id) ? "border-blue-600 bg-blue-50" : "border-transparent hover:shadow-md"}`}
                                    >
                                        <div className="flex items-center gap-4 flex-1">
                                            <img src={s.image} className="w-14 h-14 rounded-full border-2 border-white shadow-sm" alt="" />
                                            <div>
                                                <h4 className="font-bold text-gray-900">{s.name}</h4>
                                                <div className="flex flex-wrap gap-2 mt-1">
                                                    <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold uppercase">{s.quality} Quality</span>
                                                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-bold uppercase">{s.qualification}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between sm:flex-col sm:items-end sm:justify-center gap-2">
                                            <div className="text-lg font-black text-blue-600">
                                                {s.price.toLocaleString()} $
                                            </div>
                                            <button
                                                onClick={() => toggleSupplier(s._id)}
                                                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-sm
                                                    ${selectedSuppliers.includes(s._id) ? "bg-red-500 text-white" : "bg-blue-600 text-white"}`}
                                            >
                                                {selectedSuppliers.includes(s._id) ? "Annuler" : "Sélectionner"}
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 bg-white/30 rounded-2xl border-2 border-dashed border-white/50">
                                    <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Aucun fournisseur trouvé</p>
                                </div>
                            )}
                        </div>

                        {/* FINAL ACTIONS */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/40">
                            <button
                                onClick={() => setSelectedSuppliers([])}
                                className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all active:scale-95"
                            >
                                Réinitialiser
                            </button>
                            <button
                                onClick={() => alert(`Confirmé\nAtelier ${atelier}\n${selectedSuppliers.length} fournisseur(s)`)}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-900/10"
                            >
                                Confirmer la sélection
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
export default PurchaseDepartment;
