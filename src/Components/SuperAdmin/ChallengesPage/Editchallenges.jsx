import { UpCircleOutlined } from "@ant-design/icons";
import { Button, Form, Input, InputNumber, Modal, Select, Upload } from "antd";
import { useEffect, useMemo } from "react";
import { toast } from "sonner";
import {
  useCategoryListQuery,
  useChallengeEditMutation
} from "../../../redux/api/adminApi";
import { getImage } from "../../../redux/lib/getImage";

const Editchallenges = ({
  isCustomerModalOpen,
  setIsCustomerModalOpen,
  costomerData,
}) => {
  const [challengeEdit] = useChallengeEditMutation();
  const { data } = useCategoryListQuery();

  const initialValues = useMemo(() => {
    return {
      challengeName: costomerData?.challengeName,
      description: costomerData?.description,
      // image: costomerData?.description,
      condition: costomerData?.condition,
      sports: costomerData?.sports?._id,
      count: costomerData?.count,
      days: costomerData?.days,
      point: costomerData?.point,
      image: costomerData?.image
        ? [
            {
              uid: "-badge",
              name: "badge.png",
              status: "done",
              url: getImage(costomerData?.image),
            },
          ]
        : [],
    };
  }, [costomerData]);

  const [form] = Form.useForm();
  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  };

  const handleFrom = async (values) => {
    console.log(values);
    const toastId = toast.loading("New Challenge is adding...");
    const data = { ...values };
    delete data.image;

    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    if (values?.image[0]?.originFileObj) {
      formData.append("image", values?.image[0]?.originFileObj);
    }

    try {
      const res = await challengeEdit({data:formData, id:costomerData?._id}).unwrap();
      console.log(res);
      toast.success("Challenge Added successfully", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setIsCustomerModalOpen(false);
    } catch (error) {
      toast.error("There is some problem , please try letter", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setIsCustomerModalOpen(false);
    }
  };

  const transformedOptions = data?.data?.attributes?.category?.map(
    (category) => ({
      label: (
        <div className="flex items-center gap-3">
          <img
            src={getImage(category?.image)} // update this key to match your data
            // alt={candidate.name}
            className="w-8 h-8 object-contain"
          />
          <span className="text-xl capitalize">{category.name}</span>
        </div>
      ),
      value: category._id,
    })
  );
  useEffect(() => {
    if (costomerData) {
      form.setFieldsValue(initialValues);
    }
  }, [costomerData, form, initialValues]);

  return (
    <Modal
      title=""
      open={isCustomerModalOpen}
      onOk={() => setIsCustomerModalOpen(false)}
      onCancel={() => setIsCustomerModalOpen(false)}
      footer={null}
    >
      <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
        <h1 className="text-2xl font-black  text-center">Edit Challanges</h1>
        <Form
          form={form}
          onFinish={handleFrom}
          layout="vertical"
          className="!text-white !w-[300px]"
        >
          <Form.Item
            label={<span className="font-semibold ">Challenge Name</span>}
            name="challengeName"
            rules={[{ required: true, message: "Please add a Challenge Name" }]}
          >
            <Input
              size="large"
              placeholder="Challenge Name"
              className="rounded-md"
            />
          </Form.Item>
          <Form.Item
            label={<span className="font-semibold">Challenge Details</span>}
            name="description"
            rules={[{ required: true, message: "Please add a details" }]}
          >
            <Input.TextArea
              rows={4}
              size="large"
              placeholder="Challenge Details"
              className="rounded-md"
            />
          </Form.Item>
          <Form.Item
            label={
              <span className="font-semibold">Upload Challenge Badge</span>
            }
            name="image"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: "Please upload a badge" }]}
          >
            <Upload listType="picture" {...uploadCommonProps} accept="image/*">
              <Button
                size="large"
                className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                icon={<UpCircleOutlined className="h-4 w-4" />}
              >
                Upload
              </Button>
            </Upload>
          </Form.Item>
          <Form.Item
            label={<span className="font-semibold">Condition</span>}
            name="condition"
            rules={[{ required: true, message: "Please select a Condition" }]}
          >
            <Select
              size="large"
              placeholder="Select Condition"
              options={[
                { value: "run", label: "Run" },
                { value: "share", label: "Share" },
                { value: "watch", label: "Watch" },
                { value: "login", label: "Login" },
              ]}
            />
          </Form.Item>
          <Form.Item
            label={<span className="font-semibold">Select Sports</span>}
            name="sports"
            rules={[{ required: true, message: "Please select a Sports" }]}
          >
            <Select
              size="large"
              placeholder="Select Sport"
              options={transformedOptions}
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold ">Count</span>}
            name="count"
            rules={[{ required: true, message: "Please add a Count" }]}
          >
            <InputNumber
              size="large"
              placeholder="Set Count"
              className="rounded-md !w-full"
              controls={false}
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold ">Days</span>}
            name="days"
            rules={[{ required: true, message: "Please add a Days" }]}
          >
            <InputNumber
              size="large"
              placeholder="Set Days"
              className="rounded-md !w-full"
              controls={false}
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold ">Point</span>}
            name="point"
            rules={[{ required: true, message: "Please add a Point" }]}
          >
            <InputNumber
              size="large"
              placeholder="Add Point"
              className="rounded-md !w-full"
              controls={false}
            />
          </Form.Item>

          <div className="text-center w-full">
            <button
              //   onClick={() => setIsCustomerModalOpen(false)}
              type="submit"
              className="text-black font-medium bg-main-color px-4 py-2 rounded w-full cursor-pointer"
            >
              Update Challenge
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default Editchallenges;
