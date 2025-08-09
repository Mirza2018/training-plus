/* eslint-disable no-unused-vars */
import { Button, ConfigProvider, Form, Input, Typography, Upload } from "antd";
import profileImage from "/images/profileImage.png";
import { useState } from "react";
import { EditOutlined } from "@ant-design/icons";
import { MdOutlineEdit } from "react-icons/md";
import { IoCameraOutline, IoChevronBackOutline } from "react-icons/io5";

const EditProfile = () => {
  const profileData = {
    fullname: "James Mitchell",
    email: "emily@gmail.com",
    address: "Vancouver, BC VG1Z4, Canada",
    contactNumber: "+99-01846875456",
  };

  const [imageUrl, setImageUrl] = useState(profileImage);

  const handleImageUpload = (info) => {
    if (info.file.status === "removed") {
      setImageUrl(profileImage); // Reset to null or fallback image
    } else {
      const file = info.file.originFileObj || info.file; // Handle the file object safely
      if (file) {
        setImageUrl(URL.createObjectURL(file)); // Set the preview URL of the selected image
      } else {
        console.error("No file selected or file object missing");
      }
    }
  };

  const onFinish = (values) => {
    console.log("Success:", values);
    console.log(imageUrl);
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl !text-white"
      // style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <Form
        onFinish={onFinish}
        layout="vertical"
        className="bg-transparent py-10  grid lg:grid-cols-5 mx-10 "
      >
        <div className="col-span-3">
          <div className="mt-5 flex flex-col justify-start items-start gap-x-4">
            <div className=" relative">
              <p className="text-base font-bold mb-4 text-white">
                Profile Image
              </p>
              <img
                className="h-40 w-40 relative rounded-full border border-secondary-color object-contain "
                src={imageUrl}
                alt=""
              />

              <Form.Item name="image">
                <Upload
                  beforeUpload={() => false} // Prevent automatic upload to server
                  onChange={handleImageUpload}
                  maxCount={1}
                  accept="image/*"
                  className="  text-end"
                  style={{
                    width: "100%",
                    height: "100%",
                    opacity: 0,
                    cursor: "pointer",
                  }}
                >
                  <Button
                    style={{
                      zIndex: 1,
                    }}
                    className="bg-white p-2 w-fit h-fit  shadow !border-none  absolute -top-12 left-32   rounded-full"
                  >
                    <IoCameraOutline className="w-6 h-6 " />
                  </Button>
                </Upload>
              </Form.Item>
            </div>
            {/* <p className="text-5xl font-semibold -mt-5">James Mitchell</p> */}
          </div>

          <div className="  mt-5">
            <Typography.Title level={5} className="!text-white">
              Full Name<span className="!text-white">*</span>
            </Typography.Title>
            <Form.Item
              initialValue={profileData.fullname}
              name="userName"
              className=""
            >
              <Input
                required
                suffix={<MdOutlineEdit />}
                placeholder="Enter your Name"
              />
            </Form.Item>

            <Typography.Title level={5} className="!text-white">
              {" "}
              Phone
            </Typography.Title>
            <Form.Item
              initialValue={profileData.contactNumber}
              name="contactNumber"
              className="text-white"
            >
              <Input
                required
                suffix={<MdOutlineEdit />}
                placeholder="Enter your Contact number"
              />
            </Form.Item>

            <Typography.Title level={5} className="!text-white">
              Email<span className="">*</span>
            </Typography.Title>
            <Form.Item
              initialValue={profileData.email}
              name="email"
              className="text-white "
            >
              <Input
                required
                suffix={<MdOutlineEdit />}
                type="email"
                placeholder="Enter your email"
              />
            </Form.Item>
          </div>
        </div>
        {/* <div className="col-span-2 flex justify-end items-end">
          <Form.Item>
            <Button
              className="w-full py-6 border !border-secondary-color hover:border-secondary-color text-xl !text-primary-color bg-secondary-color hover:!bg-secondary-color font-semibold rounded-2xl mt-8"
              htmlType="submit"
            >
              Save & Change
            </Button>
          </Form.Item>
        </div> */}

        <div className="col-span-2 flex justify-end items-end gap-3">
          <button
            onClick={() => setContent("")} // Clears the editor content
            className="border border-white text-white hover:border-white transition delay-150 duration-100 py-3 px-8 rounded-xl cursor-pointer"
          >
            Cancel
          </button>
          <button
            htmlType="submit"
            className="bg-white transition delay-150 duration-100 py-3 px-9 rounded-xl text-black cursor-pointer"
          >
            Save
          </button>
        </div>
      </Form>
    </div>
  );
};
export default EditProfile;
