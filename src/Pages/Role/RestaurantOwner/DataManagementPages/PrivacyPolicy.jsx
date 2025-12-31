import React, { useEffect, useState } from "react";
import Editor from "../../../../Components/DataManegementPages/Editor";
import { toast } from "sonner";
import { 
  usePrivacyAddMutation,
  usePrivacyQuery,
} from "../../../../redux/api/adminApi";
import Loading from "../../../../Components/UI/Loading";

const PrivacyPolicy = () => {
  const { data, isLoading, error } = usePrivacyQuery();
  const [privacyAdd] = usePrivacyAddMutation();
  const [content, setContent] = useState("");

  // Effect to update content when data is loaded
  useEffect(() => {
    if (data?.data?.attributes?.content) {
      setContent(data?.data?.attributes?.content);
    }
  }, [data?.data?.attributes?.content]);

  const handleOnSave = async () => {
    const toastId = toast.loading("privacy policy is Adding...");
    const data = {
      type: "privacy-policy",
      content: content,
    };
    try {
      const res = await privacyAdd(data).unwrap();
      toast.success("privacy policy is added Successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error("There is some problem, please try later", {
        id: toastId,
        duration: 2000,
      });
    }
  };

  // Loading or error states
  if (isLoading) {
    return <Loading />; // You can use a spinner here
  }

  if (error) {
    return <div>Error loading privacy policy</div>;
  }

  return (
    <div>
      <div className="bg-secondary-color text-black w-full p-4 rounded-tl-xl rounded-tr-xl mt-5">
        <div className="w-[95%] mx-auto flex items-center justify-between">
          <p className="text-3xl font-semibold">Privacy Policy</p>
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

export default PrivacyPolicy;
