import { Button, TextInput, View, Text } from "react-native";
import { datasource } from "./data";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";

const Add = ({ navigation }) => {
	const [letter, setLetter] = useState("");
	const [type, setType] = useState("");
	return (
		<View>
			<Text>Letter:</Text>
			<TextInput value={letter} onChangeText={(text) => setLetter(text)} />
			<Picker onValueChange={(value) => setType(value)}>
				<Picker.Item value={"Vowels"} label={"Vowels"}>
					Vowels
				</Picker.Item>
				<Picker.Item value={"Consonants"} label={"Consonants"}>
					Consonants
				</Picker.Item>
			</Picker>
			<Button
				title="Submit"
				onPress={() => {
					let item = { key: letter };
					let indexnum = type == "Vowels" ? 0 : 1;
					datasource[indexnum].data.push(item);
					navigation.navigate("Home");
				}}
			></Button>
		</View>
	);
};

export default Add;
