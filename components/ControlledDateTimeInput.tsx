import { format } from "date-fns";
import { useEffect, useState } from "react";
import { Control, FieldValues, Path, useController } from "react-hook-form";
import { Pressable, Text, TextInput, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { tv } from "tailwind-variants";

type DateTimeInputProps<TFormValues extends FieldValues> = {
  control: Control<TFormValues>;
  initialDate?: Date;
  name: Path<TFormValues>;
  placeholder?: string;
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
export function ControlledDateTimeInput<TFormValues extends FieldValues>({
  control,
  name,
  placeholder,
  initialDate,
}: DateTimeInputProps<TFormValues>) {
  const { field, fieldState } = useController<TFormValues>({
    name,
    control,
  });
  const { error } = fieldState;
  const { onChange, onBlur, value } = field;
  const [formattedValue, setFormattedValue] = useState("");

  useEffect(() => {
    if (value) {
      try {
        const date = new Date(value);
        if (!isNaN(date.getTime())) {
          setFormattedValue(format(date, "MMM d, yyyy 'at' h:mm a"));
        } else {
          setFormattedValue("");
        }
      } catch {
        setFormattedValue("");
      }
    } else {
      setFormattedValue("");
    }
  }, [value]);

  const handleConfirm = (date: Date) => {
    onChange(date);
    setIsModalVisible(false);
    setTimeout(() => {
      onBlur();
    }, 100);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setTimeout(() => {
      onBlur();
    }, 100);
  };
  const [isModalVisible, setIsModalVisible] = useState(false);
  return (
    <View>
      <Pressable
        onPress={() => {
          setIsModalVisible(true);
        }}
      >
        <TextInput
          className={textStyle({
            error: !!error,
          })}
          value={formattedValue}
          editable={false}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
        />
      </Pressable>

      {error && (
        <Text className="ml-1 mt-1 text-xs text-red-500">{error.message}</Text>
      )}

      <DateTimePickerModal
        isVisible={isModalVisible}
        mode="datetime"
        date={initialDate}
        minimumDate={new Date()}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </View>
  );
}
