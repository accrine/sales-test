import { Control, FieldValues, Path, useController } from "react-hook-form";
import { Text, TextInput, TextInputProps, View } from "react-native";
import { tv } from "tailwind-variants";

type InputProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  name: Path<TFormValues>;
} & Omit<TextInputProps, "value" | "onChange" | "defaultValue" | "onBlur">;

const textStyle = tv({
  base: "rounded-lg border px-4 py-3 text-base",
  variants: {
    error: {
      true: "border-red-500 bg-red-50",
      false: "border-gray-300",
    },
  },
});
export function ControlledTextInput<TFormValues extends FieldValues>({
  control,
  name,
  ...textInputProps
}: InputProps<TFormValues>) {
  const { field, fieldState } = useController<TFormValues>({
    name,
    control,
  });
  const { error } = fieldState;
  const { onChange, onBlur, value } = field;
  return (
    <View>
      <TextInput
        className={textStyle({
          error: !!error,
        })}
        value={value}
        onChangeText={onChange}
        onBlur={onBlur}
        placeholderTextColor="#9CA3AF"
        {...textInputProps}
      />
      {error && (
        <Text className="ml-1 mt-1 text-xs text-red-500">{error.message}</Text>
      )}
    </View>
  );
}
