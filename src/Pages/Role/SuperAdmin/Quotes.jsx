import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import { useState } from "react";

import { IoMdAdd } from "react-icons/io";

import AddQuotes from "../../../Components/SuperAdmin/QuotesPage/AddQuotes";
import AllQuotes from "../../../Components/SuperAdmin/QuotesPage/AllQuotes";
import QuotesTable from "../../../Components/SuperAdmin/QuotesPage/QuotesTable";
import { useQuotsListQuery } from "../../../redux/api/adminApi";

const Quotes = () => {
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
    const handleSearch = (search) => {
      setFilters((prev) => ({
        ...prev,
        search: search,
      }));
    };
  const { data, isLoading } = useQuotsListQuery(filters)
  



  const [addCompanyDispatcher, setAddCompanyDispatcher] = useState(false);

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex justify-between">
          <p className="text-3xl  font-bold">Quotes</p>
          <div className="flex flex-col gap-6  ">

            <button
              onClick={() => setAddCompanyDispatcher(true)}
              className="bg-main-color text-black text-base font-bold flex items-center justify-center px-3 rounded-2xl cursor-pointer py-2"
            >
              <IoMdAdd className=" font-bold text-xl" />
              Add Quote
            </button>
          </div>
        </div>{" "}
        <AddQuotes
          addCompanyDispatcher={addCompanyDispatcher}
          setAddCompanyDispatcher={setAddCompanyDispatcher}
        />
        {/* <AllQuotes /> */}
        <div className="mt-8">
          <QuotesTable
            data={data?.data?.attributes?.data}
            meta={data?.data?.attributes?.pagination}
            loading={isLoading}
            onPageChange={onPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Quotes;
