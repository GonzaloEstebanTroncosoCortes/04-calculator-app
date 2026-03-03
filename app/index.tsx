import { View, Text } from "react-native";
import React from "react";
import { globalStyles } from "@/styles/global-styles";
import ThemeText from "@/components/ThemeText";
import CalculatorButton from "@/components/CalculatorButton";
import { Colors } from "@/constants/Colors";


const CalculatorApp = () => {
  return (
    <View style={globalStyles.calculatorContainer}>
      {/* RESULTADOS  */}
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">50 x 5000</ThemeText>
        <ThemeText variant="h2">250</ThemeText>
      </View>

      {/*Filas de botones */}
      <View style={globalStyles.row}>
        {/* Boton 1 */}
        <CalculatorButton
          label="C"
          color={Colors.lightGray}
          blackText
          onPress={() => console.log("C")}
        />
        <CalculatorButton
          label="+/-"
          color={Colors.lightGray}
          blackText
          onPress={() => console.log("+/-")}
        />
        <CalculatorButton
          label="del"
          color={Colors.lightGray}
          blackText
          onPress={() => console.log("del")}
        />
        <CalculatorButton 
        label="÷"
        color={Colors.orange}
        onPress={() => console.log("÷")} />
      </View>
      
      <View style={globalStyles.row}>
        {/* Boton 1 */}
        <CalculatorButton
          label="7"
          onPress={() => console.log("7")}
        />
        <CalculatorButton
          label="8"
          onPress={() => console.log("8")}
        />
        <CalculatorButton
          label="9"
          onPress={() => console.log("9")}
        />
        <CalculatorButton 
        label="x"
        color={Colors.orange}
        onPress={() => console.log("x")} />
      </View>
      
      <View style={globalStyles.row}>
        {/* Boton 1 */}
        <CalculatorButton
          label="4"
          onPress={() => console.log("4")}
        />
        <CalculatorButton
          label="5"
          onPress={() => console.log("5")}
        />
        <CalculatorButton
          label="6"
          onPress={() => console.log("6")}
        />
        <CalculatorButton 
        label="-"
        color={Colors.orange}
        onPress={() => console.log("-")} />
      </View>
      
      <View style={globalStyles.row}>
        {/* Boton 1 */}
        <CalculatorButton
          label="1"
          onPress={() => console.log("1")}
        />
        <CalculatorButton
          label="2"
          onPress={() => console.log("2")}
        />
        <CalculatorButton
          label="3"
          onPress={() => console.log("3")}
        />
        <CalculatorButton 
        label="+"
        color={Colors.orange}
        onPress={() => console.log("+")} />
      </View>
      <View style={globalStyles.row}>
        {/* Boton 1 */}
        <CalculatorButton label="0" doubleSize onPress={() => console.log("0")}/>
        <CalculatorButton
          label="."
          onPress={() => console.log(".")}
        />
        <CalculatorButton 
        label="="
        color={Colors.orange}
        onPress={() => console.log("=")} />
      </View>

      
    </View>
  );
};

export default CalculatorApp;
