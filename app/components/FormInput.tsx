import { Image, StyleSheet, Text, View } from "react-native";
import { UTILITY_ICONS } from "../icons/utilityicons";

export default function FormInput({ label,type,label1, value,chev }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <View style={{flexDirection: 'row',alignItems: 'center'}}>
      <Text style={styles.label1}>{type?label1:value}</Text>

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
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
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
    marginBottom: 6,
  },
  label1: {
    color: "#1C1E22",
    fontSize: 16,
  },
});
