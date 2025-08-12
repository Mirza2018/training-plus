import React, { useState } from "react";
import SettingsChangePassword from "../../Common/settings/SettingsChangePassword";
import EditProfile from "../../Common/EditProfile";

const SettingPage = () => {
  const [profile, setProfile] = useState(true);
  return (
    <div className="bg-secondary-color text-white border border-[#E1E1E1] rounded-lg p-5">
      <div className="flex justify-start items-center  w-fit mt-[33px] mb-[21px] ms-2  ">
        <h1
          onClick={() => setProfile(true)}
          className={`text-xl cursor-pointer py-2 text-nowrap px-4 rounded-l-lg  ${
            profile
              ? "font-bold   bg-[#D6B83F]   text-black"
              : "font-normal pe-2 text-[#D6B83F]  bg-[#EFEFEF] "
          }`}
        >
          Edit Profile
        </h1>

        <h1
          onClick={() => setProfile(false)}
          className={`text-xl cursor-pointer py-2  text-nowrap px-4 rounded-e-lg ${
            profile
              ? "font-normal   ps-2 text-[#D6B83F] border-[#B5B5B5]"
              : "font-bold   bg-[#D6B83F]  text-black "
          }`}
        >
          Change password
        </h1>
      </div>

      {profile ? <EditProfile /> : <SettingsChangePassword />}
    </div>
  );
};

export default SettingPage;
