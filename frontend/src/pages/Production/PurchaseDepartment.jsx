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
    <div className="max-w-4xl mx-auto bg-blue-100 p-6 rounded-xl space-y-6">
      <h2 className="text-xl font-semibold">Vos décisions : Département Achats</h2>

      {/* RANGE BUTTONS */}
      <div className="flex flex-wrap gap-2">
        {["bas", "moyen", "haut"].map((r) => (
          <button
            key={r}
            onClick={() => setSelectedRange(r)}
            className={`flex-1 min-w-[140px] py-2 rounded-lg font-semibold transition ${selectedRange === r
              ? "bg-blue-600 text-white"
              : "bg-white text-blue-800"
              }`}
          >
            {RANGE_LABEL[r]}
          </button>
        ))}
      </div>

      {/* COMPONENT TABS */}
      <div className="flex gap-6 text-sm font-medium">
        {["composant1", "composant2", "emballage"].map((c) => (
          <span
            key={c}
            onClick={() => setSelectedComponent(c)}
            className={`cursor-pointer pb-1 ${selectedComponent === c
              ? "text-blue-600 border-b-2 border-blue-600"
              : ""
              }`}
          >
            {c}
          </span>
        ))}
      </div>

      {/* DROPDOWN */}
      <button
        onClick={() =>
          setExpanded(expanded === "international" ? null : "international")
        }
        className="w-full bg-white border rounded-lg px-4 py-3 flex justify-between"
      >
        Fournisseurs internationaux
        <span
          className={`transition ${expanded ? "rotate-90" : ""
            } inline-block`}
        >
          ▸
        </span>
      </button>

      {expanded && (
        <div className="bg-gray-100 p-4 rounded-lg space-y-4">
          {/* ATELIER */}
          <div>
            <label className="font-semibold">Atelier</label>
            <select
              value={atelier}
              onChange={(e) => setAtelier(Number(e.target.value))}
              className="w-full mt-1 p-2 border rounded"
            >
              <option value={1}>Atelier 1</option>
              <option value={2}>Atelier 2</option>
              <option value={3}>Atelier 3</option>
            </select>
          </div>

          {/* FILTERS */}
          <div className="grid md:grid-cols-3 gap-4 bg-white p-4 rounded-lg">
            <div>
              <p className="font-semibold mb-1">Qualification</p>
              {["exp", "non-exp"].map((q) => (
                <label key={q} className="block text-sm">
                  <input
                    type="checkbox"
                    className="mr-2"
                    onChange={(e) =>
                      setFilters((f) => ({
                        ...f,
                        qualification: e.target.checked
                          ? [...f.qualification, q]
                          : f.qualification.filter((x) => x !== q),
                      }))
                    }
                  />
                  {q}
                </label>
              ))}
            </div>

            <div>
              <p className="font-semibold mb-1">Genre</p>
              {["homme", "femme"].map((g) => (
                <label key={g} className="block text-sm">
                  <input
                    type="checkbox"
                    className="mr-2"
                    onChange={(e) =>
                      setFilters((f) => ({
                        ...f,
                        genre: e.target.checked
                          ? [...f.genre, g]
                          : f.genre.filter((x) => x !== g),
                      }))
                    }
                  />
                  {g}
                </label>
              ))}
            </div>

            <div>
              <p className="font-semibold mb-1">Âge minimum</p>
              <input
                type="number"
                className="w-full p-2 border rounded"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, age: e.target.value }))
                }
              />
            </div>
          </div>

          {/* SUPPLIERS */}
          <div className="space-y-3 max-h-[400px] overflow-auto">
            {filteredSuppliers.length ? (
              filteredSuppliers.map((s) => (
                <div
                  key={s._id}
                  className={`flex gap-4 bg-white p-4 rounded-lg shadow ${selectedSuppliers.includes(s._id)
                    ? "border-2 border-blue-500 bg-blue-50"
                    : ""
                    }`}
                >
                  <img
                    src={s.image}
                    className="w-14 h-14 rounded-full"
                    alt=""
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{s.name}</h4>
                    <p className="text-sm text-gray-600">{s.type}</p>
                    <p className="text-sm">Qualité: {s.quality}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <div className="text-blue-600 font-bold">
                      {s.price.toLocaleString()} $
                    </div>
                    <button
                      onClick={() => toggleSupplier(s._id)}
                      className={`px-4 py-1 rounded text-sm ${selectedSuppliers.includes(s._id)
                        ? "bg-red-500 text-white"
                        : "bg-blue-600 text-white"
                        }`}
                    >
                      {selectedSuppliers.includes(s._id)
                        ? "Annuler"
                        : "Sélectionner"}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">
                Aucun fournisseur trouvé
              </p>
            )}
          </div>
          {/* ACTIONS */}
          <div className="flex flex-col md:flex-row gap-3">
            <button
              onClick={() => setSelectedSuppliers([])}
              className="flex-1 border border-blue-600 text-blue-600 py-2 rounded-lg"
            >
              Annuler
            </button>
            <button
              onClick={() =>
                alert(
                  `Confirmé\nAtelier ${atelier}\n${selectedSuppliers.length} fournisseur(s)`
                )
              }
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
            >
              Confirmer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default PurchaseDepartment;
