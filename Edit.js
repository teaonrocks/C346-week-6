import { TextInput, Button, View, Text, Alert } from "react-native";
import { datasource } from "./data";
import { useState } from "react";
const Edit = ({ navigation, route }) => {
	const [letter, setLetter] = useState(route.params.key);
	return (
		<View>
			<Text>Letter:</Text>
			<TextInput
				maxLength={1}
				value={letter}
				onChangeText={(text) => setLetter(text)}
			/>
			<Button
				title={"Save"}
				onPress={() => {
					let indexNum = route.params.type == "Vowels" ? 0 : 1;
					datasource[indexNum].data[route.params.index].key = letter;
					navigation.navigate("Home");
				}}
			/>
			<Button
				title={"Delete"}
				onPress={() => {
					Alert.alert("Are you sure?", "", [
						{
							text: "Yes",
							onPress: () => {
								let indexNum = route.params.type == "Vowels" ? 0 : 1;
								datasource[indexNum].data.splice(route.params.index, 1);
								navigation.navigate("Home");
							},
						},
						{ text: "No" },
					]);
				}}
			/>
		</View>
	);
};
export default Edit;
