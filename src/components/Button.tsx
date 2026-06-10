import {
    JSX,
    ButtonHTMLAttributes,
    InputHTMLAttributes,
    ReactNode,
} from "react";
import { cn } from "@/lib";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: ButtonVariant;
    asLabel?: boolean;
    disabled?: boolean;
    inputProps?: InputHTMLAttributes<HTMLInputElement>;
}

/**
 * A reusable Button component that can be rendered as either a button or a label (for different input types).
 *
 * Note: The props extend from the standard HTML button attributes,
 * so you can use any valid button attributes (like onClick, type, etc.) when using this component.
 *
 * @export
 * @param {ButtonProps} asLabel - If true, renders the component as a label with an associated hidden input. Otherwise, renders as a standard button.
 * @param {ButtonProps} inputProps - Props to be passed to the hidden input when `asLabel` is true.
 * @param {ButtonProps} variant - The visual style of the button, either "primary" or "secondary".
 * @param {ButtonProps} className - Additional CSS classes to apply to the button.
 * @param {ButtonProps} disabled - If true, disables the button and applies disabled styles.
 * @param {ButtonProps} children - The content to be displayed inside the button.
 * @returns {JSX.Element} The rendered Button component.
 *
 * @example This button is rendered as a standard button:
 * <Button variant="primary" onClick={handleClick}>
 *   Click Me
 * </Button>
 *
 * @example This button is rendered as a label with an associated hidden input:
 * <Button asLabel variant="primary" inputProps={{ type: "file", accept: ".pdf" }}>
 *   Upload PDF
 * </Button>
 */
export function Button({
    asLabel = false,
    inputProps,
    variant = "primary",
    className,
    disabled = false,
    children,
    ...buttonProps
}: ButtonProps): JSX.Element {
    const buttonClasses = cn(
        "px-8 py-4 text-3xl transition",
        "rounded-xl border-2 border-[var(--highlight)]",
        "hover:cursor-pointer",
        disabled &&
            "hover:cursor-not-allowed opacity-60",
        variant === "primary" &&
            "bg-[var(--highlight)] text-[var(--text)] hover:opacity-90",
        variant === "secondary" &&
            "bg-transparent text-[var(--text)] hover:bg-white",
        className,
    );

    if (asLabel) {
        return (
            <label className={buttonClasses}>
                {children}

                <input {...inputProps} className="hidden" disabled={disabled} />
            </label>
        );
    }

    return (
        <button {...buttonProps} className={buttonClasses} disabled={disabled}>
            {children}
        </button>
    );
}
