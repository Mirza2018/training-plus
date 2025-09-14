import { Button, Form, Input, Typography } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useChangePasswordMutation } from "../../../redux/api/authApi";
import { toast } from "sonner";
import { clearAuth } from "../../../redux/slices/authSlice";
import { useDispatch } from "react-redux";

const SettingsChangePassword = () => {
  const [changePass] = useChangePasswordMutation();
  const [form] = Form.useForm();
  const navigate = useNavigate();
    const dispatch = useDispatch();
  const onFinish = async (values) => {
    console.log("Success:", values);
    const data = {
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
    };

    const toastId = toast.loading("Password is Changing...");

    try {
      const res = await changePass(data).unwrap();
      console.log(res);
      toast.success("Password Change Successfully.", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error?.data?.message|| "There is an problrm , please try letter.", {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl"
      // style={{ boxShadow: "0px 0px 5px  rgba(0, 0, 0, 0.25)" }}
    >
      {/* <div className="bg-secondary-color w-full p-5 mb-10  rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center ">
          <p className="text-2xl text-primary-color font-semibold">
            Change Password
          </p>
        </div>
      </div> */}
      <div className="md:p-14 lg:p-20 flex justify-center items-center">
        <div className="w-full">
          <Form
            onFinish={onFinish}
            layout="vertical"
            className="bg-transparent py-10 text-base-color  grid lg:grid-cols-5 mx-10 "
          >
            <div className="col-span-3">
              <Typography.Title level={4} className="">
                Current password
              </Typography.Title>
              <Form.Item
                rules={[
                  {
                    required: true,
                    message: "Please enter your current password!",
                  },
                ]}
                name="oldPassword"
                className="text-white "
              >
                <Input.Password placeholder="Enter your password" />
              </Form.Item>
              <Typography.Title level={4} className="">
                New password
              </Typography.Title>
              <Form.Item
                rules={[
                  {
                    required: true,
                    message: "Please enter your new password!",
                  },
                ]}
                name="newPassword"
                className="text-white"
              >
                <Input.Password placeholder="Enter your password" />
              </Form.Item>
              <Typography.Title level={4} className="">
                Re-enter new Password
              </Typography.Title>
              <Form.Item
                name="reEnterPassword"
                className="text-white"
                rules={[
                  { required: true, message: "Please confirm your password!" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error(
                          "The two passwords that you entered do not match!"
                        )
                      );
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="Enter your password" />
              </Form.Item>
              <div className="mt-10">
                <p to={`/forgot-password`}  onClick={() => {
                            dispatch(clearAuth());
                            navigate("/forgot-password");
                          }}  className=" text-lg !underline cursor-pointer">
                  Forgot Password?
                </p>
              </div>
            </div>

            <div className="col-span-2 flex justify-end items-end gap-3 mt-10 mg:mt-0 ">
              <p
                onClick={() => window.location.reload()}
                className="border border-[#EF4A00] text-[#EF4A00] hover:border-[#bc4812] transition delay-150 duration-100 py-3 px-8 rounded-xl font-bold cursor-pointer"
              >
                Cancel
              </p>
              <button
                htmlType="submit"
                className="bg-main-color  transition delay-150 duration-100 py-3 px-8 rounded-xl text-black font-bold cursor-pointer"
              >
                Save
              </button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SettingsChangePassword;
