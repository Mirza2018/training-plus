import { UpCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Select, Upload } from 'antd';
import React from 'react';
import { useCategoryAddMutation } from '../../../redux/api/adminApi';
import { toast } from 'sonner';

const AddCategories = ({ addCompanyDispatcher, setAddCompanyDispatcher }) => {
    const [categoryAdd] = useCategoryAddMutation();
  const [form] = Form.useForm();
  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true }, 
  };
  const handleFrom = async(values) => {
 const toastId = toast.loading("New Category is adding...");
    // const data = values.name;


    const formData = new FormData();
    formData.append("data", JSON.stringify({ name: values.name }));
    if (values?.image[0]?.originFileObj) {
      formData.append("image", values?.image[0]?.originFileObj);
    } else {
      toast.warning("Please upload a Image", {
        id: toastId,
        duration: 2000,
      });
    }

    try {
      const res = await categoryAdd(formData).unwrap();
      console.log(res);
      toast.success("Category Added successfully", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setAddCompanyDispatcher(false);
    } catch (error) {
      toast.error("There is some problem , please try letter", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setAddCompanyDispatcher(false);
    }
  };

  return (
    <Modal
      title=""
      open={addCompanyDispatcher}
      onOk={() => setAddCompanyDispatcher(false)}
      onCancel={() => setAddCompanyDispatcher(false)}
      footer={null}
    >
      <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
        <h1 className="text-2xl font-black  text-center">Add Category</h1>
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

          <div className="text-center w-full">
            <button
              //   onClick={() => setAddCompanyDispatcher(false)}
              type="submit"
              className="text-black font-medium bg-main-color px-4 py-2 rounded w-full cursor-pointer"
            >
              Add Category
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default AddCategories;