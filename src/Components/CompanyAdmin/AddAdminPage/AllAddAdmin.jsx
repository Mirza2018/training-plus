import React, { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import AddAdminTable from "./AddAdminTable";



const AllAddAdmin = () => {
  const [data, setData] = useState([]);
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/customerData.json");
        setData(response?.data); // Make sure this is an array
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="mt-8">
      <AddAdminTable data={data} pageSize={12} />
    </div>
  );
};
export default AllAddAdmin;
