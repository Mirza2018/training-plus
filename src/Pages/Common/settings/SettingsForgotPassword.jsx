import { Button, Form, Input, Typography } from "antd";
import { IoChevronBackOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const SettingsForgotPassword = () => {
  const navigate = useNavigate();
  const onFinish = (values) => {
    console.log("Success:", values);
    navigate(`/admin/settings/otp-page`);
  };
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      <div className="bg-white w-full p-5 mb-10  rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center ">
          <IoChevronBackOutline
            className="text-4xl cursor-pointer  font-semibold"
            onClick={() => window.history.back()}
          />
          <p className="text-2xl  font-semibold">Forget Password</p>
        </div>
      </div>
      <div className="md:p-14 lg:p-20 flex justify-center items-center bg-white  !max-w-2xl mx-auto">
        <div className="w-full">
          <div className="mb-10">
            <p className="text-3xl lg:text-[36px]  font-medium mb-8">
              Forgot Password
            </p>
            <p className="md:text-lg lg:text-xl ">
              Enter your email address to get a verification code for resetting
              your password.
            </p>
          </div>
          <Form
            onFinish={onFinish}
            layout="vertical"
            className="bg-transparent w-full"
          >
            <Typography.Title level={4} style={{ color: "#000" }}>
              Email
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Email is Required",
                },
              ]}
              name="email"
              className="t "
            >
              <Input
                placeholder="Enter your mail"
                className="py-2 px-3 text-xl border !border-input-color"
              />
            </Form.Item>
            <Form.Item className=" text-center ">
              <Button
                className="py-6 border !max-w-2xl w-full !bg-main-color  transition delay-150 duration-100   rounded-xl !text-black font-bold cursor-pointer"
                htmlType="submit"
              >
                Send OTP
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default SettingsForgotPassword;
