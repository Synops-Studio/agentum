import { cn } from "cn";
import { Menu, type MenuProps } from "glisse";

const menuSurfaceClassName =
  "[&_.lg-menu-surface]:![--lg-glass:var(--composer-bg)]";

export function ConversationMenu(props: MenuProps) {
  return (
    <Menu
      {...props}
      className={cn(menuSurfaceClassName, props.className)}
    />
  );
}
