import TermsContent from "./TermsContent";
import Loading from "../../../../Components/UI/Loading";
import { usePrivacyQuery } from "../../../../redux/api/adminApi";

const WebPrivacyPolicy = () => {
  const { data, isLoading, error } = usePrivacyQuery();

  if (isLoading) {
    return (
      <div className="container mx-auto p-6 flex flex-col justify-center items-center gap-10 ">
        <h1 className="text-3xl font-bold text-gray-800">Privacy Policy</h1>
        <div className="text-red-500 h-screen">
          <Loading />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6 flex flex-col justify-center items-center gap-10 ">
        <h1 className="text-3xl font-bold text-gray-800 ">Privacy Policy</h1>
        <div className="text-red-500 h-screen">
          <Loading />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Privacy Policy</h1>
      </div>

      <TermsContent htmlContent={data?.data?.attributes?.content} />
    </div>
  );
};

export default WebPrivacyPolicy;
