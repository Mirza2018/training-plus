import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Input, message, Modal, App } from "antd";
import React, { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { FiCopy } from "react-icons/fi";
import AllLists from "../../../Components/CompanyAdmin/ListPage/AllLists";

const ListCompany = () => {
  const [addDriver, setAddDriver] = useState(false);

  const handleCopy = () => {
    message.success("Invite code copied!");
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex justify-between">
          <p className="text-3xl  font-bold">Drivers</p>
          <div className="flex flex-col gap-4 items-center">
            <Input
              placeholder="Search here..."
              prefix={
                <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
              }
            />

            <button
              onClick={() => setAddDriver(true)}
              className="bg-white text-black text-xl font-black flex items-center justify-center gap- px-3 rounded cursor-pointer py-2"
            >
              <IoMdAdd className=" font-bold text-2xl" />
              Add New Driver
            </button>
          </div>
        </div>
        <div className="flex justify-end mt-5 w-[98%]"></div>
        <Modal
          title=""
          open={addDriver}
          onOk={() => setAddDriver(false)}
          onCancel={() => setAddDriver(false)}
          footer={null}
        >
          <div className="text-white">
            <h1 className="text-2xl font-black  text-start">Add New Drivers</h1>
            <div className="bg-[#434E58] my-4 w-full h-[1px]"></div>
            <h1 className="text-xl font-black  text-start">
              Share this code with new drivers
            </h1>
            <p className="font-medium">
              Drivers can enter this code during signup to join your team
            </p>
            <div className="bg-white rounded-2xl w-[350px] mx-auto py-4 mt-4">
              <h1 className="text-[#7D7F88] text-center text-lg font-bold">
                Invite Code
              </h1>
              <h1 className="text-3xl font-black text-center py-3 text-black">
                KACCHIPOSENJIT
              </h1>
            </div>
            <h1 className="text-xl font-black  text-start my-6">
              How it Works:
            </h1>
            <ul className="list-disc text-sm font-bold px-10 flex flex-col gap-4">
              <li>
                Share this invite code with drivers who you want to join your
                company.
              </li>
              <li>Drivers download the Hopper Roadside Driver app.</li>
              <li>
                During registration, they enter this code to join your Company
              </li>
              <li>Once registered, you'll see them in your driver list.</li>
            </ul>

            <App>
              <div className="flex items-center justify-center">
                <button
                  onClick={() => {
                    navigator.clipboard
                      .writeText("KACCHIPOSENJIT")
                      .then(handleCopy);
                  }}
                  className="bg-white text-black font-black text-lg text-center py-3 px-4 rounded-2xl mt-5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FiCopy />
                  Copy Invite Code
                </button>
              </div>
            </App>
          </div>
        </Modal>
        <AllLists />
      </div>
    </div>
  );
};

export default ListCompany;
