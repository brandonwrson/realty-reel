import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useFormik } from "formik";
import * as Yup from "yup";
import Chip from "../input/chip/Chip";
import Button from "../input/buttons/Button";

interface TagSelectionProps {
    onNextPress: () => void;
}

const TagSelection: React.FC<TagSelectionProps> = ({ onNextPress }) => {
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
                    <Text style={styles.subheader}>
                        What Do You Want Your Video To Highlight?
                    </Text>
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
                <View style={styles.button}>
                    <Button
                        enabled={formik.isValid ? true : false}
                        label="Next (3/3)"
                        size="small"
                        onPress={(formik.handleSubmit, onNextPress)}
                    ></Button>
                </View>
            </form>
        </>
    );
};

const styles = StyleSheet.create({
    form: {
        width: "90%",
    },
    subheader: {
        color: "#FFF",
        fontFamily: "Inter",
        fontSize: 20,
        fontWeight: "700",
    },
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 10,
        marginTop: 20,
        marginHorizontal: 10,
    },
    rowText: {
        color: "white",
        marginBottom: 50,
        marginHorizontal: 10,
    },
    button: {
        marginTop: 70,
    },
});

export default TagSelection;
