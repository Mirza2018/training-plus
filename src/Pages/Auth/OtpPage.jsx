import { Button, Form } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import OTPInput from "react-otp-input";
import { AllIcons, AuthImages } from "../../../public/images/AllImages";
import { useDispatch, useSelector } from "react-redux";
import {
  clearAuth,
  clearForgotPasswordToken,
  clearResendSignUpToken,
  setForgotPasswordToken,
  setResetPasswordToken,
} from "../../redux/slices/authSlice";
import { toast } from "sonner";
import {
  useForgetOtpVerifyMutation,
  useResendOTPMutation,
} from "../../redux/api/authApi";
import { jwtDecode } from "jwt-decode";

const OtpPage = () => {
  const [varifyOtp] = useForgetOtpVerifyMutation();
  const [resendOtp] = useResendOTPMutation();
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const resendToken = useSelector((state) => state.auth.resendSignUpToken);

  const handleResendOtp = async () => {
    const toastId = toast.loading("Resending the OTP...");
    const decodeToken = jwtDecode(resendToken);

    const data = {
      otp: otp,
      purpose: "resend-otp",
    };
    try {
      const res = await varifyOtp(data).unwrap();

      console.log(res);
      toast.success(res.message, {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      console.error("RedendOTP Error:", error); // Log the error for debugging

      toast.error(
        "An error occurred while resending the OTP. Please try again later.",
        {
          id: toastId,
          duration: 2000,
        }
      );
    }
  };

  const handleOTPSubmit = async () => {
    // dispatch(clearResendSignUpToken());

    const toastId = toast.loading("OTP submiting...");
    console.log("OTP:", otp);
    const data = {
      otp: otp,
      purpose: "forget-password",
      // email: decodeToken.email,
    };

    try {
      const res = await varifyOtp(data).unwrap();
      console.log(res);

      toast.success("Otp varify successfully", {
        id: toastId,
        duration: 2000,
      });
      dispatch(clearAuth());
      dispatch(setResetPasswordToken(res?.data?.forgetPasswordToken));

      navigate("/update-password");
    } catch (error) {
      console.error("Login Error:", error);

      toast.error(
        "An error occurred during Varify Opt. Please try again later.",
        {
          id: toastId,
          duration: 2000,
        }
      );
    }
  };

  return (
    <div className="text-black bg-primary-color">
      <div className="max-w-[1350px] w-[90%] mx-auto flex flex-col lg:flex-row justify-center gap-10 items-center min-h-screen bg-site-color py-10">
        <div className="w-full md:w-[80%] lg:w-[50%] ">
          <div className="bg-secondary-color py-5 rounded-2xl">
            <div className="mb-8 flex flex-col justify-center items-center">
              <img
                src={AuthImages.email}
                alt="forgot_Password_Img"
                sizes="100vw"
                className=""
              />
              <h1 className="text-[30px] font-bold mb-4">Check your email</h1>
              <p className="mb-2 max-w-xs px-10 text-center">
                We sent a verification code to your contact email
              </p>
            </div>

            <Form layout="vertical" className=" w-full">
              <Form.Item className="">
                <div className="flex justify-center items-center">
                  <OTPInput
                    inputStyle="!w-[55px] h-[45px] !sm:w-[76px] sm:h-[64px] text-[20px] sm:text-[30px] t border 
                       rounded-lg mr-[10px] sm:mr-[20px] bg-white border border-black ring-2 ring-white"
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    renderInput={(props) => <input {...props} required />}
                  />
                </div>
              </Form.Item>
              {/* <div
                onClick={handleResendOtp}
                className="flex justify-center gap-2 py-1 text-black"
              >
                <p>Didn`t receive the email?</p>
                <p
                  onClick={handleResendOtp}
                  className=" !underline font-semibold cursor-pointer"
                >
                  Click to resend
                </p>
              </div> */}

              <Form.Item className="text-center">
                <Button
                  type="primary"
                  className="!px-32 !py-5 !bg-warning-color !text-black text-xl !font-semibold rounded-2xl mt-8 "
                  onClick={handleOTPSubmit}
                >
                  Verify OTP
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OtpPage;
