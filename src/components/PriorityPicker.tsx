import { useTheme } from "@/hooks/useTheme"
import { Priority } from "@/types/flows"
import { colorWithOpacity } from "@/utils/colors"
import Ionicons from "@expo/vector-icons/Ionicons"
import { StyleSheet, View } from "react-native"
import { Dropdown } from "react-native-element-dropdown"

const Priorities = {
  low: { label: "Low", id: 1, color: "#4FDD4F" },
  medium: { label: "Medium", id: 2, color: "#FFD700" },
  high: { label: "High", id: 3, color: "#FF4500" },
}

export type PriorityPickerProps = {
  value?: Priority
  onChange: (value: Priority) => void
}

export function PriorityPicker({ value, onChange }: PriorityPickerProps) {
  const theme = useTheme()

  return (
    <View>
      <Dropdown
        value={value}
        onChange={onChange}
        data={Object.values(Priorities)}
        labelField="label"
        valueField="id"
        placeholder="Select priority"
        containerStyle={{
          borderRadius: 8,
          backgroundColor: theme.input.background,
          borderColor: theme.input.border,
          overflow: "hidden",
        }}
        style={[
          styles.dropdown,
          {
            backgroundColor: theme.input.background,
          },
        ]}
        selectedTextStyle={{
          color: theme.input.text,
          marginLeft: 8,
        }}
        activeColor={colorWithOpacity(theme.primary, 0.2)}
        placeholderStyle={{
          color: theme.input.placeholder,
          marginLeft: 8,
        }}
        renderLeftIcon={() => (
          <Ionicons
            name="flag"
            size={20}
            color={value?.color ?? theme.input.placeholder}
          />
        )}
        iconStyle={styles.icon}
        itemTextStyle={{
          color: theme.input.text,
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  dropdown: {
    borderRadius: 8,
    padding: 12,
  },
  icon: {
    marginRight: 8,
  },
})
