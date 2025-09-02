import { PriorityPicker } from "@/components/PriorityPicker"
import { ThemedButton } from "@/components/ThemedButton"
import { ThemedText } from "@/components/ThemedText"
import { ThemedTextInput } from "@/components/ThemedTextInput"
import { FlowItem } from "@/db/schema"
import { useTheme } from "@/hooks/useTheme"
import { Priority } from "@/types/flows"
import Ionicons from "@expo/vector-icons/Ionicons"
import { useMemo, useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { ScrollView } from "react-native-gesture-handler"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export type FlowItemFormProps = {
  flowId: number
  onSubmit: (values: FlowItem) => void
  onClose?: () => void
}

const initialValues = {
  title: "",
  description: "",
  priority: 1,
}

export function FlowItemForm({ flowId, onSubmit, onClose }: FlowItemFormProps) {
  const theme = useTheme()
  const insets = useSafeAreaInsets()
  const [priority, setPriority] = useState<Priority>()
  const [form, setForm] = useState<FlowItem>({
    ...initialValues,
    flowId,
    priority: priority?.id ?? 1,
  })

  const isValid = useMemo(() => {
    return form.title.length > 0 && form.description.length > 0
  }, [form])

  const handleSubmit = () => {
    if (!isValid) return
    onSubmit(form)
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.formTitle}>
          Add New Task
        </ThemedText>

        <Pressable onPress={onClose}>
          {({ pressed }) => (
            <Ionicons
              name="close-circle-outline"
              style={{ opacity: pressed ? 0.5 : 1 }}
              color={theme.text}
              size={24}
            />
          )}
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.inputContainer}>
          <ThemedTextInput
            value={form.title}
            onChangeText={(text) => setForm({ ...form, title: text })}
            placeholder="Task name"
          />
          <ThemedTextInput
            value={form.description}
            onChangeText={(text) => setForm({ ...form, description: text })}
            multiline
            numberOfLines={3}
            placeholder="Task description"
          />
          <PriorityPicker value={priority} onChange={setPriority} />
        </View>
      </ScrollView>

      <View style={{ paddingHorizontal: 16, paddingBottom: insets.bottom }}>
        <ThemedButton disabled={!isValid} onPress={handleSubmit}>
          <ThemedText
            style={{
              color: "#000",
              fontSize: 16,
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            Save
          </ThemedText>
        </ThemedButton>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  inputContainer: {
    flex: 1,
    gap: 8,
    paddingHorizontal: 16,
  },
  formTitle: {
    textAlign: "center",
    paddingVertical: 16,
  },
  submitButton: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  submitButtonText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
})
