import { useContext, useEffect, useState, useRef } from "react";
import { AuthContext } from "./AuthContext";

const IMAGE =
  "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg";

export default function Dashboard() {
  const { role } = useContext(AuthContext);
  const [restauants, setRestaurants] = useState([]);
  const serchRef = useRef();

  useEffect(() => {
    serchRef.current.focus();
    const date = JSON.parse(localStorage.getItem("evalDate")) || [];
    setRestaurants(date);
  }, []);

  const addRestaurant = () => {
    const newRestaurant = {
      restaurantID: Date.now(),
      restaurantName: "Sample Restaurant",
      address: "Jaipur, Amber Fort, Rajasthan",
      type: "Rajasthani",
      parkingLot: true,
      image: IMAGE,
    };
    const updated = [...restauants, newRestaurant];
    localStorage.setItem("evalData", JSON.stringify(updated));
    setRestaurants(updated);
    alert("Restaurant Added Successfully");
  };
  const deleteRestaurant = (id) => {
    if (!confirm("are you sure you want to delete?")) return;

    const updated = restauants.filter((r) => r.restaurantID !== id);
    localStorage.setItem("evalData", JSON.stringify(updated));
    setRestaurants(updated);
    alert("Restaurant Deleted Successfully");
  };
  return (
    <div>
      <h2>{role === "admin" ? "Admin" : "Customer"} Dashboard</h2>
      <input ref={serchRef} placeholder="Search restaurant..." />
      {role === "admin" && (
        <button onclick={addRestaurant}>Add Restaurant</button>
      )}
      {restauants.map((r) => (
        <div
          key={r.restaurantID}
          style={{ border: "1px solid gray", margin: 10, padding: 10 }}
        >
          <img src={r.image} width="200" />
          <h4>{r.restaurantName}</h4>
          <p>{r.address}</p>
          <p>{r.type}</p>
          <p>parking: {r.parkingLot ? "Yes" : "No"}</p>
          {role === "admin" && (
            <button onClick={() => deleteRestaurant(r.restaurantID)}>
              Delete Restaurant
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
