import React, { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import PendingPayoutsTable from "./PendingPayoutsTable";

const AllPendingPayouts = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/pendingPayoutData.json");
        setData(response?.data); // Make sure this is an array
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="mt-8">
      <PendingPayoutsTable data={data} pageSize={12} />
    </div>
  );
}; 
export default AllPendingPayouts;
