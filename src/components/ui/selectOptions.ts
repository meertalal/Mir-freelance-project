import type { ReactNode } from "react";
import type { AppSelectOption } from "./AppSelect";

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
