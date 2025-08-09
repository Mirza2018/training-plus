import { Button, Form } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import OTPInput from "react-otp-input";
import { AllIcons, AuthImages } from "../../../public/images/AllImages";

const OtpPage = () => {
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  const handleOTPSubmit = () => {
    console.log("OTP:", otp);
    navigate("/update-password");
  };

  return (
    <div className="text-white bg-primary-color">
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
                We sent a verification link to your contact email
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
                    numInputs={4}
                    renderInput={(props) => <input {...props} required />}
                  />
                </div>
              </Form.Item>
              <div className="flex justify-center gap-2 py-1 text-white">
                <p>Didn’t receive the email?</p>
                <Link
                  href="/otp-verification"
                  className=" !underline font-semibold"
                >
                  Click to resend
                </Link>
              </div>

              <Form.Item className="text-center">
                <Button
                  type="primary"
                  className="!px-32 !py-5 !bg-white !text-black text-xl !font-semibold rounded-2xl mt-8 "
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
