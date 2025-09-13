import { useEffect, useState } from "react";
// import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import FAQsTable from "./FAQsTable";
import { useFandqListQuery } from "../../../redux/api/adminApi";

const AllFAQs = () => {
    const [filters, setFilters] = useState({
      page: 1, 
      limit: 3, 
    });
  
    const onPageChange = (page, limit) => {
      setFilters((prev) => ({
        ...prev,
        page,
        limit,
      }));
    };
  const { data, isLoading } = useFandqListQuery(filters);


  return (
    <div className="mt-8">
      <FAQsTable
        data={data?.data?.attributes?.result}
        meta={data?.data?.attributes?.pagination}
        loading={isLoading}
        onPageChange={onPageChange}
      />
    </div>
  );
};
export default AllFAQs;
