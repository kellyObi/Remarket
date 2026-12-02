import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useProducts } from "../context/ProductsContext";
import colors from "../theme/colors";
import * as ImagePicker from "expo-image-picker";

export default function SellScreen() {
  const { addProduct } = useProducts();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [usagePeriod, setUsagePeriod] = useState("");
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

  const conditions = [
    "Like new",
    "Very good",
    "Good",
    "Fair",
  ];

  const usagePeriods = [
    "Never used",
    "Less than 1 month",
    "1–6 months",
    "6 months – 1 year",
    "1–2 years",
    "2–5 years",
    "More than 5 years",
  ];

  // PICK PRODUCT PHOTOS
  const pickImages = async () => {
    const remainingSlots = 5 - photos.length;

    if (remainingSlots <= 0) {
      Alert.alert(
        "Photo Limit",
        "You can only upload a maximum of 5 photos."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      selectionLimit: remainingSlots,
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhotos((previousPhotos) => [
        ...previousPhotos,
        ...result.assets.slice(0, remainingSlots),
      ]);
    }
  };

  // REMOVE PHOTO
  const removePhoto = (index) => {
    setPhotos((previousPhotos) =>
      previousPhotos.filter((_, i) => i !== index)
    );
  };

  // POST LISTING
  const handlePost = () => {
    if (
      !title.trim() ||
      !price.trim() ||
      !category ||
      !condition ||
      !usagePeriod ||
      !description.trim()
    ) {
      Alert.alert(
        "Missing Information",
        "Please complete all the required fields."
      );
      return;
    }

    if (photos.length === 0) {
      Alert.alert(
        "No Image",
        "Please add at least one product image."
      );
      return;
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      Alert.alert(
        "Invalid Price",
        "Please enter a valid price."
      );
      return;
    }

    Alert.alert(
      "Confirm Listing",
      "Do you want to post this listing?",
      [
        {
          text: "No",
          style: "cancel",
        },
        {
          text: "Post",
          onPress: () => {
            const newProduct = {
              id: Date.now().toString(),
              name: title.trim(),
              price: numericPrice,
              category,
              condition,
              usagePeriod,
              location: "Bamenda",
              description: description.trim(),
              image: photos[0].uri,
              images: photos.map((photo) => photo.uri),
              featured: false,
            };

            addProduct(newProduct);

            Alert.alert(
              "Success!",
              "Your item has been posted successfully."
            );

            // CLEAR FORM
            setTitle("");
            setPrice("");
            setCategory("");
            setCondition("");
            setUsagePeriod("");
            setDescription("");
            setPhotos([]);
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Sell an item</Text>

        <Text style={styles.subtitle}>
          Turn things you no longer need into money.
        </Text>
      </View>

      {/* PHOTO UPLOAD */}
      <Text style={styles.label}>
        Product Photos ({photos.length}/5)
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {photos.length < 5 && (
          <TouchableOpacity
            style={styles.photoUpload}
            onPress={pickImages}
          >
            <Ionicons
              name="camera-outline"
              size={30}
              color={colors.primary}
            />

            <Text style={styles.photoText}>
              Add photos
            </Text>

            <Text style={styles.photoHint}>
              Up to 5 photos
            </Text>
          </TouchableOpacity>
        )}

        {photos.map((photo, index) => (
          <View key={index} style={styles.photoPreview}>
            <Image
              source={{ uri: photo.uri }}
              style={styles.previewImage}
            />

            <TouchableOpacity
              style={styles.removePhoto}
              onPress={() => removePhoto(index)}
            >
              <Ionicons
                name="close-circle"
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* ITEM NAME */}
      <Text style={styles.label}>Item name</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. iPhone 13, Nike sneakers..."
        value={title}
        onChangeText={setTitle}
      />

      {/* PRICE */}
      <Text style={styles.label}>Price (FCFA)</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      {/* CATEGORY */}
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

      {/* CONDITION */}
      <Text style={styles.label}>Item Condition</Text>

      <Text style={styles.helperText}>
        What is the current condition of this item?
      </Text>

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

      {/* USAGE PERIOD */}
      <Text style={styles.label}>
        How long has this item been used?
      </Text>

      <Text style={styles.helperText}>
        Help buyers understand the item's usage history.
      </Text>

      <View style={styles.usageContainer}>
        {usagePeriods.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.usageOption,
              usagePeriod === item && styles.selectedOption,
            ]}
            onPress={() => setUsagePeriod(item)}
          >
            <Ionicons
              name={
                usagePeriod === item
                  ? "radio-button-on"
                  : "radio-button-off"
              }
              size={18}
              color={
                usagePeriod === item
                  ? colors.primary
                  : colors.secondaryText
              }
            />

            <Text
              style={[
                styles.optionText,
                usagePeriod === item &&
                  styles.selectedOptionText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LOCATION */}
      <Text style={styles.label}>Location</Text>

      <View style={styles.locationBox}>
        <Ionicons
          name="location-outline"
          size={20}
          color={colors.primary}
        />

        <Text style={styles.locationText}>
          Bamenda, Cameroon
        </Text>
      </View>

      {/* DESCRIPTION */}
      <Text style={styles.label}>Description</Text>

      <TextInput
        style={[
          styles.input,
          styles.descriptionInput,
        ]}
        placeholder="Describe your item, its features, and any defects..."
        multiline
        value={description}
        onChangeText={setDescription}
      />

      {/* POST BUTTON */}
      <TouchableOpacity
        style={styles.submitButton}
        onPress={handlePost}
      >
        <Text style={styles.submitButtonText}>
          Post listing
        </Text>

        <Ionicons
          name="arrow-forward"
          size={18}
          color="#FFFFFF"
        />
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

  helperText: {
    fontSize: 12,
    color: colors.secondaryText,
    marginBottom: 12,
    marginTop: -3,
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
    width: 120,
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

  usageContainer: {
    gap: 9,
  },

  usageOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },

  locationBox: {
    height: 52,
    backgroundColor: colors.primaryLight,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  locationText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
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
});