import { Button, Form, Input, Typography } from "antd";

import { useNavigate } from "react-router-dom";
import { AllIcons, AuthImages } from "../../../public/images/AllImages";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { clearAuth } from "../../redux/slices/authSlice";
import { useResetPasswordMutation } from "../../redux/api/authApi";

const UpdatePassword = () => {
  const [resetPassword] = useResetPasswordMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    console.log("Success:", values);
    const data = {
      password: values.password,
    };
    const toastId = toast.loading("Password is updateing...");

    try {
      const res = await resetPassword(data).unwrap();

      console.log(res);

      toast.success("Password update successfully", {
        id: toastId,
        duration: 2000,
      });
      dispatch(clearAuth());

      navigate("/signin");
    } catch (error) {
      console.error("Login Error:", error); // Log the error for debugging

      toast.error("There is an problem update password, Please try latter", {
        id: toastId,
        duration: 2000,
      });
    }
  };

  return (
    <div className="bg-primary-color text-black">
      <div className="container w-[90%] mx-auto flex flex-col lg:flex-row justify-center gap-20 items-center min-h-screen  py-20 ">
        {/* <div className="">
        <img
          src={AuthImages.updatePass}
          alt="logo"
          className="h-[520px] w-[520px]"
        />
      </div>
      <div className="h-[80vh] w-[2px] bg-[#19363D] hidden lg:block"></div> */}
        <div className="w-full md:w-[70%] lg:w-[40%] bg-secondary-color px-5 py-2 rounded-2xl">
          {/* -------- update Password Page Header ------------ */}
          <div className="mb-8  flex justify-center flex-col items-center">
            <img
              src={AuthImages.forgot}
              alt="forgot_Password_Img"
              sizes="100vw"
              className=""
            />
            <h1 className="text-[30px]  font-bold mb-4">Set new password</h1>
            <p className=" text-base max-w-xs text-center">
              Your new password must be different to previously used passwords.
            </p>
          </div>
          {/* -------- Form Start ------------ */}
          <Form
            layout="vertical"
            className="bg-transparent w-full"
            onFinish={onFinish}
          >
            <Typography.Title level={4} style={{ color: "#000000" }}>
              Password
            </Typography.Title>
            <Form.Item
              rules={[
                {
                  required: true,
                  message: "New Password is Required",
                },
              ]}
              name="password"
              className="text-base-color"
            >
              <Input.Password
                placeholder="Enter new password"
                className="py-2 px-3 text-xl  border "
              />
            </Form.Item>
            <Typography.Title level={4} style={{ color: "#000000" }}>
              Confirm Password
            </Typography.Title>
            <Form.Item
              name="confirmPassword"
              rules={[
                {
                  required: true,
                  message: "Please confirm your new password!",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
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
              className="text-base-color"
            >
              <Input.Password
                placeholder="Enter your password"
                className="py-2 px-3 text-xl bg-site-color border "
              />
            </Form.Item>

            <Form.Item>
              <Button
                className="w-full !py-5 !font-semibold  text-xl rounded-2xl mt-8 !bg-warning-color"
                htmlType="submit"
              >
                Reset password
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
export default UpdatePassword;
