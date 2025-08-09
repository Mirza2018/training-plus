import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Form, Input, Modal } from "antd";
import React, { useState } from "react";
import AllAddAdmin from "../../../Components/SuperAdmin/AddAdminPage/AllAddAdmin";
import { IoMdAdd } from "react-icons/io";

const AddAdmin = () => {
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
        <div className=" w-[95%] mx-auto  flex justify-between">
          <p className="text-3xl  font-bold">Add Admin</p>
          <div className="flex flex-col gap-6  ">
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
              Add Admin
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
               
                Add Admin</h1>
              <Form
                onFinish={handleFrom}
                layout="vertical"
                className="!text-white !w-[300px]"
              >
                <h1>Admin Name</h1>
                <Form.Item
                  className="w-full "
                  name="name"
                  rules={[
                    {
                      required: true,
                      message: "Please input admin name!",
                    },
                  ]}
                >
                  <Input placeholder="Enter  Name" className="w-full " />
                </Form.Item>
                <h1>Admin Email</h1>
                <Form.Item
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: "Please input admin email!",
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
                    Add admin
                  </button>
                </div>
              </Form>
            </div>
          </Modal>
        </div>
        <AllAddAdmin />
      </div>
    </div>
  );
};

export default AddAdmin;
