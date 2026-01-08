import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View
} from "react-native";
// import AppDropdownModal from "./components/AppDropdownModal";
import { AppPickerModal } from "./components/AppDropdownModal";
import DeleteButton from "./components/DeleteButton";
import FormInput from "./components/FormInput";
import RowSelector from "./components/RowSelector";
import { AmountPickerModal } from "./features/editSubscription/AmountPickerModal";
import { CategoryPickerModal } from "./features/editSubscription/CategoryPickerModal";
import { DatePickerModal } from "./features/editSubscription/DatePickerModal";
import { DeleteConfirmModal } from "./features/editSubscription/DeleteConfirmModal";
import { useEditSubscriptionViewModel } from "./features/editSubscription/EditSubscription.viewmodel";
import { FrequencyPickerModal } from "./features/editSubscription/FrequencyPickerModal";
import { APP_ICONS } from "./icons/appicons";
import { UTILITY_ICONS } from "./icons/utilityicons";
import { colors } from "./theme/colors";

export default function EditSubscriptionScreen() {
  const [active, setActive] = useState(true);
  const [appModal, setAppModal] = useState(true);
  const [state, dispatch] = useEditSubscriptionViewModel();

  const [showAppPicker, setShowAppPicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showAmount, setShowAmount] = useState(false);
  const [showFrequency, setShowFrequency] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.appCard}>
            <View style={styles.appIcon}>
              {state.app && APP_ICONS[state.app] ? (
                <Image
                  source={APP_ICONS[state.app]}
                  style={styles.appImage}
                />
              ) : (
                <Image
                  source={UTILITY_ICONS.chooseapp}
                  style={styles.chooseAppImage}
                />
              )}
            </View>


            <View>
              <Text style={styles.appName1}>{state.app}</Text>
              <Text style={styles.appPrice}>
                ${state.amount.toFixed(2)}
              </Text>
            </View>
          </View>

      <View style={styles.card}>
        <TouchableOpacity onPress={() => setShowAppPicker(true)}>
          <FormInput chev={true} label="App" value={state.app ?? "Select"} />
        </TouchableOpacity>

        <View style={styles.divider} />
        <TouchableOpacity onPress={() => setShowAmount(true)}>

        <FormInput label="Amount" value={`$${state.amount.toFixed(2)}`}  />
        </TouchableOpacity>

        <View style={styles.divider} />


        <RowSelector chev={true}  onpress={() => setShowCategoryPicker(true)} label="Category" value={state.category} />

      </View>

      <View style={styles.card}>


        <RowSelector chev={true}  onpress={() => setShowDatePicker(true)} label="Start Date" value="Apr 12, 2023" />

        <View style={styles.divider} />


        <RowSelector chev={true}  onpress={() => setShowFrequency(true)} label="Frequency" value="Monthly" />

        <View style={styles.divider} />

        
        <RowSelector label="Remind Me" value="2 days before" />

        <View style={styles.divider} />

        <View style={styles.switchRow}>
          <RowSelector label="Active" />
          <Switch value={active} onValueChange={setActive} />
        </View>
      </View>

      <DeleteButton />
      {/*  MODALS */}
      <AppPickerModal
        visible={showAppPicker}
        selected={state.app}
        onClose={() => setShowAppPicker(false)}
        onSelect={(app) => dispatch({ type: "SET_APP", payload: app })}
      />

      <CategoryPickerModal
        visible={showCategoryPicker}
        selected={state.category}
        onClose={() => setShowCategoryPicker(false)}
        onSelect={(category) =>
          dispatch({ type: "SET_CATEGORY", payload: category })
        }
      />

      <AmountPickerModal
        visible={showAmount}
        value={state.amount}
        onClose={() => setShowAmount(false)}
        onChange={(v) => dispatch({ type: "SET_AMOUNT", payload: v })}
      />

      <FrequencyPickerModal
        visible={showFrequency}
        value={state.frequency}
        onClose={() => setShowFrequency(false)}
        onSelect={(v) => dispatch({ type: "SET_FREQUENCY", payload: v })}
      />

      <DatePickerModal
        visible={showDatePicker}
        value={state.startDate}
        onClose={() => setShowDatePicker(false)}
        onChange={(date) => dispatch({ type: "SET_DATE", payload: date })}
      />

      <DeleteConfirmModal
        visible={showDelete}
        onCancel={() => setShowDelete(false)}
        onDelete={() => {
          setShowDelete(false);
          dispatch({ type: "RESET" });
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  appIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,

    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  appIconText: {
    color: "#E50914",
    fontSize: 24,
    fontWeight: "700",
  },
  container: {
    backgroundColor: "#F8F8F8",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  appImage: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F1F1F1",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E6E8EB",
    marginVertical: 6,
  },
  appName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1C1E22",
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    color: "#636A79",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chooseAppImage: {
    width: 22,
    height: 22,
    resizeMode: "contain",

  },
  appCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  appName1: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  appPrice: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
