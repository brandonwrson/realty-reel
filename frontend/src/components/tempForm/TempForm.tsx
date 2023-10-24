import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextInput from "../input/text/TextInput";

interface TempFormProps {
    // Add any props for TempForm here if needed
}

const TempForm: React.FC<TempFormProps> = () => {
    const validationSchema = Yup.object({
        fieldName: Yup.string().required("This field is required"),
        // Add more validation rules here
    });

    const formik = useFormik({
        initialValues: {
            fieldName: "",
            // Add more initial values here
        },
        validationSchema,
        onSubmit: (values: any) => {
            console.log(values);
        },
    });

    return (
        <TextInput
            title="Field Name"
            required
            hint="Type something..."
            default=""
            unit=""
            money={false}
            error={formik.errors.fieldName}
            touched={formik.touched.fieldName}
            onChangeText={formik.handleChange("fieldName")}
        />
    );
};

export default TempForm;
