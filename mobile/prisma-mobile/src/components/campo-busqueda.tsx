import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, TextInput } from "react-native";

interface CampoBusquedaProps {
  placeholder: string;
  valor: string;
  onChangeText: (texto: string) => void;
}

export function CampoBusqueda({
  placeholder,
  valor,
  onChangeText,
}: CampoBusquedaProps) {
  const theme = useTheme();
  return (
    <TextInput
      style={[
        styles.input,
        {
          backgroundColor: theme.backgroundElement,
          borderColor: theme.border,
          color: theme.text,
        },
      ]}
      placeholder={placeholder}
      placeholderTextColor={theme.textSecondary}
      value={valor}
      onChangeText={onChangeText}
      autoCapitalize="none"
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: 15,
    marginBottom: Spacing.four,
  },
});
