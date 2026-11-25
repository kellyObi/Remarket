import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import * as ImagePicker from "expo-image-picker";
export default function SellScreen() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
const [photos, setPhotos] = useState([]);
  const categories = [
    "Electronics",
    "Fashion",
    "Shoes",
    "Bags",
    "Home",
    "Beauty",
    "Sports",
    "Other",
  ];
const pickImages = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsMultipleSelection: true,
    selectionLimit: 5,
    quality: 0.8,
  });

  if (!result.canceled) {
    setPhotos(result.assets);
  }
};
  const conditions = ["Like new", "Very good", "Good", "Fair"];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Sell an item</Text>
        <Text style={styles.subtitle}>
          Turn things you no longer need into money.
        </Text>
      </View>

      {/* Photo Upload Placeholder */}
      {/* Photo Upload */}
<Text style={styles.label}>Photos ({photos.length}/5)</Text>

<ScrollView horizontal showsHorizontalScrollIndicator={false}>
  <TouchableOpacity style={styles.photoUpload} onPress={pickImages}>
    <Ionicons name="camera-outline" size={30} color={colors.primary} />
    <Text style={styles.photoText}>Add photos</Text>
  </TouchableOpacity>

  {photos.map((photo, index) => (
    <View key={index} style={styles.photoPreview}>
      <Image
        source={{ uri: photo.uri }}
        style={styles.previewImage}
      />

      <TouchableOpacity
        style={styles.removePhoto}
        onPress={() => setPhotos(photos.filter((_, i) => i !== index))}
      >
        <Ionicons name="close-circle" size={22} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  ))}
</ScrollView>

      {/* Item Title */}
      <Text style={styles.label}>Item name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. iPhone 13, Nike sneakers..."
        value={title}
        onChangeText={setTitle}
      />

      {/* Price */}
      <Text style={styles.label}>Price (FCFA)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      {/* Category */}
      <Text style={styles.label}>Category</Text>
      <View style={styles.optionsContainer}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.option,
              category === item && styles.selectedOption,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.optionText,
                category === item && styles.selectedOptionText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Condition */}
      <Text style={styles.label}>Condition</Text>
      <View style={styles.optionsContainer}>
        {conditions.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.option,
              condition === item && styles.selectedOption,
            ]}
            onPress={() => setCondition(item)}
          >
            <Text
              style={[
                styles.optionText,
                condition === item && styles.selectedOptionText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Location */}
      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Bamenda, Cameroon"
        value={location}
        onChangeText={setLocation}
      />

      {/* Description */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Describe your item, its features, and any defects..."
        multiline
        value={description}
        onChangeText={setDescription}
      />

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitButtonText}>Post listing</Text>
        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={{ height: 35 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },

  header: {
    paddingTop: 55,
    paddingBottom: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: colors.text,
  },

  subtitle: {
    color: colors.secondaryText,
    marginTop: 6,
    fontSize: 13,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 9,
    marginTop: 20,
  },

  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    height: 52,
    paddingHorizontal: 15,
    fontSize: 14,
    color: colors.text,
  },

  photoUpload: {
    height: 145,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.primary,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  photoText: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
    marginTop: 8,
  },

  photoHint: {
    fontSize: 11,
    color: colors.secondaryText,
    marginTop: 4,
  },

  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },

  option: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },

  selectedOption: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },

  optionText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "500",
  },

  selectedOptionText: {
    color: colors.primary,
    fontWeight: "700",
  },

  descriptionInput: {
    height: 120,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  submitButton: {
    backgroundColor: colors.primary,
    height: 55,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 28,
    gap: 10,
  },

  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  photoPreview: {
  width: 120,
  height: 145,
  borderRadius: 15,
  overflow: "hidden",
  marginLeft: 10,
  position: "relative",
},

previewImage: {
  width: "100%",
  height: "100%",
},

removePhoto: {
  position: "absolute",
  top: 5,
  right: 5,
  backgroundColor: "rgba(0,0,0,0.5)",
  borderRadius: 15,
},
});