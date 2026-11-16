export type InteractionEventType =
  | "click"
  | "focus"
  | "change"
  | "input"
  | "submit"
  | "dialog-open"
  | "dialog-close";

export interface LoggedInteraction {
  id: string;
  timestamp: string;
  timeMs: number;
  type: InteractionEventType;
  element: string;
  label: string;
  value?: string;
  details?: Record<string, unknown>;
}

type Listener = (event: LoggedInteraction) => void;

class InteractionLoggerService {
  private listeners = new Set<Listener>();
  private logs: LoggedInteraction[] = [];
  private isInitialized = false;

  public init() {
    if (this.isInitialized || typeof window === "undefined") return;
    this.isInitialized = true;

    // Capture Clicks
    window.addEventListener(
      "click",
      (e) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        // Skip clicking inside the logger HUD itself to avoid loop clutter
        if (target.closest("[data-logger-hud]")) return;

        const interactiveEl = target.closest(
          "button, a, input, select, textarea, [role='button'], [role='tab'], [role='switch'], [data-part]"
        ) as HTMLElement | null;

        const el = interactiveEl || target;
        const label = this.getElementLabel(el);
        const elementType = el.tagName.toLowerCase();

        this.log({
          type: "click",
          element: elementType,
          label: label || elementType,
          details: {
            id: el.id || undefined,
            className: el.className ? String(el.className).slice(0, 50) : undefined,
            role: el.getAttribute("role") || undefined,
          },
        });
      },
      true
    );

    // Capture Focus
    window.addEventListener(
      "focusin",
      (e) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;
        if (target.closest("[data-logger-hud]")) return;

        const formEl = target.closest("input, select, textarea, button") as HTMLElement | null;
        if (!formEl) return;

        const label = this.getElementLabel(formEl);
        this.log({
          type: "focus",
          element: formEl.tagName.toLowerCase(),
          label: label || formEl.tagName.toLowerCase(),
          details: {
            name: formEl.getAttribute("name") || undefined,
            id: formEl.id || undefined,
            placeholder: formEl.getAttribute("placeholder") || undefined,
          },
        });
      },
      true
    );

    // Capture Change
    window.addEventListener(
      "change",
      (e) => {
        const target = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
        if (!target) return;
        if (target.closest("[data-logger-hud]")) return;

        const label = this.getElementLabel(target);
        let val = target.value;
        if (target.type === "checkbox") {
          val = String((target as HTMLInputElement).checked);
        }

        this.log({
          type: "change",
          element: target.tagName.toLowerCase(),
          label: label || target.tagName.toLowerCase(),
          value: val,
          details: {
            name: target.getAttribute("name") || undefined,
            id: target.id || undefined,
            type: target.type || undefined,
          },
        });
      },
      true
    );

    // Capture Submit
    window.addEventListener(
      "submit",
      (e) => {
        const target = e.target as HTMLFormElement | null;
        if (!target) return;
        if (target.closest("[data-logger-hud]")) return;

        const formName = target.getAttribute("name") || target.id || "form";
        const formData = new FormData(target);
        const values: Record<string, unknown> = {};
        formData.forEach((v, k) => {
          values[k] = v;
        });

        this.log({
          type: "submit",
          element: "form",
          label: `Submit ${formName}`,
          details: values,
        });
      },
      true
    );
  }

  private getElementLabel(el: HTMLElement): string {
    const ariaLabel = el.getAttribute("aria-label");
    if (ariaLabel) return ariaLabel;

    const name = el.getAttribute("name");
    if (name) return name;

    const placeholder = el.getAttribute("placeholder");
    if (placeholder) return `"${placeholder}"`;

    if (el.id) {
      const labelEl = document.querySelector(`label[for="${el.id}"]`);
      if (labelEl && labelEl.textContent) {
        return labelEl.textContent.trim();
      }
    }

    const text = el.textContent?.trim();
    if (text && text.length > 0 && text.length <= 40) {
      return text;
    }

    return el.id || el.tagName.toLowerCase();
  }

  public log(item: Omit<LoggedInteraction, "id" | "timestamp" | "timeMs">) {
    const now = new Date();
    const timestamp = now.toTimeString().split(" ")[0] + "." + String(now.getMilliseconds()).padStart(3, "0");
    const entry: LoggedInteraction = {
      ...item,
      id: Math.random().toString(36).substring(2, 9),
      timestamp,
      timeMs: now.getTime(),
    };

    this.logs.unshift(entry);
    if (this.logs.length > 100) this.logs.pop();

    // Log to DevTools Console with rich styling
    const colorMap: Record<InteractionEventType, string> = {
      click: "#2563eb",
      focus: "#7c3aed",
      change: "#d97706",
      input: "#059669",
      submit: "#dc2626",
      "dialog-open": "#0891b2",
      "dialog-close": "#4b5563",
    };

    console.log(
      `%c[EVENT LOGGER] %c${entry.type.toUpperCase()}%c: ${entry.label}`,
      "color: #888; font-weight: normal;",
      `color: ${colorMap[entry.type] || "#333"}; font-weight: bold; background: #f3f4f6; padding: 1px 4px; border-radius: 3px;`,
      "font-weight: 600; color: #111;",
      {
        element: entry.element,
        value: entry.value,
        details: entry.details,
      }
    );

    this.listeners.forEach((listener) => listener(entry));
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public getLogs(): LoggedInteraction[] {
    return [...this.logs];
  }

  public clear() {
    this.logs = [];
    this.listeners.forEach((listener) =>
      listener({
        id: "cleared",
        timestamp: new Date().toTimeString().split(" ")[0],
        timeMs: Date.now(),
        type: "click",
        element: "logger",
        label: "Logs cleared",
      })
    );
  }
}

export const interactionLogger = new InteractionLoggerService();
