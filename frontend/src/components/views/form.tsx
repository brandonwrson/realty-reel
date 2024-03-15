import React, { useEffect } from "react";
import { StyleSheet, View, Text } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import TextInput from "../input/text/TextInput";
import TextArea from "../input/textarea/TextArea";
import Select from "../input/select/Select";
import Button from "../input/buttons/Button";
import LoadingIndicator from "../loadingIndicator/LoadingIndicator";
import { updateProject, ProjectData } from "../../utils/api/projects";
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
        AddressLn1: Yup.string().required("Required"),
        AddressLn2: Yup.string(),
        City: Yup.string().required("Required"),
        State: Yup.string().required("Required"),
        Country: Yup.string().required("Required"),
        ZipCode: Yup.string().required("Required"),
        HousingType: Yup.string().required("Required"),
        Beds: Yup.number().required("Required").positive("Invalid"),
        Baths: Yup.number().required("Required").positive("Invalid"),
        SquareFootage: Yup.number().required("Required").positive("Invalid"),
        Rent: Yup.number().required("Required").positive("Invalid"),
        Features: Yup.string(),
    });

    const { uploading } = useUploadContext();

    const handleDemoFill = (setValues: any) => {
        const demoValues = {
            AddressLn1: "123 Demo St",
            AddressLn2: "Unit 101",
            City: "Demo City",
            State: "CA",
            Country: "United States",
            ZipCode: "12345",
            HousingType: "House",
            Beds: "3",
            Baths: "2",
            SquareFootage: "10000",
            Rent: "2500",
            Features: "Demo feature 1, Demo feature 2",
        };
        setValues(demoValues);
    };

    useEffect(() => {
        const handleKeyDown = (event: any) => {
            // Check for Ctrl+D or Command+D (for macOS)
            if ((event.ctrlKey || event.metaKey) && event.key === "d") {
                event.preventDefault(); // Prevent the default action to avoid interfering with browser shortcuts
                // Assuming Formik's setValues function is accessible here
                // You might need to find a way to access Formik's setValues method, such as using a ref or state
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []); // The dependencies array is empty, meaning this effect runs once when the component mounts

    return (
        <>
            {uploading && <LoadingIndicator text="Uploading Video..." />}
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
                    updateProject(
                        projectId,
                        mapFormikValuesToProjectData(values)
                    );
                    onNextPress();
                }}
            >
                {(formik: any) => {
                    useEffect(() => {
                        const handleKeyDown = (event: any) => {
                            if (
                                (event.ctrlKey || event.metaKey) &&
                                event.key === "d"
                            ) {
                                event.preventDefault();
                                handleDemoFill(formik.setValues); // Now directly calling handleDemoFill with formik.setValues
                            }
                        };

                        document.addEventListener("keydown", handleKeyDown);

                        return () => {
                            document.removeEventListener(
                                "keydown",
                                handleKeyDown
                            );
                        };
                    }, [formik.setValues]); // Ensure effect is dependent on formik.setValues

                    return (
                        <View style={styles.container}>
                            <TextInput
                                title="Address Line 1"
                                required
                                hint="123 Main St"
                                default={formik.values.AddressLn1}
                                error={formik.errors.AddressLn1}
                                touched={formik.touched.AddressLn1}
                                onChangeText={formik.handleChange("AddressLn1")}
                            ></TextInput>
                            <TextInput
                                title="Address Line 2"
                                hint="Apt 4b"
                                default={formik.values.AddressLn2}
                                error={formik.errors.AddressLn2}
                                touched={formik.touched.AddressLn2}
                                onChangeText={formik.handleChange("AddressLn2")}
                            ></TextInput>
                            <TextInput
                                title="City"
                                required
                                hint="Sample City"
                                default={formik.values.City}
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
                                        default={formik.values.State}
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
                                        default={formik.values.ZipCode}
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
                                default={formik.values.Country}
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
                                default={formik.values.HousingType}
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
                                            default={formik.values.Beds}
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
                                                formik.setFieldValue(
                                                    "Beds",
                                                    value
                                                )
                                            }
                                        ></Select>
                                    </View>
                                    <View style={styles.halfWrapper}>
                                        <Select
                                            title="Baths"
                                            required
                                            hint="0"
                                            default={formik.values.Baths}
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
                                                formik.setFieldValue(
                                                    "Baths",
                                                    value
                                                )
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
                                        default={formik.values.SquareFootage}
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
                                default={formik.values.Rent}
                                error={formik.errors.Rent}
                                touched={formik.touched.Rent}
                                onChangeText={formik.handleChange("Rent")}
                            ></TextInput>
                            <TextArea
                                title="Features"
                                hint="Add information about your property here..."
                                default={formik.values.Features}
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
                    );
                }}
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
});

export default Form;
