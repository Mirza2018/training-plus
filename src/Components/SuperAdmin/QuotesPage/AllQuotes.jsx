import { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import QuotesTable from "./QuotesTable";
 
const AllQuotes = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/allCategories.json");
        setData(response?.data); // Make sure this is an array
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="mt-8">
      <QuotesTable data={data} pageSize={12} />
    </div>
  );
};
export default AllQuotes;
