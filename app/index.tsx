import React, { useEffect, useRef, useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const [input, setInput] = useState<string>('')
  const [messages, setMessages] = useState<string[]>([])


  //keep websocket reference so we don't recreate it on every render
  const ws = useRef<WebSocket | null>(null)


  //connect to websocket server on mount
  useEffect(() => {
    const socket = new WebSocket("ws://10.0.2.2:3000"); //change to your ip when using in real device
    ws.current = socket;

    socket.onopen =() => {
      console.log("connected to websocket server !!")
    }

    socket.onmessage = (event) => {
      const msg = event.data.toString()
      console.log("Message Recieved: ", msg)
      setMessages((prev) => [...prev, msg])
    }

    socket.onclose = () => {
      console.log(" X websocket disconnected..")
    }

    socket.onerror = (error) => {
      console.log("Websocket error :", error)
    }

    //cleanup on unmount
    return () => {
      socket.close()
    }
  }, [])

  const sendMessage = () => {
    if(input.trim() !== "" && ws.current?.readyState === WebSocket.OPEN){
      ws.current.send(input);
      setInput("")
      // setMessages((prev) => [...prev, input])
    }
  }

  const renderItem = ({item} : {item: string}) => {
    return(
      <View>
        <Text>{item}</Text>
      </View>
    )
  }

  return (
   <SafeAreaView>
      <FlatList
        data = {messages}
        renderItem={renderItem}
        keyExtractor={(index) => index.toString()}
        contentContainerStyle= {{}}
      />
    <View>
      <TextInput
        placeholder="Enter your message"
        value={input}
        onChangeText={setInput}
      />
      <Button title="Send" onPress={sendMessage}/>
    </View>
   </SafeAreaView>
  );
}
