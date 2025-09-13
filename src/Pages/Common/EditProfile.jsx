/* eslint-disable no-unused-vars */
import {
  Button,
  ConfigProvider,
  Form,
  Input,
  Skeleton,
  Typography,
  Upload,
} from "antd";
import profileImage from "/images/profileImage.png";
import { useEffect, useMemo, useState } from "react";
import { EditOutlined } from "@ant-design/icons";
import { MdOutlineEdit } from "react-icons/md";
import { IoCameraOutline, IoChevronBackOutline } from "react-icons/io5";
import {
  useUpdateUserMutation,
  useUserProfileQuery,
} from "../../redux/api/adminApi";
import { getImage } from "../../redux/lib/getImage";
import { toast } from "sonner";

const EditProfile = () => {
  const { data, isLoading } = useUserProfileQuery();
  const [profileUpdate] = useUpdateUserMutation();
  const [form] = Form.useForm();

  console.log(data?.data?.attributes);

  const initialValues = useMemo(() => {
    const user = data?.data?.attributes;
    return {
      fullName: user?.fullName || "",
      email: user?.email,
      phoneNumber: user?.phoneNumber || "",
      image: getImage(user?.image),
    };
  }, [data]);
  useEffect(() => {
    if (data?.data?.attributes) {
      form.setFieldsValue(initialValues);
    }
  }, [initialValues, data, form]);

  // const profileData = {
  //   fullname: user?.fullname,
  //   email: user?.email,
  //   address: "Vancouver, BC VG1Z4, Canada",
  //   contactNumber: "+99-01846875456",
  // };

  const [imageUrl, setImageUrl] = useState(initialValues.imageUrl);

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

  useEffect(() => {
    setImageUrl(initialValues.image);
  }, [initialValues.image]);

  const onFinish = async (values) => {
    const toastId = toast.loading("Profile  is updateing ...");

    const data = { fullName: values.fullName, phoneNumber: values.phoneNumber };

    // console.log(data);
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));

    if (values?.image?.fileList?.[0].originFileObj) {
      const profileImage = values.image?.fileList[0]?.originFileObj;

      console.log(profileImage);
      formData.append("profileImage", profileImage);
    }

    try {
      const res = await profileUpdate(formData).unwrap();

      console.log("API Response:", res);
      toast.success("Profile sucessfully update.", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      console.log(error);

      toast.error("There is an problem please try latter", {
        id: toastId,
        duration: 2000,
      });
    }
  };

  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl  "
      // style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      <Form
        form={form}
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
              {data?.data?.attributes?.image ? (
                <img
                  className="h-40 w-40 relative rounded-full border border-secondary-color object-contain "
                  src={imageUrl}
                  alt=""
                />
              ) : (
                <Skeleton.Image className="h-40 w-40 relative rounded-full border border-secondary-color object-contain " />
              )}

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
            <Typography.Title level={5} className=" ">
              Full Name<span className=" ">*</span>
            </Typography.Title>
            <Form.Item name="fullName" className="">
              <Input
                required
                suffix={<MdOutlineEdit />}
                placeholder="Enter your Name"
              />
            </Form.Item>

            <Typography.Title level={5} className=" ">
              {" "}
              Phone
            </Typography.Title>
            <Form.Item name="phoneNumber" className="text-white">
              <Input
                required
                suffix={<MdOutlineEdit />}
                placeholder="Enter your Contact number"
              />
            </Form.Item>

            <Typography.Title level={5} className=" ">
              Email<span className="">*</span>
            </Typography.Title>
            <Form.Item name="email" className="text-white ">
              <Input
                disabled
                // suffix={<MdOutlineEdit />}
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
            className="border border-[#EF4A00] text-[#EF4A00] hover:border-[#bc4812] transition delay-150 duration-100 py-3 px-8 rounded-xl font-bold cursor-pointer"
          >
            Cancel
          </button>
          <button
            htmlType="submit"
            className="bg-main-color  transition delay-150 duration-100 py-3 px-8 rounded-xl text-black font-bold cursor-pointer"
          >
            Edit
          </button>
        </div>
      </Form>
    </div>
  );
};
export default EditProfile;
