import React, { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";

import ChallengesTable from "./ChallengesTable";
import { useAllChallengeQuery } from "../../../redux/api/adminApi";

const AllChallenges = () => {
      const [filters, setFilters] = useState({
        page: 1,
        limit: 8,
      });

      const onPageChange = (page, limit) => {
        setFilters((prev) => ({
          ...prev,
          page,
          limit,
        }));
      };

  const { data, isLoading } = useAllChallengeQuery();
    const handleSearch = (search) => {
      setFilters((prev) => ({
        ...prev,
        search: search,
      }));
    };
  

  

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
      <ChallengesTable
        data={data?.data?.attributes?.challenge}
        meta={data?.data?.attributes?.pagination}
        handleSearch={handleSearch}
        loading={isLoading}
      />
    </div>
  );
};
export default AllChallenges;
