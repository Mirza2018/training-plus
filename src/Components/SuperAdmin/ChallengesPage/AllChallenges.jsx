import React, { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";

import ChallengesTable from "./ChallengesTable";

const AllChallenges = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/challengesData.json");
        setData(response?.data); // Make sure this is an array
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="mt-8">
      <ChallengesTable data={data} pageSize={12} />
    </div>
  );
};
export default AllChallenges;
