import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { UTILITY_ICONS } from "../icons/utilityicons";

export default function RowSelector({ label, value, onpress,chev }: any) {
  return (
    <TouchableOpacity onPress={onpress} style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {value && <Text style={styles.value}>{value}</Text>}
{
  chev ?
  <Image
          style={{
            width: 14,
            height: 14,
            resizeMode: "contain",
            marginLeft: 4,
          }}
          source={UTILITY_ICONS.chevron}
        />
  : null
}
        
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1,
    alignItems: "center",
  },
  label: {
    color: "#636A79",
    fontSize: 16,
  },
  value: {
    color: "#1C1E22",
    fontSize: 16,
  },
});
