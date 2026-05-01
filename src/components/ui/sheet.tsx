import { cloneElement, createContext, isValidElement, useContext, type HTMLAttributes, type MouseEvent, type ReactElement, type ReactNode } from "react";

interface SheetContextValue {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const SheetContext = createContext<SheetContextValue | null>(null);

interface SheetProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

export function Sheet({ open, onOpenChange, children }: SheetProps) {
  return (
    <SheetContext.Provider value={{ open, onOpenChange }}>
      {children}
    </SheetContext.Provider>
  );
}

interface SheetTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children: ReactNode;
}

export function SheetTrigger({ asChild, children, onClick, ...props }: SheetTriggerProps) {
  const context = useContext(SheetContext);
  if (!context) return null;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    context.onOpenChange?.(!context.open);
  };

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement;
    const childClassName = (child.props as { className?: string }).className;

    return cloneElement(child, {
      ...props,
      onClick: handleClick,
      className: [props.className ?? "", childClassName ?? ""].filter(Boolean).join(" " ),
    } as any);
  }

  return <button type="button" {...props} onClick={handleClick} />;
}

interface SheetContentProps extends HTMLAttributes<HTMLDivElement> {
  side?: "right" | "left" | "top" | "bottom";
  className?: string;
}

export function SheetContent({ side = "right", className = "", children, ...props }: SheetContentProps) {
  const context = useContext(SheetContext);
  if (!context?.open) return null;

  const sideClass = side === "left" ? "ml-0 mr-auto" : "ml-auto";

  return (
    <div className="fixed inset-0 z-50 flex bg-black/40" onClick={() => context.onOpenChange?.(false)}>
      <div
        className={`${sideClass} h-full overflow-y-auto ${className}`}
        onClick={(event) => event.stopPropagation()}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}
