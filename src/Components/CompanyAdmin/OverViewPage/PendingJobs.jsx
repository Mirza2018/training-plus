import React, { useEffect, useState } from "react";
import axios from "axios";
import PendingJobsTable from "./PendingJobsTable";

const PendingJobs = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/jobsData.json");
        setData(response?.data); // Make sure this is an array
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);
  return (
    <div
      className="text-primary-text-color  rounded-xl mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className="mx-auto  flex items-center justify-between">
          <p className="text-xl font-bold">Pending Jobs</p>
        </div>
      </div>
      <PendingJobsTable data={data} pageSize={6} />
    </div>
  );
};
export default PendingJobs;
