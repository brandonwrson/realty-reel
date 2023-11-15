import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useFormik } from "formik";
import * as Yup from "yup";
import Chip from "../input/chip/Chip";

interface TagSelectionProps {
    // Add any props for TempForm here if needed
}

const TagSelection: React.FC<TagSelectionProps> = () => {
    const validationSchema = Yup.object({
        selectedTags: Yup.array()
            .of(Yup.string())
            .min(3, "Select at least three tags."),
    });

    const availableTags = [
        { label: "Bedroom" },
        { label: "Bathroom" },
        { label: "Kitchen" },
        { label: "Living Room" },
        { label: "Dining Room" },
        { label: "Hallway" },
        { label: "Pool" },
        { label: "Hot Tub" },
        { label: "Backyard" },
        { label: "Yard" },
        { label: "Garage" },
        { label: "Appliance" },
        { label: "Bathtub" },
        { label: "Shower" },
        { label: "Walk-In Closet" },
        { label: "TV" },
    ];

    const formik = useFormik({
        initialValues: {
            selectedTags: [],
        },
        validationSchema,
        onSubmit: (values: any) => {
            console.log(values);
        },
    });

    const handleChipToggle = (label: string) => {
        formik.setFieldValue(
            "selectedTags",
            formik.values.selectedTags.includes(label)
                ? formik.values.selectedTags.filter(
                      (chip: string) => chip !== label
                  )
                : [...formik.values.selectedTags, label]
        );
    };

    return (
        <>
            <form onSubmit={formik.handleSubmit} style={styles.form}>
                <View style={styles.container}>
                    {availableTags.map((tag) => (
                        <Chip
                            key={tag.label}
                            label={tag.label}
                            selected={formik.values.selectedTags.includes(
                                tag.label
                            )}
                            onPress={() => handleChipToggle(tag.label)}
                        />
                    ))}
                </View>
                <Text style={styles.rowText}>
                    {formik.values.selectedTags.length} / 3 Selected
                </Text>
                {formik.errors.selectedTags && formik.touched.selectedTags ? (
                    <Text style={{ color: "red" }}>
                        {formik.errors.selectedTags as string}
                    </Text>
                ) : null}
                <View>
                    <button type="submit">Submit</button>
                </View>
            </form>
        </>
    );
};

const styles = StyleSheet.create({
    form: {
        width: "90%",
    },
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 10,
    },
    rowText: {
        color: "white",
        marginRight: 10,
    },
});

export default TagSelection;
