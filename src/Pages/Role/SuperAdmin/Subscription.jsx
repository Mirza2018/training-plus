import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Checkbox, Form, Input, Modal, Radio } from "antd";
import React, { useState } from "react";
import SingleSubscription from "../../../Components/SuperAdmin/SubscriptionPage/SingleSubscription";
import { IoMdAdd } from "react-icons/io";

const Subscription = () => {
  const [form] = Form.useForm();
  const [addSubscription, setAddSubscription] = useState(false);
  const [facilities, setFacilities] = useState([""]); // Array to store facility inputs

  const addFacilityInput = () => {
    setFacilities([...facilities, ""]);
  };

  const handleFacilityChange = (index, value) => {
    const newFacilities = [...facilities];
    newFacilities[index] = value;
    setFacilities(newFacilities);
  };
  const handleFrom = (value) => {
    console.log("subscription:", { ...value, facilities });
    form.resetFields();
    setFacilities([""]);
  };
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl  font-bold">Subscription</p>
          <div className="flex flex-col gap-6 items-center ">
            <button
              onClick={() => setAddSubscription(true)}
              className="bg-white text-black text-xl font-black flex items-center justify-center gap- px-3 rounded cursor-pointer py-2"
            >
               <IoMdAdd className=" font-bold text-2xl" />
              Add Subscription
            </button>
          </div>
          <Modal
            title=""
            open={addSubscription}
            onOk={() => setAddSubscription(false)}
            onCancel={() => setAddSubscription(false)}
            footer={null}
          >
            <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
              <h1 className="text-2xl font-black  text-center">
                Add New Subscription
              </h1>
              <Form
                form={form}
                onFinish={handleFrom}
                layout="vertical"
                className="!text-white !w-[300px]"
              >
                <h1>Plan Name</h1>
                <Form.Item
                  className="w-full "
                  name="name"
                  rules={[
                    {
                      required: true,
                      message: "Please input Plan Name!",
                    },
                  ]}
                >
                  <Input placeholder="Enter Plan Name" className="w-full " />
                </Form.Item>
                <h1>Plan Price</h1>
                <Form.Item
                  name="percentage"
                  rules={[
                    {
                      required: true,
                      message: "Please input plan price!",
                    },
                  ]}
                >
                  <Input placeholder="Enter Plan Price" className="" />
                </Form.Item>
                <h1 className="mb-2 ">Features</h1>
                {facilities.map((facility, index) => (
                  <>
                    <p className="text-sm">Features {index + 1}</p>
                    <Form.Item
                      key={index}
                      name={`features-${index + 1}`}
                      rules={[
                        { required: true, message: "Please enter a facility" },
                      ]}
                    >
                      <Input
                        placeholder="Enter Plan Features"
                        value={facility}
                        onChange={(e) =>
                          handleFacilityChange(index, e.target.value)
                        }
                      />
                    </Form.Item>
                  </>
                ))}
                <h1>Timeline</h1>
                <Form.Item
                  layout="horizontal"
                  name="timeline"
                  className="!text-white"
                >
                  <Radio.Group className="!flex flex-col gap-2">
                    <Radio value="7" className="!text-white">
                      7 Days
                    </Radio>
                    <Radio value="15" className="!text-white">
                      15 Days
                    </Radio>
                    <Radio value="30" className="!text-white">
                      1 Month
                    </Radio>
                  </Radio.Group>
                </Form.Item>

                <Button
                  type="dashed"
                  onClick={addFacilityInput}
                  icon={<PlusOutlined />}
                  className="w-full mb-4"
                >
                  Add another Features
                </Button>

                <div className="text-center w-full">
                  <button
                    onClick={() => setAddSubscription(false)}
                    type="submit"
                    className="text-black font-medium bg-white px-4 py-2 rounded w-full cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </Form>
            </div>
          </Modal>
        </div>
        {/* <AllPendingPayouts /> */}
        <div className="flex justify-around items-center flex-wrap h-full my-20 gap-5 ">
          <SingleSubscription />
          <SingleSubscription />
          <SingleSubscription />
        </div>
      </div>
    </div>
  );
};

export default Subscription;
