import React from "react";
import { StyleSheet, View, Text, ActivityIndicator } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import TextInput from "../input/text/TextInput";
import TextArea from "../input/textarea/TextArea";
import Select from "../input/select/Select";
import Button from "../input/buttons/Button";
import { updateProject, ProjectData} from "../../utils/api/projects";
import { useUploadContext } from "../../contexts/UploadContext";

interface FormProps {
    projectId: string;
    onNextPress: () => void;
}

const mapFormikValuesToProjectData = (formikValues: any): ProjectData => {
    return {
        address1: formikValues.AddressLn1,
        address2: formikValues.AddressLn2,
        city: formikValues.City,
        state: formikValues.State,
        zip: formikValues.ZipCode,
        country: formikValues.Country,
        housetype: formikValues.HousingType,
        numbeds: formikValues.Beds,
        numbath: formikValues.Baths,
        sqrfoot: formikValues.SquareFootage,
        rent: formikValues.Rent,
        desc: formikValues.Features,
    };
};

const Form: React.FC<FormProps> = ({ projectId, onNextPress }) => {
    const validationSchema = Yup.object({
        AddressLn1: Yup.string().required("Address Line 1 is required"),
        AddressLn2: Yup.string(),
        City: Yup.string().required("City is required"),
        State: Yup.string().required("State/Province is required"),
        Country: Yup.string().required("Country is required"),
        ZipCode: Yup.string().required("Zip/Postal Code is required"),
        HousingType: Yup.string().required("Housing Type is required"),
        Beds: Yup.number()
            .required("Number of Beds is required")
            .positive("Invalid number of Beds")
            .integer("Beds must be a whole number"),
        Baths: Yup.number()
            .required("Number of Baths is required")
            .positive("Invalid number of Baths")
            .integer("Baths must be a whole number"),
        SquareFootage: Yup.number()
            .required("Square Footage is required")
            .positive("Invalid Square Footage")
            .integer("Square Footage must be a whole number"),
        Rent: Yup.number()
            .required("Monthly Rent is required")
            .positive("Invalid Rent Amount"),
        Features: Yup.string(),
    });

    const { uploading } = useUploadContext();

    return (
        <>
            {uploading && (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" />
                    <Text style={styles.loadingText}>Uploading Video...</Text>
                </View>
            )}
            <Text style={styles.subheader}>Tell us Abour Your Property:</Text>
            <Formik
                initialValues={{
                    AddressLn1: "",
                    AddressLn2: "",
                    City: "",
                    State: "",
                    Country: "United States",
                    ZipCode: "",
                    HousingType: "",
                    Beds: "",
                    Baths: "",
                    SquareFootage: "",
                    Rent: "",
                    Features: "",
                }}
                validationSchema={validationSchema}
                onSubmit={(values: any) => {
                    console.log(values);
                    updateProject(projectId, mapFormikValuesToProjectData(values));
                    onNextPress();
                }}
            >
                {(formik) => (
                    <View style={styles.container}>
                        <TextInput
                            title="Address Line 1"
                            required
                            hint="123 Main St"
                            error={formik.errors.AddressLn1}
                            touched={formik.touched.AddressLn1}
                            onChangeText={formik.handleChange("AddressLn1")}
                        ></TextInput>
                        <TextInput
                            title="Address Line 2"
                            hint="Apt 4b"
                            error={formik.errors.AddressLn2}
                            touched={formik.touched.AddressLn2}
                            onChangeText={formik.handleChange("AddressLn2")}
                        ></TextInput>
                        <TextInput
                            title="City"
                            required
                            hint="Sample City"
                            error={formik.errors.City}
                            touched={formik.touched.City}
                            onChangeText={formik.handleChange("City")}
                        ></TextInput>
                        <View style={styles.wrapper}>
                            <View style={styles.halfWrapper}>
                                <Select
                                    title="State/Province"
                                    required
                                    hint="XX"
                                    items={[
                                        { label: "AL", value: "AL" },
                                        { label: "AK", value: "AK" },
                                        { label: "AZ", value: "AZ" },
                                        { label: "AR", value: "AR" },
                                        { label: "CA", value: "CA" },
                                        { label: "CO", value: "CO" },
                                        { label: "CT", value: "CT" },
                                        { label: "DE", value: "DE" },
                                        { label: "FL", value: "FL" },
                                        { label: "GA", value: "GA" },
                                        { label: "HI", value: "HI" },
                                        { label: "ID", value: "ID" },
                                        { label: "IL", value: "IL" },
                                        { label: "IN", value: "IN" },
                                        { label: "IA", value: "IA" },
                                        { label: "KS", value: "KS" },
                                        { label: "KY", value: "KY" },
                                        { label: "LA", value: "LA" },
                                        { label: "ME", value: "ME" },
                                        { label: "MD", value: "MD" },
                                        { label: "MA", value: "MA" },
                                        { label: "MI", value: "MI" },
                                        { label: "MN", value: "MN" },
                                        { label: "MS", value: "MS" },
                                        { label: "MO", value: "MO" },
                                        { label: "MT", value: "MT" },
                                        { label: "NE", value: "NE" },
                                        { label: "NV", value: "NV" },
                                        { label: "NH", value: "NH" },
                                        { label: "NJ", value: "NJ" },
                                        { label: "NM", value: "NM" },
                                        { label: "NY", value: "NY" },
                                        { label: "NC", value: "NC" },
                                        { label: "ND", value: "ND" },
                                        { label: "OH", value: "OH" },
                                        { label: "OK", value: "OK" },
                                        { label: "OR", value: "OR" },
                                        { label: "PA", value: "PA" },
                                        { label: "RI", value: "RI" },
                                        { label: "SC", value: "SC" },
                                        { label: "SD", value: "SD" },
                                        { label: "TN", value: "TN" },
                                        { label: "TX", value: "TX" },
                                        { label: "UT", value: "UT" },
                                        { label: "VT", value: "VT" },
                                        { label: "VA", value: "VA" },
                                        { label: "WA", value: "WA" },
                                        { label: "WV", value: "WV" },
                                        { label: "WI", value: "WI" },
                                        { label: "WY", value: "WY" },
                                    ]}
                                    error={formik.errors.State}
                                    touched={formik.touched.State}
                                    onValueChange={(value) =>
                                        formik.setFieldValue("State", value)
                                    }
                                ></Select>
                            </View>
                            <View style={styles.halfWrapper}>
                                <TextInput
                                    title="Zip/Postal Code"
                                    required
                                    hint="12345"
                                    error={formik.errors.ZipCode}
                                    touched={formik.touched.ZipCode}
                                    onChangeText={formik.handleChange(
                                        "ZipCode"
                                    )}
                                ></TextInput>
                            </View>
                        </View>
                        <Select
                            title="Country"
                            required
                            hint="Sample Country"
                            items={[
                                {
                                    label: "United States",
                                    value: "United States",
                                },
                            ]}
                            error={formik.errors.Country}
                            touched={formik.touched.Country}
                            onValueChange={(value) =>
                                formik.setFieldValue("Country", value)
                            }
                        ></Select>
                        <Select
                            title="Housing Type"
                            required
                            hint="Apartment"
                            items={[
                                { label: "Apartment", value: "Apartment" },
                                { label: "House", value: "House" },
                            ]}
                            error={formik.errors.HousingType}
                            touched={formik.touched.HousingType}
                            onValueChange={(value) =>
                                formik.setFieldValue("HousingType", value)
                            }
                        ></Select>
                        <View style={styles.wrapper}>
                            <View style={styles.halfWrapper}>
                                <View style={styles.halfWrapper}>
                                    <Select
                                        title="Beds"
                                        required
                                        hint="0"
                                        items={[
                                            { label: "1", value: "1" },
                                            { label: "2", value: "2" },
                                            { label: "3", value: "3" },
                                            { label: "4", value: "4" },
                                            { label: "5", value: "5" },
                                            { label: "6", value: "6" },
                                            { label: "7", value: "7" },
                                        ]}
                                        error={formik.errors.Beds}
                                        touched={formik.touched.Beds}
                                        onValueChange={(value) =>
                                            formik.setFieldValue("Beds", value)
                                        }
                                    ></Select>
                                </View>
                                <View style={styles.halfWrapper}>
                                    <Select
                                        title="Baths"
                                        required
                                        hint="0"
                                        items={[
                                            { label: "1", value: "1" },
                                            { label: "2", value: "2" },
                                            { label: "3", value: "3" },
                                            { label: "4", value: "4" },
                                            { label: "5", value: "5" },
                                            { label: "6", value: "6" },
                                            { label: "7", value: "7" },
                                        ]}
                                        error={formik.errors.Baths}
                                        touched={formik.touched.Baths}
                                        onValueChange={(value) =>
                                            formik.setFieldValue("Baths", value)
                                        }
                                    ></Select>
                                </View>
                            </View>
                            <View style={styles.halfWrapper}>
                                <TextInput
                                    title="Square Footage"
                                    required
                                    unit="SqFt"
                                    hint="1500"
                                    error={formik.errors.SquareFootage}
                                    touched={formik.touched.SquareFootage}
                                    onChangeText={formik.handleChange(
                                        "SquareFootage"
                                    )}
                                ></TextInput>
                            </View>
                        </View>
                        <TextInput
                            title="Monthly Rent"
                            required
                            money
                            hint="0.00"
                            error={formik.errors.Rent}
                            touched={formik.touched.Rent}
                            onChangeText={formik.handleChange("Rent")}
                        ></TextInput>
                        <TextArea
                            title="Features"
                            hint="Add information about your property here..."
                            error={formik.errors.Features}
                            touched={formik.touched.Features}
                            onChangeText={formik.handleChange("Features")}
                        ></TextArea>
                        <Button
                            enabled={formik.isValid ? true : false}
                            size="big"
                            label="Next"
                            onPress={formik.handleSubmit}
                        ></Button>
                    </View>
                )}
            </Formik>
        </>
    );
};

const styles = StyleSheet.create({
    subheader: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
        marginHorizontal: 10,
    },
    container: {
        flexDirection: "column",
        gap: 10,
        marginTop: 10,
    },
    wrapper: {
        width: "100%",
        flexDirection: "row",
        gap: 20,
    },
    halfWrapper: {
        flexDirection: "row",
        gap: 20,
        flex: 1, // Set flex to 1 to take up half of the available space
    },
    overlay: {
        alignItems: "center",
        margin: 10
    },
    loadingText: {
        color: "#FFF",
        margin: 10,
        fontSize: 20,
        fontFamily: "Inter_600SemiBold",
    },
});

export default Form;
