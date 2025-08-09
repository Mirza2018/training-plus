import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Form, Input, Modal, Table } from "antd";
import React, { useState } from "react";
import AllDispatchers from "../../../Components/CompanyAdmin/DispatchersPage/AllDispatchers";
import { IoMdAdd } from "react-icons/io";
// import AllDispatchers from "../../../Components/SuperAdmin/DispatchersPage/AllDispatchers";
 
const DispatchersCompany = () => {
  const [addCompanyDispatcher, setAddCompanyDispatcher] = useState(false);

  const handleFrom = (value) => {
    console.log(value);
  };
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex  justify-between">
          <p className="text-3xl  font-bold">Dispatchers</p>
          <div className="flex flex-col gap-6 items-center ">
            <div>
              <Input
                placeholder="Search here..."
                prefix={
                  <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
                }
              />
            </div>

            <button
              onClick={() => setAddCompanyDispatcher(true)}
              className="bg-white text-black text-xl font-black flex items-center justify-center gap- px-3 rounded cursor-pointer py-2"
            >
               <IoMdAdd className=" font-bold text-2xl" />
              Add Dispatcher
            </button>
          </div>
          <Modal
            title=""
            open={addCompanyDispatcher}
            onOk={() => setAddCompanyDispatcher(false)}
            onCancel={() => setAddCompanyDispatcher(false)}
            footer={null}
          >
            <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
              <h1 className="text-2xl font-black  text-center">
                Add New Dispatcher
              </h1>
              <Form
                onFinish={handleFrom}
                layout="vertical"
                className="!text-white !w-[300px]"
              >
                <h1>Dispatcher Name</h1>
                <Form.Item
                  className="w-full "
                  name="name"
                  rules={[
                    {
                      required: true,
                      message: "Please input dispatcher name!",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter Dispatcher Name"
                    className="w-full "
                  />
                </Form.Item>
                <h1>Dispatcher Email</h1>
                <Form.Item
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: "Please input dispatcher email!",
                    },
                  ]}
                >
                  <Input placeholder="Enter email" className="" />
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
          </Modal>
        </div>
        <AllDispatchers />
      </div>
    </div>
  );
};

export default DispatchersCompany;
