import { Button, Form, Input, Typography } from "antd";

import { useNavigate } from "react-router-dom";
import { AllIcons, AuthImages } from "../../../public/images/AllImages";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import {
  setForgotPasswordToken,
  setResendSignUpToken,
} from "../../redux/slices/authSlice";
import { useForgetPasswordMutation } from "../../redux/api/authApi";

const ForgotPassword = () => {
  const [forgotPassEmail] = useForgetPasswordMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    const toastId = toast.loading("Password is reseting...");
    console.log("Success:", values);

    try {
      const res = await forgotPassEmail(values).unwrap();

      console.log("res: ", res?.data?.attributes);
      dispatch(setForgotPasswordToken(res?.data?.attributes));
      dispatch(setResendSignUpToken(res?.data?.attributes));

      toast.success(res.message, {
        id: toastId,
        duration: 2000,
      });
      navigate("/verify-otp");
    } catch (error) {
      console.error("Login Error:", error);

      toast.error("There is an problem , please try latter", {
        id: toastId,
        duration: 2000,
      });
    }
  };

  return (
    <div className="text-black bg-primary-color">
      <div className="max-w-[600px] w-[90%] mx-auto grid grid-cols-1  items-center justify-items-center gap-10 min-h-screen py-10">
        <div className="w-full md:w-[80%] lg:w-full mx-auto">
          <div className=" bg-secondary-color p-5 rounded-2xl">
            <div className="mb-8 flex-col flex justify-center items-center">
              <img
                src={AuthImages.forgot}
                alt="forgot_Password_Img"
                sizes="100vw"
                className=""
              />
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium mb-4">
                Forgot password?
              </h1>
              <p className="md:text-lg lg:text-xl mb-2 ">
                No worries, we’ll send you reset instructions.
              </p>
            </div>

            <Form
              layout="vertical"
              className="bg-transparent w-full"
              onFinish={onFinish}
            >
              <Typography.Title level={4} style={{ color: "#000" }}>
                Email
              </Typography.Title>
              <Form.Item
                // label="Email"
                rules={[
                  {
                    required: true,
                    message: "Email is Required",
                  },
                ]}
                name="email"
                className="!text-white"
              >
                <Input
                  placeholder="Enter your email"
                  type="email"
                  className="py-2 px-3 text-xl "
                />
              </Form.Item>

              <Form.Item>
                <Button
                  type=""
                  className="w-full py-6 text-xl border font-semibold rounded-2xl mt-8 !bg-warning-color"
                  htmlType="submit"
                >
                  Get OTP
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ForgotPassword;
