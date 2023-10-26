import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextInput from "../input/text/TextInput";
import TextArea from "../input/textarea/TextArea";
import Select from "../input/select/Select";
import { View} from "react-native";

interface TempFormProps {
    // Add any props for TempForm here if needed
}

const TempForm: React.FC<TempFormProps> = () => {
    const validationSchema = Yup.object({
        fieldName: Yup.number().required(),
        // Add more validation rules here
    });

    const items = [
        { label: 'Option 1 Label', value: 'option1' },
        { label: 'Option 2 Label', value: 'option2' },
        { label: 'Option 3 Label', value: 'option3' },
        // Add more options as needed
      ];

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
        <>
            <TextInput
                title="Field Name"
                required
                hint="Type something..."
                default="Value"
                unit=""
                money={false}
                error={formik.errors.fieldName}
                touched={formik.touched.fieldName}
                onChangeText={formik.handleChange("fieldName")}
            />
            <TextArea
                title="Field Name"
                required
                hint="Type something..."
                default="Value"
                error={formik.errors.fieldName}
                touched={formik.touched.fieldName}
                onChangeText={formik.handleChange("fieldName")}
            />
        
            <Select
                title="Field Name"
                required
                hint="Type something..."
                default=""
                unit=""
                money={false}
                error={formik.errors.fieldName}
                touched={formik.touched.fieldName}
                items = {items}
                onValueChange={(value) => formik.setFieldValue('selectedOption', value)}
                
            />
        </>
    );
};

export default TempForm;
