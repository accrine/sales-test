import { Picker } from "@react-native-picker/picker";
import { useRef } from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";
import { tv } from "tailwind-variants";

type PickerOption = {
  label: string;
  value: string;
};

type PickerInputProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  name: Path<TFormValues>;
  placeholder?: string;
  values: Array<PickerOption>;
};

const textStyle = tv({
  base: "rounded-lg border px-4 py-3 text-base",
  variants: {
    error: {
      true: "border-red-500 bg-red-50",
      false: "border-gray-300",
    },
  },
});
export function ControlledPickerInput<TFormValues extends FieldValues>({
  control,
  name,
  values,
  placeholder,
}: PickerInputProps<TFormValues>) {
  const { field, fieldState } = useController<TFormValues>({
    name,
    control,
  });
  const { error } = fieldState;
  const { onChange, onBlur, value } = field;

  const pickerRef = useRef<Picker<any>>(null);

  function open() {
    pickerRef.current?.focus();
  }

  return (
    <View>
      <Pressable onPress={open}>
        <TextInput
          className={textStyle({
            error: !!error,
          })}
          value={value}
          editable={false}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
        />
      </Pressable>

      {error && (
        <Text className="ml-1 mt-1 text-xs text-red-500">{error.message}</Text>
      )}

      <Picker
        ref={pickerRef}
        mode="dialog"
        style={{ display: "none" }}
        selectedValue={value}
        onValueChange={(itemValue, _) => {
          onChange(itemValue);
          onBlur();
        }}
      >
        {values.map(({ label, value }, index) => (
          <Picker.Item key={index} label={label} value={value} />
        ))}
      </Picker>
    </View>
  );
}
