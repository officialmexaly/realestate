import { useEffect } from 'react';
type KeyHandler = (e: KeyboardEvent) => void;
interface ShortcutConfig {
  key: string;
  meta?: boolean; // Command/Ctrl
  shift?: boolean;
  alt?: boolean;
  action: () => void;
}
export function useKeyboardShortcuts(shortcuts: ShortcutConfig[]) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      shortcuts.forEach(shortcut => {
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase();
        const metaMatch = shortcut.meta ? e.metaKey || e.ctrlKey : true;
        const shiftMatch = shortcut.shift ? e.shiftKey : true;
        const altMatch = shortcut.alt ? e.altKey : true;

        // If specific modifiers are NOT required, we should check they aren't pressed
        // unless we want loose matching. For strict matching:
        const metaPressed = e.metaKey || e.ctrlKey;
        const shiftPressed = e.shiftKey;
        const altPressed = e.altKey;
        const strictMeta = shortcut.meta ? metaPressed : !metaPressed;
        const strictShift = shortcut.shift ? shiftPressed : !shiftPressed;
        const strictAlt = shortcut.alt ? altPressed : !altPressed;
        if (keyMatch && strictMeta && strictShift && strictAlt) {
          e.preventDefault();
          shortcut.action();
        }
      });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}