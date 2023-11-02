import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import TextInput from "../input/text/TextInput";
import TextArea from "../input/textarea/TextArea";
import Select from "../input/select/Select";
import Chip from "../input/chip/Chip";

interface TempFormProps {
    // Add any props for TempForm here if needed
}

const TempForm: React.FC<TempFormProps> = () => {
    const validationSchema = Yup.object({
        AddressLn1: Yup.string().required(),
        AddressLn2: Yup.string(),
        City: Yup.string().required(),
        State: Yup.string().required(),
        Country: Yup.string().required(),
        ZipCode: Yup.string().required(),
        HousingType: Yup.string().required(),
        Beds: Yup.number().required(),
        Baths: Yup.number().required(),
        SquareFootage: Yup.number().required(),
        Rent: Yup.number().required(),
        Features: Yup.string(),
    });

    const formik = useFormik({
        initialValues: {
            // AddressLn1: "",
            // AddressLn2: "",
            // City: "",
            // State: "",
            Country: "United States",
            // ZipCode: "",
            // HousingType: "",
            // Beds: "",
            // Baths: "",
            // Rent: "",
            // Features: "",
            selectedChips: [],
        },
        validationSchema,
        onSubmit: (values: any) => {
            console.log(values);
        },
    });

    const handleChipToggle = (label: string) => {
        formik.setFieldValue(
          'selectedChips',
          formik.values.selectedChips.includes(label)
            ? formik.values.selectedChips.filter((chip: string) => chip !== label)
            : [...formik.values.selectedChips, label]
        );
    };

    useEffect(() => {
        console.log('Form values:', formik.values);
    }, [formik.values]);

    const chipsData = [
        { label: 'Chip 1' },
        { label: 'Chip 2' },
        { label: 'Chip 3' },
        { label: 'Chip 4' },
    ];

    return (
        <>
            {chipsData.map((chip) => (
                <Chip
                    key={chip.label}
                    label={chip.label}
                    selected={formik.values.selectedChips.includes(chip.label)}
                    onPress={() => handleChipToggle(chip.label)}
                />
            ))} 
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
                onValueChange={(value) => formik.setFieldValue("State", value)}
            ></Select>
            <TextInput
                title="Zip/Postal Code"
                required
                hint="12345"
                error={formik.errors.AddressLn2}
                touched={formik.touched.AddressLn2}
                onChangeText={formik.handleChange("AddressLn2")}
            ></TextInput>
            <Select
                title="Country"
                required
                hint="Sample Country"
                items={[{ label: "United States", value: "United States" }]}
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
                onValueChange={(value) => formik.setFieldValue("Beds", value)}
            ></Select>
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
                onValueChange={(value) => formik.setFieldValue("Baths", value)}
            ></Select>
            <TextInput
                title="Square Footage"
                required
                unit="SqFt"
                hint="1500"
                error={formik.errors.SquareFootage}
                touched={formik.touched.SquareFootage}
                onChangeText={formik.handleChange("SquareFootage")}
            ></TextInput>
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
                error={formik.errors.Featues}
                touched={formik.touched.Featues}
                onChangeText={formik.handleChange("Features")}
            ></TextArea>
            <button type="submit">Submit</button>
        </>
    );
};

export default TempForm;
