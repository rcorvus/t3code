import type { MenuAction } from "@react-native-menu/menu";

export interface RegisteredServerActionsMenuProps {
  readonly actions: readonly MenuAction[];
  readonly accessibilityLabel: string;
  readonly disabled: boolean;
  readonly onPressAction: () => void;
}
