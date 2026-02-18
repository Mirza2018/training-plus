import React, { useState } from "react";
import { CategoryLogos } from "../../../../public/images/AllImages";
import { MdArrowForwardIos } from "react-icons/md";
import ServiceTable from "./ServiceTable";
import { IoMdAdd } from "react-icons/io";
import { Button, Form, Input, Modal, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import Loading from "../../UI/Loading";
import { toast } from "sonner";
import { useWorkoutAllDeleteMutation } from "../../../redux/api/adminApi";
const Categories = ({ data }) => {
  const [deleteWorkout]=useWorkoutAllDeleteMutation()
  const [isOpen, setIsOpen] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [addCategory, setIsCategory] = useState(false);

  if (!data) {
    return <Loading />;
  }
  const handleFrom = (value) => {
    console.log(value);
  };
  const handleDelete = async () => { 
    const toastId = toast.loading("Sport is Deleteing");
    try {
      const res = await deleteWorkout(data?._id);
      toast.success("Sport Deleted successfully", {
        id: toastId,
        duration: 2000,
      });
      console.log(res);
      setIsDelete(false);
    } catch (error) {
      toast.error("There is some Problem please try latter", {
        id: toastId,
        duration: 2000,
      });
      console.log(error);
      setIsDelete(false);
    }
  };

  return (
    <div className="w-[97%] mx-auto">
      <div
        className=" rounded-xl text-primary-text-color mt-5 bg-secondary-color p-3 flex justify-between items-center"
        style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
      >
        <h1 className="text-2xl  font-bold capitalize ">{data?.sportName}</h1>
        {console.log(data)}

        <div className="flex justify-center items-center gap-2 ">
          {/* <button>
            <img src={CategoryLogos.editIcon} alt="" />
            wwwww
          </button> */}
          <button onClick={() => setIsDelete(true)} className="cursor-pointer">
            <img src={CategoryLogos.deleteIcon} alt="" />
          </button>
          <button className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            <MdArrowForwardIos
              className={`text-xl transition-all duration-300   ${
                isOpen ? "rotate-270 " : "rotate-90 "
              } `}
            />
          </button>
        </div>
      </div>
      {/* {console.log(data)} */}
      <div className="mt-5">
        {isOpen && (
          <>
            {" "}
            <ServiceTable id={data?._id} data={data} pageSize={12} />
            {/* <button
              onClick={() => setIsCategory(true)}
              className="bg-white text-black text-xl font-black flex items-center justify-center gap-1 px-3 rounded cursor-pointer py-2 mb-10"
            >
              <IoMdAdd className=" font-bold text-2xl" />
              Add Service
            </button> */}
          </>
        )}
        <Modal
          title=""
          open={addCategory}
          onOk={() => setIsCategory(false)}
          onCancel={() => setIsCategory(false)}
          footer={null}
        >
          <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
            <h1 className="text-2xl font-black  text-center">
              Add New Service
            </h1>
            <Form
              onFinish={handleFrom}
              layout="vertical"
              className="!text-white !w-[300px]"
            >
              <h1>Service Name</h1>
              <Form.Item
                className="w-full "
                name="name"
                rules={[
                  {
                    required: true,
                    message: "Please input Service name!",
                  },
                ]}
              >
                <Input placeholder="Enter Service Name" className="w-full " />
              </Form.Item>
              <h1>Short Description</h1>
              <Form.Item
                name="des"
                rules={[
                  {
                    required: true,
                    message: "Please input description",
                  },
                ]}
              >
                <Input placeholder="Enter Description" className="" />
              </Form.Item>
              <h1>Base Price ($)</h1>
              <Form.Item
                name="basePrice"
                rules={[
                  {
                    required: true,
                    message: "Please input base price",
                  },
                ]}
              >
                <Input placeholder="Enter Price" className="" />
              </Form.Item>
              <h1>Mileage Fee ($)</h1>
              <Form.Item
                name="mileageFee"
                rules={[
                  {
                    required: true,
                    message: "Please input mileage fee ",
                  },
                ]}
              >
                <Input placeholder="Enter Price" className="" />
              </Form.Item>
              <h1>Toll Fee</h1>
              <Form.Item
                name="tollFee"
                rules={[
                  {
                    required: true,
                    message: "Please input toll fee ",
                  },
                ]}
              >
                <Input placeholder="Enter Price" className="" />
              </Form.Item>
              <h1>Icon</h1>
              <Form.Item
                name="icon"
                rules={[
                  {
                    required: true,
                    message: "Please input toll fee ",
                  },
                ]}
              >
                <Upload beforeUpload={() => false} listType="picture">
                  <Button icon={<UploadOutlined />}>Upload Service Icon</Button>
                </Upload>
              </Form.Item>

              <div className="text-center w-full">
                <button
                  onClick={() => setIsCategory(false)}
                  type="submit"
                  className="text-black font-semibold bg-white px-4 py-2 rounded w-full cursor-pointer "
                >
                  Add Service
                </button>
              </div>
            </Form>
          </div>
        </Modal>
        <Modal
          title=""
          open={isDelete}
          onOk={() => setIsDelete(false)}
          onCancel={() => setIsDelete(false)}
          footer={null}
        >
          <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
            <h1 className="text-3xl font-black  text-center">
              Do you want to Delete {data?.sportName} Sport?
              {/* {console.log(costomerData)} */}
            </h1>
            <div className="flex gap-5 items-center justify-center">
              <button
                onClick={handleDelete}
                className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
              >
                Yes
              </button>
              <button
                onClick={() => setIsDelete(false)}
                className="px-10 py-5 rounded-2xl bg-success-color font-bold cursor-pointer"
              >
                No
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default Categories;
