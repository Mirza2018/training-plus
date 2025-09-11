import { UpCircleOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Select, Upload } from "antd";
import React, { useEffect, useMemo } from "react";
import {
  useCategoryAddMutation,
  useCategoryEditMutation,
} from "../../../redux/api/adminApi";
import { toast } from "sonner";
import { getImage } from "../../../redux/lib/getImage";

const EditCategories = ({
  isCustomerModalOpen,
  setIsCustomerModalOpen,
  costomerData,
}) => {
  const [categoryEdit] = useCategoryEditMutation();
  const [form] = Form.useForm();
  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  };

  const initialValues = useMemo(() => {
    return {
      name: costomerData?.name,

      image: costomerData?.image
        ? [
            {
              uid: "-icon",
              name: "Icon.png",
              status: "done",
              url: getImage(costomerData?.image),
            },
          ]
        : [],
    };
  }, [costomerData]);
  useEffect(() => {
    if (costomerData) {
      form.setFieldsValue(initialValues);
    }
  }, [costomerData, form, initialValues]);

  const handleFrom = async (values) => {
    const toastId = toast.loading("Category is Editing...");
    // const data = values.name;

    const formData = new FormData();
    formData.append("data", JSON.stringify({ name: values.name }));
    if (values?.image[0]?.originFileObj) {
      formData.append("image", values?.image[0]?.originFileObj);
    }

    try {
      const res = await categoryEdit({
        data: formData,
        id: costomerData?._id,
      }).unwrap();
      console.log(res);
      toast.success("Category Edit successfully", {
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

  return (
    <Modal
      title=""
      open={isCustomerModalOpen}
      onOk={() => setIsCustomerModalOpen(false)}
      onCancel={() => setIsCustomerModalOpen(false)}
      footer={null}
    >
      <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
        <h1 className="text-2xl font-black  text-center">Edit Category</h1>
        <Form
          form={form}
          onFinish={handleFrom}
          layout="vertical"
          className="!text-white !w-[300px]"
        >
          <Form.Item
            label={<span className="font-semibold ">Category Name</span>}
            name="name"
            rules={[{ required: true, message: "Please add a Category Name" }]}
          >
            <Input
              size="large"
              placeholder="Type Workout"
              className="rounded-md"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold">Upload Workout Icon</span>}
            name="image"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: "Please upload a icon" }]}
          >
            <Upload {...uploadCommonProps} listType="picture" accept="image/*">
              <Button
                size="large"
                className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                icon={<UpCircleOutlined className="h-4 w-4" />}
              >
                Upload
              </Button>
            </Upload>
          </Form.Item>

          <div className="text-center w-full">
            <button
              //   onClick={() => setIsCustomerModalOpen(false)}
              type="submit"
              className="text-black font-medium bg-main-color px-4 py-2 rounded w-full cursor-pointer"
            >
              Update Category
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default EditCategories;
