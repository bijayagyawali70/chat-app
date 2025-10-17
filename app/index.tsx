import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const [input, setInput] = useState<string>('')
  const [messages, setMessages] = useState([])

  const renderItem = ({item}: {item: any}) => {
    return(
      <View>
        <Text>{item}</Text>
      </View>
    )
  }

  const sendMessage = () => {
    if(input.trim() !== ""){

      setMessages((prev) => [...prev, input])
    }
  }

  const handleOnChange = (value: string) => {
    
  }

  return (
   <SafeAreaView>
      <FlatList
        data = {["message", "message 2"]}
        renderItem={renderItem}
        keyExtractor={(index) => index.toString()}
        contentContainerStyle= {{}}
      />
    <View>
      <TextInput
        placeholder="Enter your message"
        value={input}
        onChangeText={(e) => handleOnChange(e?.target?.value )}
      />
      <Button title="Send" onPress={sendMessage}/>
    </View>
   </SafeAreaView>
  );
}
