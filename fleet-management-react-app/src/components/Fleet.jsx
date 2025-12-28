import React from "react";
import { useState } from "react";

function Fleet() {
  const [fleets, setFleets] = useState([]);
  const [form, setForm] = useState({
    reg: "",
    category: "",
    driver: "",
    satus: "Available",
  });
  const addFleet = () => {
    if (!form.reg || !form.category || !form.driver) {
      alert("All fields required");
      return;
    }
    setFleets([...fleets, { ...form, id: Date.now() }]);
    setForm({ reg: "", category: "", driver: "", satus: "Available" });
  };

  const updateDriver = (id) => {
    const name = prompt("Enter new driver name:");
    if (!name) return;

    setFleets(fleets.map((f) => (f.id === id ? { ...f, driver: name } : f)));
  };
  const tggleStatus = (id) => {
    setFleets(
      fleets.map((f) =>
        f.id === id
          ? {
              ...f,
              status: f.status === "Available" ? "Unavailable" : "Available",
            }
          : f
      )
    );
  };
  const deleteFleet = (id) => {
    if (confirm("are you sure?")) {
      setFleets(fleets.filter((f) => f.id !== id));
    }
  };

  return(
    <div>
        <h3>Add Fleet</h3>
        <input placeholder="Vehicle Reg No"
        value={form.reg}
        onChange={(e) => setForm({ ...form, reg: e.target.value })}
        />
        <br />
        <select 
        value={form.category}
        onChange={(e)=>
            setForm({...form, category: e.target.value})
        }
        >
            <option value="">Select Category</option>
            <option>Auto</option>
            <option>Car</option>
            <option>Truck</option>
            <option>Bus</option>
            </select>
            <br />
            <input
            placeholder="Driver Name"
            value={form.driver}
            onChange={(e) => setForm({ ...form, driver: e.target.value })}
            />
            <br />
            <button onClick={addFleet}>Add Fleet</button>
    </div>

  )
}

export default Fleet;
