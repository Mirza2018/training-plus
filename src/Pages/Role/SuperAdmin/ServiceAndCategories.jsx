import { SearchOutlined } from "@ant-design/icons";
import { Form, Input, Modal } from "antd";
import React, { useEffect, useState } from "react";
import Categories from "../../../Components/SuperAdmin/ServiceAndCategoriesPage/Categories";
import axios from "axios";
import { IoMdAdd } from "react-icons/io";
import AddWorkOut from "./AddWorkOut";

const ServiceAndCategories = () => {
  const [addCompanyDispatcher, setAddCompanyDispatcher] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/data/categorySerivce.json");
        setData(response?.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-[90vh]  ">
      <div
        className="rounded-xl text-primary-text-color mt-5 mb-10"
        style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
      >
        {/* Header  */}
        <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl ">
          <div className=" w-[95%] mx-auto  flex items-center justify-between ">
            <p className="text-3xl  font-bold">Workouts</p>
            <div className="flex flex-col gap-6 items-center ">
              <button
                onClick={() => setAddCompanyDispatcher(true)}
                className="bg-main-color text-black text-base font-bold flex items-center justify-center px-3 rounded-2xl cursor-pointer py-2"
              >
                <IoMdAdd className=" font-bold text-xl" />
                Add New Workout
              </button>
            </div>
            {/* <Modal
              title=""
              open={addCompanyDispatcher}
              onOk={() => setAddCompanyDispatcher(false)}
              onCancel={() => setAddCompanyDispatcher(false)}
              footer={null}
            >
              <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
                <h1 className="text-2xl font-black  text-center">
                  Add New Category
                </h1>
                <Form
                  onFinish={handleFrom}
                  layout="vertical"
                  className="!text-white !w-[300px]"
                >
                  <h1>Category Name</h1>
                  <Form.Item
                    className="w-full "
                    name="name"
                    rules={[
                      {
                        required: true,
                        message: "Please input category name!",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Enter Category Name"
                      className="w-full "
                    />
                  </Form.Item>
                  <h1>Set Percentage</h1>
                  <Form.Item
                    name="percentage"
                    rules={[
                      {
                        required: true,
                        message: "Please input  percentage",
                      },
                    ]}
                  >
                    <Input placeholder="Set Percentage" className="" />
                  </Form.Item>
                  <div className="text-center w-full">
                    <button
                      onClick={() => setAddCompanyDispatcher(false)}
                      type="submit"
                      className="text-black font-medium bg-white px-4 py-2 rounded w-full cursor-pointer"
                    >
                      Add Dispatcher
                    </button>
                  </div>
                </Form>
              </div>
            </Modal> */}
          </div>{" "}
          <AddWorkOut
            addCompanyDispatcher={addCompanyDispatcher}
            setAddCompanyDispatcher={setAddCompanyDispatcher}
          />
          {/* <AllDispatchers /> */}
        </div>
      </div>
      {data ? (
        <>
          {Object.entries(data).map(([key, value]) => {
            return <Categories key={key} name={key} data={value} />;
          })}
        </>
      ) : (
        "loading..."
      )}
    </div>
  );
};

export default ServiceAndCategories;
