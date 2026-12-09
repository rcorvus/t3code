import { AndroidAnchoredMenu } from "../../components/ui/AndroidAnchoredMenu.android";
import { IconButton } from "../../components/ui/IconButton";
import type { RegisteredServerActionsMenuProps } from "./RegisteredServerActionsMenu.types";

// Clerk hosts this page in a Compose view below its own top bar, so React Native's
// layout places the row higher than it is drawn. An RN Pressable measures that layout
// and cancels the press as soon as the finger moves, so the trigger is a native
// button, which owns its own touch handling.
export function RegisteredServerActionsMenu(props: RegisteredServerActionsMenuProps) {
  return (
    <AndroidAnchoredMenu actions={props.actions} onPressAction={props.onPressAction}>
      {(open) => (
        <IconButton
          accessibilityLabel={props.accessibilityLabel}
          disabled={props.disabled}
          icon="ellipsis"
          tintColorClassName="accent-clerk-foreground-muted"
          onPress={open}
        />
      )}
    </AndroidAnchoredMenu>
  );
}
