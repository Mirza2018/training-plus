import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import AllFeedback from "../../../Components/SuperAdmin/FeedbackPage/AllFeedback";
import { useFeedbackListQuery } from "../../../redux/api/adminApi";
import FeedbackTable from "../../../Components/SuperAdmin/FeedbackPage/FeedbackTable";
import { useState } from "react";

const Feedback = () => {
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
  const { data, isLoading } = useFeedbackListQuery(filters);

    const handleSearch = (search) => {
      setFilters((prev) => ({
        ...prev,
        search: search,
      }));
    };
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl  font-bold">Feedback</p>
          {/* <div className="flex gap-4 items-center">
            <Input
              placeholder="Search here..."
              prefix={
                <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
              }
            />
          </div> */}
        </div>
        {/* <AllFeedback /> */}

        
        <div className="mt-8">
          <FeedbackTable
            data={data?.data?.attributes?.feedback}
            meta={data?.data?.attributes?.pagination}
            loading={isLoading}
            onPageChange={onPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Feedback;
