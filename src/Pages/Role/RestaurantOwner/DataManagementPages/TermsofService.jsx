import React, { useState } from "react";
import Editor from "../../../../Components/DataManegementPages/Editor";

const TermsofService = () => {
  const [content, setContent] = useState("");
  const handleOnSave = () => {
    console.log(content);
  };

  return (
    <div>
      <div className="bg-secondary-color text-white w-full p-4   rounded-tl-xl rounded-tr-xl mt-5">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl font-semibold">Terms Of Service</p>
        </div>
      </div>
      <Editor
        content={content}
        setContent={setContent}
        handleOnSave={handleOnSave}
      />
    </div>
  );
};

export default TermsofService;
