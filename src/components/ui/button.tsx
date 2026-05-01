import { cloneElement, forwardRef, isValidElement, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  size?: "icon" | "sm" | "default";
  variant?: "ghost" | "outline" | "default";
  className?: string;
  children?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild, className = "", children, ...props }, ref) => {
    const contentClassName = className.trim();

    if (asChild && isValidElement(children)) {
      const child = children as ReactElement;
      const childClassName = (child.props as { className?: string }).className;

      return cloneElement(child, {
        ...props,
        onClick: props.onClick,
        className: [contentClassName, childClassName].filter(Boolean).join(" "),
      } as any);
    }

    return (
      <button ref={ref} className={contentClassName} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
