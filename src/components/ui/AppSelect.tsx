import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

export type AppSelectOption = {
  value: string;
  label: string;
};

type AppSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: AppSelectOption[];
  label: string;
  className?: string;
  triggerClassName?: string;
  disabled?: boolean;
  name?: string;
  required?: boolean;
  id?: string;
};

const defaultTriggerClass =
  "flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-[#E1EAF6] bg-white px-3 text-left font-inter text-sm font-semibold text-[#102B50] outline-none transition hover:border-[#2878D8]/40 focus-visible:border-[#2878D8] focus-visible:ring-4 focus-visible:ring-[#2878D8]/10 disabled:cursor-not-allowed disabled:opacity-60";

/** Custom list menu used by every project dropdown. */
export function AppSelect({
  value,
  onChange,
  options,
  label,
  className = "",
  triggerClassName = defaultTriggerClass,
  disabled = false,
  name,
  required = false,
  id,
}: AppSelectProps) {
  const generatedId = useId();
  const listId = `${id ?? generatedId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<{ top: number; left: number; width: number; maxHeight: number; dropUp: boolean } | null>(null);
  const selected = options.find((option) => option.value === value);
  const selectedLabel = selected?.label ?? options[0]?.label ?? "Select";

  const placeMenu = () => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUp = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(140, Math.min(280, openUp ? spaceAbove : spaceBelow));
    setMenuStyle({
      top: openUp ? rect.top - 8 : rect.bottom + 8,
      left: rect.left,
      width: Math.max(rect.width, 180),
      maxHeight,
      dropUp: openUp,
    });
  };

  useEffect(() => {
    if (!open) return;
    placeMenu();
    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (rootRef.current?.contains(target)) return;
      if (target instanceof Element && target.closest(`[data-app-select="${listId}"]`)) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onReflow = () => placeMenu();
    document.addEventListener("pointerdown", closeOnOutside);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onReflow);
    window.addEventListener("scroll", onReflow, true);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onReflow);
      window.removeEventListener("scroll", onReflow, true);
    };
  }, [open, listId]);

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const menu = open && menuStyle
    ? createPortal(
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          data-app-select={listId}
          style={{
            position: "fixed",
            top: menuStyle.dropUp ? undefined : menuStyle.top,
            bottom: menuStyle.dropUp ? window.innerHeight - menuStyle.top : undefined,
            left: menuStyle.left,
            width: menuStyle.width,
            maxHeight: menuStyle.maxHeight,
            zIndex: 90,
          }}
          className="overflow-y-auto overscroll-contain rounded-xl border border-[#E1EAF6] bg-white p-1.5 shadow-[0_18px_48px_rgba(16,43,80,0.16)]"
        >
          {options.map((option) => {
            const active = option.value === value;
            return (
              <li key={`${option.value}-${option.label}`} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => choose(option.value)}
                  className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 text-left font-inter text-sm transition ${
                    active
                      ? "bg-[#EAF2FF] font-semibold text-[#102B50]"
                      : "text-[#344968] hover:bg-[#F7FAFF] hover:text-[#102B50]"
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {active && <Check size={15} className="shrink-0 text-[#2878D8]" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>,
        document.body,
      )
    : null;

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className}`}>
      {name ? (
        <input tabIndex={-1} aria-hidden="true" className="sr-only" name={name} value={value} required={required} onChange={() => undefined} />
      ) : null}
      <button
        ref={buttonRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-required={required || undefined}
        onClick={() => {
          if (disabled) return;
          setOpen((current) => !current);
        }}
        className={triggerClassName}
      >
        <span className={`truncate ${selected ? "" : "font-medium text-[#94A3B8]"}`}>{selectedLabel}</span>
        <ChevronDown size={16} aria-hidden="true" className={`shrink-0 text-[#2878D8] transition ${open ? "rotate-180" : ""}`} />
      </button>
      {menu}
    </div>
  );
}

export function optionsFromNodes(children: ReactNode): AppSelectOption[] {
  const options: AppSelectOption[] = [];
  const visit = (node: ReactNode) => {
    if (node == null || typeof node === "boolean") return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (typeof node === "string" || typeof node === "number") return;
    if (typeof node === "object" && "props" in node) {
      const element = node as { type?: unknown; props?: { value?: string | number; children?: ReactNode } };
      if (element.type === "option") {
        const label = typeof element.props?.children === "string" || typeof element.props?.children === "number"
          ? String(element.props.children)
          : String(element.props?.value ?? "");
        options.push({ value: String(element.props?.value ?? ""), label });
      } else {
        visit(element.props?.children);
      }
    }
  };
  visit(children);
  return options;
}
