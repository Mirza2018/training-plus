import { Link, useNavigate } from "react-router-dom";
import { AllImages } from "../../../public/images/AllImages";
import { Button, Checkbox, Form, Input, Select, Typography } from "antd";
import { MdEmail } from "react-icons/md";
import { IoMdLock } from "react-icons/io";
const SignIn = () => {
  const navigate = useNavigate(); // useNavigate hook for navigation

  const onFinish = (values) => {
    localStorage.removeItem("home_care_user");
    const data = { ...values, role: "admin" };
    localStorage.setItem("home_care_user", JSON.stringify(data));
    navigate("/"); // Correct use of navigate function
  };
  return (
    <div className=" ">
      <div className="max-w-[600px] w-[90%] mx-auto grid grid-cols-1  items-center justify-items-center gap-10 min-h-screen py-10">
        {/* <div className="">
          <img src={AllImages.logo} alt="logo" className="min-h-60 mx-auto" />
        </div> */}
        <div className="w-full md:w-[80%] lg:w-full mx-auto">
          {/* -------- Sign In Page Header ------------ */}
          <div className="flex flex-col justify-center items-center">
            <img src={AllImages.logo} className="w-80 md:w-96" alt="" />
            <div className="text-center mt-5 mb-8">
              <h1 className="text-3xl sm:text-4xl font- mb-4"></h1>
              <Typography.Title
                level={10}
                className="font-black"
                style={{ color: "#000" }}
              >
                Sign in Your Account
              </Typography.Title>
              {/* <p className="text-lg sm:text-xl mb-2 ">
                Welcome back! Please enter your details.
              </p> */}
            </div>
          </div>
          {/* -------- Form Start ------------ */}

          <Form
            layout="vertical"
            className="bg-transparent w-full"
            onFinish={onFinish}
          >
            <Typography.Title level={4} style={{ color: "#D6B83F" }}>
              Email Address
            </Typography.Title>
            <Form.Item
              name="email"
              className=" !placeholder:text-main-color"
              rules={[
                {
                  required: true,
                  message: "Email is Required",
                },
              ]}
            >
              <Input
                prefix={<MdEmail className="text-2xl" />}
                placeholder="Enter your email"
                className="!py-3 text-xl !bg-line-color "
              />
            </Form.Item>
            <Typography.Title level={4} style={{ color: "#D6B83F" }}>
              Password
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "Password is Required",
                },
              ]}
              name="password"
              className="text-base-color"
            >
              <Input.Password
                prefix={<IoMdLock className="text-2xl" />}
                placeholder="Enter your password"
                className="!py-3 text-xl !bg-line-color placeholder:text-main-color"
              />
            </Form.Item>
       
            {/* <div className="flex justify-between items-center mt-10 ">
              <Checkbox className="!text-main-color">Remember me</Checkbox>
              <Link to="/forgot-password" className="!underline">
                Forgot Password?
              </Link>
            </div> */}

            <Form.Item>
              <Button
                type=""
                className="w-full !py-5 !border-0  !text-xl !font-bold !bg-main-color !rounded-4xl mt-8"
                htmlType="submit"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
export default SignIn;
