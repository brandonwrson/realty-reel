import React, { useState } from "react";
import { StyleSheet, View, Text, ActivityIndicator } from "react-native";
import { useFormik } from "formik";
import * as Yup from "yup";
import Chip from "../input/chip/Chip";
import Button from "../input/buttons/Button";
import { editVideo } from "../../utils/api/execute";
import { useUploadContext } from "../../contexts/UploadContext";

interface TagSelectionProps {
    projectId: string;
    onNextPress: () => void;
}

const TagSelection: React.FC<TagSelectionProps> = ({ projectId, onNextPress }) => {
    const [downloadUrl, setDownloadUrl] = useState("");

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
        onSubmit: async (values: any) => {
            console.log(values);
            onNextPress();
            try {
                const tagsQueryString = values.selectedTags.map((tag: string) => encodeURIComponent(tag)).join(',');
                const response = await editVideo(projectId, tagsQueryString);
              } catch (error) {
                console.error('Error editing video:', error);
              }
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

    const { uploading } = useUploadContext();

    return (
        <View style={styles.container}>
            {uploading && (
                <View style={styles.overlay}>
                    <ActivityIndicator size="large" />
                    <Text style={styles.loadingText}>Uploading Video...</Text>
                </View>
            )}
            <View></View>
            <View>
                <Text style={styles.subheader}>
                    What Do You Want Your Video To Highlight?
                </Text>
                <View style={styles.chipContainer}>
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
            </View>
            <View>
                <Button
                    enabled={formik.isValid}
                    label="Next"
                    size="small"
                    onPress={formik.handleSubmit}
                ></Button>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-between",
    },
    subheader: {
        color: "#FFF",
        fontFamily: "Inter_700Bold",
        fontSize: 20,
        marginBottom: 20,
    },
    chipContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 10,
    },
    rowText: {
        color: "white",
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

export default TagSelection;
