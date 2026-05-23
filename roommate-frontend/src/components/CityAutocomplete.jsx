import React, { useState, useEffect } from "react";
import Papa from "papaparse";

const CityAutocomplete = ({ onSelect }) => {
  const [query, setQuery] = useState("");
  const [cities, setCities] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetch("/cities.csv")
      .then((res) => res.text())
      .then((text) => {
        const result = Papa.parse(text, {
          header: false,
          skipEmptyLines: true,
        });

        const rows = result.data.slice(1);

        const formatted = rows.map((row) => ({
          city: row[1],
          state: row[4],
        }));

        setCities(formatted);
      });
  }, []);

  const handleChange = (value) => {
    setQuery(value);

    if (!value) {
      setFiltered([]);
      return;
    }

    const results = cities
      .filter((item) =>
        item.city?.toLowerCase().startsWith(value.toLowerCase())
      )
      .slice(0, 8);

    setFiltered(results);
  };

  return (
    <div className="relative">
      <input
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Search city..."
        className="w-full px-4 py-3 rounded-xl outline-none"
      />

      {filtered.length > 0 && (
        <div className="absolute w-full bg-white mt-2 rounded-xl shadow-lg max-h-48 overflow-y-auto z-50">
          {filtered.map((item, i) => (
            <div
              key={i}
              onClick={() => onSelect(item.city)}
              className="px-4 py-2 hover:bg-blue-500 hover:text-white cursor-pointer"
            >
              {item.city}, {item.state}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CityAutocomplete;