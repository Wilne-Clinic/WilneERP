"use client";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};

// src/lib/utils.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/lib/dt.ts
var transformToUTCDate = (localDate) => new Date(Date.UTC(
  localDate.getFullYear(),
  localDate.getMonth(),
  localDate.getDate(),
  0,
  0,
  0,
  0
));
var toUTCDateString = (d) => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
var toLocalDate = (at, timezoneOffsetHours) => new Date(at.getTime() + timezoneOffsetHours * 3600 * 1e3);
var reduceTimeIntervals = (intervals) => {
  var _a;
  const reduced = intervals.msIntervals.reduce((result, ms) => {
    const lastInterval = result[result.length - 1];
    const nextIntervalStart = new Date(lastInterval.start.getTime() + ms);
    lastInterval.end = nextIntervalStart;
    result.push({
      start: nextIntervalStart,
      isActive: !lastInterval.isActive
    });
    return result;
  }, [{ start: intervals.start, isActive: (_a = intervals.isActive) != null ? _a : true }]);
  if (intervals.end) {
    const lastInterval = reduced[reduced.length - 1];
    lastInterval.end = intervals.end;
  }
  return reduced;
};
var getActiveDuration = (timeIntervals, now = /* @__PURE__ */ new Date()) => {
  const segments = reduceTimeIntervals(timeIntervals);
  return segments.reduce((total, segment) => {
    var _a;
    if (!segment.isActive) return total;
    const end = (_a = segment.end) != null ? _a : now;
    return total + Math.max(0, end.getTime() - segment.start.getTime());
  }, 0);
};
var formatDuration = (ms, withSeconds = true) => {
  if (ms <= 0) return withSeconds ? "0s" : "0m";
  const totalSeconds = Math.floor(ms / 1e3);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds % 3600 / 60);
  const seconds = totalSeconds % 60;
  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (hours > 0 || minutes > 0) parts.push(`${minutes}m`);
  if (withSeconds || parts.length === 0) parts.push(`${seconds}s`);
  return parts.join(" ");
};
var formatClock = (ms) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1e3));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds % 3600 / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => value.toString().padStart(2, "0")).join(":");
};

// src/ui/button.tsx
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-xs/relaxed font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline: "border-border hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:bg-input/30",
        secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-7 gap-1 px-2 text-xs/relaxed has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        xs: "h-5 gap-1 rounded-sm px-2 text-[0.625rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-2.5",
        sm: "h-6 gap-1 px-2 text-xs/relaxed has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        lg: "h-8 gap-1 px-2.5 text-xs/relaxed has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-4",
        icon: "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-xs": "size-5 rounded-sm [&_svg:not([class*='size-'])]:size-2.5",
        "icon-sm": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-lg": "size-8 [&_svg:not([class*='size-'])]:size-4"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button(_a) {
  var _b = _a, {
    className,
    variant = "default",
    size = "default"
  } = _b, props = __objRest(_b, [
    "className",
    "variant",
    "size"
  ]);
  return /* @__PURE__ */ jsx(
    ButtonPrimitive,
    __spreadValues({
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className }))
    }, props)
  );
}

// src/ui/calendar.tsx
import * as React from "react";
import {
  DayPicker,
  getDefaultClassNames
} from "@daypicker/react";
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from "lucide-react";
import { jsx as jsx2 } from "react/jsx-runtime";
function Calendar(_a) {
  var _b = _a, {
    className,
    classNames,
    showOutsideDays = true,
    captionLayout = "label",
    buttonVariant = "ghost",
    locale,
    formatters,
    components
  } = _b, props = __objRest(_b, [
    "className",
    "classNames",
    "showOutsideDays",
    "captionLayout",
    "buttonVariant",
    "locale",
    "formatters",
    "components"
  ]);
  const defaultClassNames = getDefaultClassNames();
  return /* @__PURE__ */ jsx2(
    DayPicker,
    __spreadValues({
      showOutsideDays,
      className: cn(
        "group/calendar bg-background p-3 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(6)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      ),
      captionLayout,
      locale,
      formatters: __spreadValues({
        formatMonthDropdown: (date) => date.toLocaleString(locale == null ? void 0 : locale.code, { month: "short" })
      }, formatters),
      classNames: __spreadValues({
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-(--cell-radius)",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-popover opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label" ? "text-sm" : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-2 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)",
          props.showWeekNumber ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)" : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)",
          defaultClassNames.day
        ),
        range_start: cn(
          "relative isolate z-0 rounded-l-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-muted",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn(
          "relative isolate z-0 rounded-r-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-muted",
          defaultClassNames.range_end
        ),
        today: cn(
          "rounded-(--cell-radius) bg-muted text-foreground data-[selected=true]:rounded-none",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden)
      }, classNames),
      components: __spreadValues({
        Root: (_a2) => {
          var _b2 = _a2, { className: className2, rootRef } = _b2, props2 = __objRest(_b2, ["className", "rootRef"]);
          return /* @__PURE__ */ jsx2(
            "div",
            __spreadValues({
              "data-slot": "calendar",
              ref: rootRef,
              className: cn(className2)
            }, props2)
          );
        },
        Chevron: (_c) => {
          var _d = _c, { className: className2, orientation } = _d, props2 = __objRest(_d, ["className", "orientation"]);
          if (orientation === "left") {
            return /* @__PURE__ */ jsx2(ChevronLeftIcon, __spreadValues({ className: cn("size-4", className2) }, props2));
          }
          if (orientation === "right") {
            return /* @__PURE__ */ jsx2(ChevronRightIcon, __spreadValues({ className: cn("size-4", className2) }, props2));
          }
          return /* @__PURE__ */ jsx2(ChevronDownIcon, __spreadValues({ className: cn("size-4", className2) }, props2));
        },
        DayButton: (_e) => {
          var props2 = __objRest(_e, []);
          return /* @__PURE__ */ jsx2(CalendarDayButton, __spreadValues({ locale }, props2));
        },
        WeekNumber: (_f) => {
          var _g = _f, { children } = _g, props2 = __objRest(_g, ["children"]);
          return /* @__PURE__ */ jsx2("td", __spreadProps(__spreadValues({}, props2), { children: /* @__PURE__ */ jsx2("div", { className: "flex size-(--cell-size) items-center justify-center text-center", children }) }));
        }
      }, components)
    }, props)
  );
}
function CalendarDayButton(_a) {
  var _b = _a, {
    className,
    day,
    modifiers,
    locale
  } = _b, props = __objRest(_b, [
    "className",
    "day",
    "modifiers",
    "locale"
  ]);
  const defaultClassNames = getDefaultClassNames();
  const ref = React.useRef(null);
  React.useEffect(() => {
    var _a2;
    if (modifiers.focused) (_a2 = ref.current) == null ? void 0 : _a2.focus();
  }, [modifiers.focused]);
  return /* @__PURE__ */ jsx2(
    Button,
    __spreadValues({
      variant: "ghost",
      size: "icon",
      "data-day": day.date.toLocaleDateString(locale == null ? void 0 : locale.code),
      "data-selected-single": modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle,
      "data-range-start": modifiers.range_start,
      "data-range-end": modifiers.range_end,
      "data-range-middle": modifiers.range_middle,
      className: cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-foreground [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )
    }, props)
  );
}

// src/ui/card.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
function Card(_a) {
  var _b = _a, {
    className,
    size = "default"
  } = _b, props = __objRest(_b, [
    "className",
    "size"
  ]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card",
      "data-size": size,
      className: cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-lg bg-card py-(--card-spacing) text-xs/relaxed text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] *:[img:first-child]:rounded-t-lg *:[img:last-child]:rounded-b-lg",
        className
      )
    }, props)
  );
}
function CardHeader(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card-header",
      className: cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-lg px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )
    }, props)
  );
}
function CardTitle(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card-title",
      className: cn("font-heading text-sm font-medium", className)
    }, props)
  );
}
function CardDescription(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card-description",
      className: cn("text-xs/relaxed text-muted-foreground", className)
    }, props)
  );
}
function CardAction(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card-action",
      className: cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )
    }, props)
  );
}
function CardContent(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card-content",
      className: cn("px-(--card-spacing)", className)
    }, props)
  );
}
function CardFooter(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx3(
    "div",
    __spreadValues({
      "data-slot": "card-footer",
      className: cn(
        "flex items-center rounded-b-lg px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
        className
      )
    }, props)
  );
}

// src/ui/dialog.tsx
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import { jsx as jsx4, jsxs } from "react/jsx-runtime";
function Dialog(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx4(DialogPrimitive.Root, __spreadValues({ "data-slot": "dialog" }, props));
}
function DialogTrigger(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx4(DialogPrimitive.Trigger, __spreadValues({ "data-slot": "dialog-trigger" }, props));
}
function DialogPortal(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx4(DialogPrimitive.Portal, __spreadValues({ "data-slot": "dialog-portal" }, props));
}
function DialogClose(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx4(DialogPrimitive.Close, __spreadValues({ "data-slot": "dialog-close" }, props));
}
function DialogOverlay(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4(
    DialogPrimitive.Backdrop,
    __spreadValues({
      "data-slot": "dialog-overlay",
      className: cn(
        "fixed inset-0 isolate z-50 bg-black/80 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )
    }, props)
  );
}
function DialogContent(_a) {
  var _b = _a, {
    className,
    children,
    showCloseButton = true
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "showCloseButton"
  ]);
  return /* @__PURE__ */ jsxs(DialogPortal, { children: [
    /* @__PURE__ */ jsx4(DialogOverlay, {}),
    /* @__PURE__ */ jsxs(
      DialogPrimitive.Popup,
      __spreadProps(__spreadValues({
        "data-slot": "dialog-content",
        className: cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-xs/relaxed text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )
      }, props), {
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxs(
            DialogPrimitive.Close,
            {
              "data-slot": "dialog-close",
              render: /* @__PURE__ */ jsx4(
                Button,
                {
                  variant: "ghost",
                  className: "absolute top-2 right-2",
                  size: "icon-sm"
                }
              ),
              children: [
                /* @__PURE__ */ jsx4(
                  XIcon,
                  {}
                ),
                /* @__PURE__ */ jsx4("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      })
    )
  ] });
}
function DialogHeader(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx4(
    "div",
    __spreadValues({
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-1", className)
    }, props)
  );
}
function DialogFooter(_a) {
  var _b = _a, {
    className,
    showCloseButton = false,
    children
  } = _b, props = __objRest(_b, [
    "className",
    "showCloseButton",
    "children"
  ]);
  return /* @__PURE__ */ jsxs(
    "div",
    __spreadProps(__spreadValues({
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )
    }, props), {
      children: [
        children,
        showCloseButton && /* @__PURE__ */ jsx4(DialogPrimitive.Close, { render: /* @__PURE__ */ jsx4(Button, { variant: "outline" }), children: "Close" })
      ]
    })
  );
}
function DialogTitle(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx4(
    DialogPrimitive.Title,
    __spreadValues({
      "data-slot": "dialog-title",
      className: cn("font-heading text-sm font-medium", className)
    }, props)
  );
}
function DialogDescription(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4(
    DialogPrimitive.Description,
    __spreadValues({
      "data-slot": "dialog-description",
      className: cn(
        "text-xs/relaxed text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )
    }, props)
  );
}

// src/ui/dropdown-menu.tsx
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { ChevronRightIcon as ChevronRightIcon2, CheckIcon } from "lucide-react";
import { jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
function DropdownMenu(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx5(MenuPrimitive.Root, __spreadValues({ "data-slot": "dropdown-menu" }, props));
}
function DropdownMenuPortal(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx5(MenuPrimitive.Portal, __spreadValues({ "data-slot": "dropdown-menu-portal" }, props));
}
function DropdownMenuTrigger(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx5(MenuPrimitive.Trigger, __spreadValues({ "data-slot": "dropdown-menu-trigger" }, props));
}
function DropdownMenuContent(_a) {
  var _b = _a, {
    align = "start",
    alignOffset = 0,
    side = "bottom",
    sideOffset = 4,
    className
  } = _b, props = __objRest(_b, [
    "align",
    "alignOffset",
    "side",
    "sideOffset",
    "className"
  ]);
  return /* @__PURE__ */ jsx5(MenuPrimitive.Portal, { children: /* @__PURE__ */ jsx5(
    MenuPrimitive.Positioner,
    {
      className: "isolate z-50 outline-none",
      align,
      alignOffset,
      side,
      sideOffset,
      children: /* @__PURE__ */ jsx5(
        MenuPrimitive.Popup,
        __spreadValues({
          "data-slot": "dropdown-menu-content",
          className: cn("z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95", className)
        }, props)
      )
    }
  ) });
}
function DropdownMenuGroup(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx5(MenuPrimitive.Group, __spreadValues({ "data-slot": "dropdown-menu-group" }, props));
}
function DropdownMenuLabel(_a) {
  var _b = _a, {
    className,
    inset
  } = _b, props = __objRest(_b, [
    "className",
    "inset"
  ]);
  return /* @__PURE__ */ jsx5(
    MenuPrimitive.GroupLabel,
    __spreadValues({
      "data-slot": "dropdown-menu-label",
      "data-inset": inset,
      className: cn(
        "px-2 py-1.5 text-xs text-muted-foreground data-inset:pl-7.5",
        className
      )
    }, props)
  );
}
function DropdownMenuItem(_a) {
  var _b = _a, {
    className,
    inset,
    variant = "default"
  } = _b, props = __objRest(_b, [
    "className",
    "inset",
    "variant"
  ]);
  return /* @__PURE__ */ jsx5(
    MenuPrimitive.Item,
    __spreadValues({
      "data-slot": "dropdown-menu-item",
      "data-inset": inset,
      "data-variant": variant,
      className: cn(
        "group/dropdown-menu-item relative flex min-h-7 cursor-default items-center gap-2 rounded-md px-2 py-1 text-xs/relaxed outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7.5 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )
    }, props)
  );
}
function DropdownMenuSub(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx5(MenuPrimitive.SubmenuRoot, __spreadValues({ "data-slot": "dropdown-menu-sub" }, props));
}
function DropdownMenuSubTrigger(_a) {
  var _b = _a, {
    className,
    inset,
    children
  } = _b, props = __objRest(_b, [
    "className",
    "inset",
    "children"
  ]);
  return /* @__PURE__ */ jsxs2(
    MenuPrimitive.SubmenuTrigger,
    __spreadProps(__spreadValues({
      "data-slot": "dropdown-menu-sub-trigger",
      "data-inset": inset,
      className: cn(
        "flex min-h-7 cursor-default items-center gap-2 rounded-md px-2 py-1 text-xs outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7.5 data-popup-open:bg-accent data-popup-open:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )
    }, props), {
      children: [
        children,
        /* @__PURE__ */ jsx5(ChevronRightIcon2, { className: "ml-auto" })
      ]
    })
  );
}
function DropdownMenuSubContent(_a) {
  var _b = _a, {
    align = "start",
    alignOffset = -3,
    side = "right",
    sideOffset = 0,
    className
  } = _b, props = __objRest(_b, [
    "align",
    "alignOffset",
    "side",
    "sideOffset",
    "className"
  ]);
  return /* @__PURE__ */ jsx5(
    DropdownMenuContent,
    __spreadValues({
      "data-slot": "dropdown-menu-sub-content",
      className: cn("w-auto min-w-32 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
      align,
      alignOffset,
      side,
      sideOffset
    }, props)
  );
}
function DropdownMenuCheckboxItem(_a) {
  var _b = _a, {
    className,
    children,
    checked,
    inset
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "checked",
    "inset"
  ]);
  return /* @__PURE__ */ jsxs2(
    MenuPrimitive.CheckboxItem,
    __spreadProps(__spreadValues({
      "data-slot": "dropdown-menu-checkbox-item",
      "data-inset": inset,
      className: cn(
        "relative flex min-h-7 cursor-default items-center gap-2 rounded-md py-1.5 pr-8 pl-2 text-xs outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7.5 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      ),
      checked
    }, props), {
      children: [
        /* @__PURE__ */ jsx5(
          "span",
          {
            className: "pointer-events-none absolute right-2 flex items-center justify-center",
            "data-slot": "dropdown-menu-checkbox-item-indicator",
            children: /* @__PURE__ */ jsx5(MenuPrimitive.CheckboxItemIndicator, { children: /* @__PURE__ */ jsx5(
              CheckIcon,
              {}
            ) })
          }
        ),
        children
      ]
    })
  );
}
function DropdownMenuRadioGroup(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx5(
    MenuPrimitive.RadioGroup,
    __spreadValues({
      "data-slot": "dropdown-menu-radio-group"
    }, props)
  );
}
function DropdownMenuRadioItem(_a) {
  var _b = _a, {
    className,
    children,
    inset
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "inset"
  ]);
  return /* @__PURE__ */ jsxs2(
    MenuPrimitive.RadioItem,
    __spreadProps(__spreadValues({
      "data-slot": "dropdown-menu-radio-item",
      "data-inset": inset,
      className: cn(
        "relative flex min-h-7 cursor-default items-center gap-2 rounded-md py-1.5 pr-8 pl-2 text-xs outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7.5 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx5(
          "span",
          {
            className: "pointer-events-none absolute right-2 flex items-center justify-center",
            "data-slot": "dropdown-menu-radio-item-indicator",
            children: /* @__PURE__ */ jsx5(MenuPrimitive.RadioItemIndicator, { children: /* @__PURE__ */ jsx5(
              CheckIcon,
              {}
            ) })
          }
        ),
        children
      ]
    })
  );
}
function DropdownMenuSeparator(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx5(
    MenuPrimitive.Separator,
    __spreadValues({
      "data-slot": "dropdown-menu-separator",
      className: cn("-mx-1 my-1 h-px bg-border/50", className)
    }, props)
  );
}
function DropdownMenuShortcut(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx5(
    "span",
    __spreadValues({
      "data-slot": "dropdown-menu-shortcut",
      className: cn(
        "ml-auto text-[0.625rem] tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground",
        className
      )
    }, props)
  );
}

// src/ui/empty.tsx
import { cva as cva2 } from "class-variance-authority";
import { jsx as jsx6 } from "react/jsx-runtime";
function Empty(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadValues({
      "data-slot": "empty",
      className: cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance",
        className
      )
    }, props)
  );
}
function EmptyHeader(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadValues({
      "data-slot": "empty-header",
      className: cn("flex max-w-sm flex-col items-center gap-1", className)
    }, props)
  );
}
var emptyMediaVariants = cva2(
  "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function EmptyMedia(_a) {
  var _b = _a, {
    className,
    variant = "default"
  } = _b, props = __objRest(_b, [
    "className",
    "variant"
  ]);
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadValues({
      "data-slot": "empty-icon",
      "data-variant": variant,
      className: cn(emptyMediaVariants({ variant, className }))
    }, props)
  );
}
function EmptyTitle(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadValues({
      "data-slot": "empty-title",
      className: cn(
        "font-heading text-sm font-medium tracking-tight",
        className
      )
    }, props)
  );
}
function EmptyDescription(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadValues({
      "data-slot": "empty-description",
      className: cn(
        "text-xs/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )
    }, props)
  );
}
function EmptyContent(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx6(
    "div",
    __spreadValues({
      "data-slot": "empty-content",
      className: cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2 text-xs/relaxed text-balance",
        className
      )
    }, props)
  );
}

// src/ui/field.tsx
import { useMemo } from "react";
import { cva as cva3 } from "class-variance-authority";

// src/ui/label.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Label(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx7(
    "label",
    __spreadValues({
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-xs/relaxed leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )
    }, props)
  );
}

// src/ui/separator.tsx
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { jsx as jsx8 } from "react/jsx-runtime";
function Separator(_a) {
  var _b = _a, {
    className,
    orientation = "horizontal"
  } = _b, props = __objRest(_b, [
    "className",
    "orientation"
  ]);
  return /* @__PURE__ */ jsx8(
    SeparatorPrimitive,
    __spreadValues({
      "data-slot": "separator",
      orientation,
      className: cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )
    }, props)
  );
}

// src/ui/field.tsx
import { jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
function FieldSet(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx9(
    "fieldset",
    __spreadValues({
      "data-slot": "field-set",
      className: cn(
        "flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      )
    }, props)
  );
}
function FieldLegend(_a) {
  var _b = _a, {
    className,
    variant = "legend"
  } = _b, props = __objRest(_b, [
    "className",
    "variant"
  ]);
  return /* @__PURE__ */ jsx9(
    "legend",
    __spreadValues({
      "data-slot": "field-legend",
      "data-variant": variant,
      className: cn(
        "mb-2 font-medium data-[variant=label]:text-xs/relaxed data-[variant=legend]:text-sm",
        className
      )
    }, props)
  );
}
function FieldGroup(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx9(
    "div",
    __spreadValues({
      "data-slot": "field-group",
      className: cn(
        "group/field-group @container/field-group flex w-full flex-col gap-4 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className
      )
    }, props)
  );
}
var fieldVariants = cva3(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal: "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        responsive: "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
      }
    },
    defaultVariants: {
      orientation: "vertical"
    }
  }
);
function Field(_a) {
  var _b = _a, {
    className,
    orientation = "vertical"
  } = _b, props = __objRest(_b, [
    "className",
    "orientation"
  ]);
  return /* @__PURE__ */ jsx9(
    "div",
    __spreadValues({
      role: "group",
      "data-slot": "field",
      "data-orientation": orientation,
      className: cn(fieldVariants({ orientation }), className)
    }, props)
  );
}
function FieldContent(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx9(
    "div",
    __spreadValues({
      "data-slot": "field-content",
      className: cn(
        "group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
        className
      )
    }, props)
  );
}
function FieldLabel(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx9(
    Label,
    __spreadValues({
      "data-slot": "field-label",
      className: cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-data-checked:bg-primary/5 has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border *:data-[slot=field]:p-2 dark:has-data-checked:bg-primary/10",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
        className
      )
    }, props)
  );
}
function FieldTitle(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx9(
    "div",
    __spreadValues({
      "data-slot": "field-label",
      className: cn(
        "flex w-fit items-center gap-2 text-xs/relaxed font-medium group-data-[disabled=true]/field:opacity-50",
        className
      )
    }, props)
  );
}
function FieldDescription(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx9(
    "p",
    __spreadValues({
      "data-slot": "field-description",
      className: cn(
        "text-left text-xs/relaxed leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5",
        "last:mt-0 nth-last-2:-mt-1",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )
    }, props)
  );
}
function FieldSeparator(_a) {
  var _b = _a, {
    children,
    className
  } = _b, props = __objRest(_b, [
    "children",
    "className"
  ]);
  return /* @__PURE__ */ jsxs3(
    "div",
    __spreadProps(__spreadValues({
      "data-slot": "field-separator",
      "data-content": !!children,
      className: cn(
        "relative -my-2 h-5 text-xs/relaxed group-data-[variant=outline]/field-group:-mb-2",
        className
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx9(Separator, { className: "absolute inset-0 top-1/2" }),
        children && /* @__PURE__ */ jsx9(
          "span",
          {
            className: "relative mx-auto block w-fit bg-background px-2 text-muted-foreground",
            "data-slot": "field-separator-content",
            children
          }
        )
      ]
    })
  );
}
function FieldError(_a) {
  var _b = _a, {
    className,
    children,
    errors
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "errors"
  ]);
  const content = useMemo(() => {
    var _a2;
    if (children) {
      return children;
    }
    if (!(errors == null ? void 0 : errors.length)) {
      return null;
    }
    const uniqueErrors = [
      ...new Map(errors.map((error) => [error == null ? void 0 : error.message, error])).values()
    ];
    if ((uniqueErrors == null ? void 0 : uniqueErrors.length) == 1) {
      return (_a2 = uniqueErrors[0]) == null ? void 0 : _a2.message;
    }
    return /* @__PURE__ */ jsx9("ul", { className: "ml-4 flex list-disc flex-col gap-1", children: uniqueErrors.map(
      (error, index) => (error == null ? void 0 : error.message) && /* @__PURE__ */ jsx9("li", { children: error.message }, index)
    ) });
  }, [children, errors]);
  if (!content) {
    return null;
  }
  return /* @__PURE__ */ jsx9(
    "div",
    __spreadProps(__spreadValues({
      role: "alert",
      "data-slot": "field-error",
      className: cn("text-xs/relaxed font-normal text-destructive", className)
    }, props), {
      children: content
    })
  );
}

// src/ui/input-otp.tsx
import * as React2 from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
function InputOTP(_a) {
  var _b = _a, {
    className,
    containerClassName
  } = _b, props = __objRest(_b, [
    "className",
    "containerClassName"
  ]);
  return /* @__PURE__ */ jsx10(
    OTPInput,
    __spreadValues({
      "data-slot": "input-otp",
      containerClassName: cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      ),
      spellCheck: false,
      className: cn("disabled:cursor-not-allowed", className)
    }, props)
  );
}
function InputOTPGroup(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx10(
    "div",
    __spreadValues({
      "data-slot": "input-otp-group",
      className: cn(
        "flex items-center rounded-md has-aria-invalid:border-destructive has-aria-invalid:ring-2 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
        className
      )
    }, props)
  );
}
function InputOTPSlot(_a) {
  var _b = _a, {
    index,
    className
  } = _b, props = __objRest(_b, [
    "index",
    "className"
  ]);
  var _a2;
  const inputOTPContext = React2.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = (_a2 = inputOTPContext == null ? void 0 : inputOTPContext.slots[index]) != null ? _a2 : {};
  return /* @__PURE__ */ jsxs4(
    "div",
    __spreadProps(__spreadValues({
      "data-slot": "input-otp-slot",
      "data-active": isActive,
      className: cn(
        "relative flex size-7 items-center justify-center border-y border-r border-input bg-input/20 text-xs/relaxed transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-2 data-[active=true]:ring-ring/30 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
        className
      )
    }, props), {
      children: [
        char,
        hasFakeCaret && /* @__PURE__ */ jsx10("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx10("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-1000" }) })
      ]
    })
  );
}
function InputOTPSeparator(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx10(
    "div",
    __spreadProps(__spreadValues({
      "data-slot": "input-otp-separator",
      className: "flex items-center [&_svg:not([class*='size-'])]:size-4",
      role: "separator"
    }, props), {
      children: /* @__PURE__ */ jsx10(
        MinusIcon,
        {}
      )
    })
  );
}

// src/ui/input.tsx
import { Input as InputPrimitive } from "@base-ui/react/input";
import { jsx as jsx11 } from "react/jsx-runtime";
function Input(_a) {
  var _b = _a, { className, type } = _b, props = __objRest(_b, ["className", "type"]);
  return /* @__PURE__ */ jsx11(
    InputPrimitive,
    __spreadValues({
      type,
      "data-slot": "input",
      className: cn(
        "h-7 w-full min-w-0 rounded-md border border-input bg-input/20 px-2 py-0.5 text-sm transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs/relaxed file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 md:text-xs/relaxed dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className
      )
    }, props)
  );
}

// src/ui/popover.tsx
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { jsx as jsx12 } from "react/jsx-runtime";
function Popover(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx12(PopoverPrimitive.Root, __spreadValues({ "data-slot": "popover" }, props));
}
function PopoverTrigger(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx12(PopoverPrimitive.Trigger, __spreadValues({ "data-slot": "popover-trigger" }, props));
}
function PopoverContent(_a) {
  var _b = _a, {
    className,
    align = "center",
    alignOffset = 0,
    side = "bottom",
    sideOffset = 4
  } = _b, props = __objRest(_b, [
    "className",
    "align",
    "alignOffset",
    "side",
    "sideOffset"
  ]);
  return /* @__PURE__ */ jsx12(PopoverPrimitive.Portal, { children: /* @__PURE__ */ jsx12(
    PopoverPrimitive.Positioner,
    {
      align,
      alignOffset,
      side,
      sideOffset,
      className: "isolate z-50",
      children: /* @__PURE__ */ jsx12(
        PopoverPrimitive.Popup,
        __spreadValues({
          "data-slot": "popover-content",
          className: cn(
            "z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-lg bg-popover p-2.5 text-xs text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )
        }, props)
      )
    }
  ) });
}
function PopoverHeader(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx12(
    "div",
    __spreadValues({
      "data-slot": "popover-header",
      className: cn("flex flex-col gap-1 text-xs", className)
    }, props)
  );
}
function PopoverTitle(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx12(
    PopoverPrimitive.Title,
    __spreadValues({
      "data-slot": "popover-title",
      className: cn("text-sm font-medium", className)
    }, props)
  );
}
function PopoverDescription(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx12(
    PopoverPrimitive.Description,
    __spreadValues({
      "data-slot": "popover-description",
      className: cn("text-muted-foreground", className)
    }, props)
  );
}

// src/ui/select.tsx
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { ChevronDownIcon as ChevronDownIcon2, CheckIcon as CheckIcon2, ChevronUpIcon } from "lucide-react";
import { jsx as jsx13, jsxs as jsxs5 } from "react/jsx-runtime";
var Select = SelectPrimitive.Root;
function SelectGroup(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx13(
    SelectPrimitive.Group,
    __spreadValues({
      "data-slot": "select-group",
      className: cn("scroll-my-1 p-1", className)
    }, props)
  );
}
function SelectValue(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx13(
    SelectPrimitive.Value,
    __spreadValues({
      "data-slot": "select-value",
      className: cn("flex flex-1 text-left", className)
    }, props)
  );
}
function SelectTrigger(_a) {
  var _b = _a, {
    className,
    size = "default",
    children
  } = _b, props = __objRest(_b, [
    "className",
    "size",
    "children"
  ]);
  return /* @__PURE__ */ jsxs5(
    SelectPrimitive.Trigger,
    __spreadProps(__spreadValues({
      "data-slot": "select-trigger",
      "data-size": size,
      className: cn(
        "flex w-fit items-center justify-between gap-1.5 rounded-md border border-input bg-input/20 px-2 py-1.5 text-xs/relaxed whitespace-nowrap transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 data-placeholder:text-muted-foreground data-[size=default]:h-7 data-[size=sm]:h-6 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )
    }, props), {
      children: [
        children,
        /* @__PURE__ */ jsx13(
          SelectPrimitive.Icon,
          {
            render: /* @__PURE__ */ jsx13(ChevronDownIcon2, { className: "pointer-events-none size-3.5 text-muted-foreground" })
          }
        )
      ]
    })
  );
}
function SelectContent(_a) {
  var _b = _a, {
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "center",
    alignOffset = 0,
    alignItemWithTrigger = true
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "side",
    "sideOffset",
    "align",
    "alignOffset",
    "alignItemWithTrigger"
  ]);
  return /* @__PURE__ */ jsx13(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsx13(
    SelectPrimitive.Positioner,
    {
      side,
      sideOffset,
      align,
      alignOffset,
      alignItemWithTrigger,
      className: "isolate z-50",
      children: /* @__PURE__ */ jsxs5(
        SelectPrimitive.Popup,
        __spreadProps(__spreadValues({
          "data-slot": "select-content",
          "data-align-trigger": alignItemWithTrigger,
          className: cn("relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className)
        }, props), {
          children: [
            /* @__PURE__ */ jsx13(SelectScrollUpButton, {}),
            /* @__PURE__ */ jsx13(SelectPrimitive.List, { children }),
            /* @__PURE__ */ jsx13(SelectScrollDownButton, {})
          ]
        })
      )
    }
  ) });
}
function SelectLabel(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx13(
    SelectPrimitive.GroupLabel,
    __spreadValues({
      "data-slot": "select-label",
      className: cn("px-2 py-1.5 text-xs text-muted-foreground", className)
    }, props)
  );
}
function SelectItem(_a) {
  var _b = _a, {
    className,
    children
  } = _b, props = __objRest(_b, [
    "className",
    "children"
  ]);
  return /* @__PURE__ */ jsxs5(
    SelectPrimitive.Item,
    __spreadProps(__spreadValues({
      "data-slot": "select-item",
      className: cn(
        "relative flex min-h-7 w-full cursor-default items-center gap-2 rounded-md px-2 py-1 text-xs/relaxed outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      )
    }, props), {
      children: [
        /* @__PURE__ */ jsx13(SelectPrimitive.ItemText, { className: "flex flex-1 shrink-0 gap-2 whitespace-nowrap", children }),
        /* @__PURE__ */ jsx13(
          SelectPrimitive.ItemIndicator,
          {
            render: /* @__PURE__ */ jsx13("span", { className: "pointer-events-none absolute right-2 flex items-center justify-center" }),
            children: /* @__PURE__ */ jsx13(CheckIcon2, { className: "pointer-events-none" })
          }
        )
      ]
    })
  );
}
function SelectSeparator(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx13(
    SelectPrimitive.Separator,
    __spreadValues({
      "data-slot": "select-separator",
      className: cn(
        "pointer-events-none -mx-1 my-1 h-px bg-border/50",
        className
      )
    }, props)
  );
}
function SelectScrollUpButton(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx13(
    SelectPrimitive.ScrollUpArrow,
    __spreadProps(__spreadValues({
      "data-slot": "select-scroll-up-button",
      className: cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )
    }, props), {
      children: /* @__PURE__ */ jsx13(
        ChevronUpIcon,
        {}
      )
    })
  );
}
function SelectScrollDownButton(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx13(
    SelectPrimitive.ScrollDownArrow,
    __spreadProps(__spreadValues({
      "data-slot": "select-scroll-down-button",
      className: cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )
    }, props), {
      children: /* @__PURE__ */ jsx13(
        ChevronDownIcon2,
        {}
      )
    })
  );
}

// src/ui/sheet.tsx
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { XIcon as XIcon2 } from "lucide-react";
import { jsx as jsx14, jsxs as jsxs6 } from "react/jsx-runtime";
function Sheet(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx14(SheetPrimitive.Root, __spreadValues({ "data-slot": "sheet" }, props));
}
function SheetTrigger(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx14(SheetPrimitive.Trigger, __spreadValues({ "data-slot": "sheet-trigger" }, props));
}
function SheetClose(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx14(SheetPrimitive.Close, __spreadValues({ "data-slot": "sheet-close" }, props));
}
function SheetPortal(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ jsx14(SheetPrimitive.Portal, __spreadValues({ "data-slot": "sheet-portal" }, props));
}
function SheetOverlay(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx14(
    SheetPrimitive.Backdrop,
    __spreadValues({
      "data-slot": "sheet-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/80 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",
        className
      )
    }, props)
  );
}
function SheetContent(_a) {
  var _b = _a, {
    className,
    children,
    side = "right",
    showCloseButton = true
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "side",
    "showCloseButton"
  ]);
  return /* @__PURE__ */ jsxs6(SheetPortal, { children: [
    /* @__PURE__ */ jsx14(SheetOverlay, {}),
    /* @__PURE__ */ jsxs6(
      SheetPrimitive.Popup,
      __spreadProps(__spreadValues({
        "data-slot": "sheet-content",
        "data-side": side,
        className: cn(
          "fixed z-50 flex flex-col bg-popover bg-clip-padding text-xs/relaxed text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          className
        )
      }, props), {
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxs6(
            SheetPrimitive.Close,
            {
              "data-slot": "sheet-close",
              render: /* @__PURE__ */ jsx14(
                Button,
                {
                  variant: "ghost",
                  className: "absolute top-4 right-4",
                  size: "icon-sm"
                }
              ),
              children: [
                /* @__PURE__ */ jsx14(
                  XIcon2,
                  {}
                ),
                /* @__PURE__ */ jsx14("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      })
    )
  ] });
}
function SheetHeader(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx14(
    "div",
    __spreadValues({
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1.5 p-6", className)
    }, props)
  );
}
function SheetFooter(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx14(
    "div",
    __spreadValues({
      "data-slot": "sheet-footer",
      className: cn("mt-auto flex flex-col gap-2 p-6", className)
    }, props)
  );
}
function SheetTitle(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx14(
    SheetPrimitive.Title,
    __spreadValues({
      "data-slot": "sheet-title",
      className: cn(
        "font-heading text-sm font-medium text-foreground",
        className
      )
    }, props)
  );
}
function SheetDescription(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx14(
    SheetPrimitive.Description,
    __spreadValues({
      "data-slot": "sheet-description",
      className: cn("text-xs/relaxed text-muted-foreground", className)
    }, props)
  );
}

// src/ui/sonner.tsx
import { Toaster as Sonner } from "sonner";
import { jsx as jsx15 } from "react/jsx-runtime";
var Toaster = (props) => {
  return /* @__PURE__ */ jsx15(
    Sonner,
    __spreadValues({
      position: "top-right",
      richColors: true,
      closeButton: true,
      toastOptions: {
        classNames: {
          toast: "rounded-lg border bg-card text-card-foreground shadow-lg",
          title: "font-semibold text-card-foreground",
          description: "text-muted-foreground"
        }
      }
    }, props)
  );
};

// src/ui/spinner.tsx
import { Loader2Icon } from "lucide-react";
import { jsx as jsx16 } from "react/jsx-runtime";
function Spinner(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx16(Loader2Icon, __spreadValues({ role: "status", "aria-label": "Loading", className: cn("size-4 animate-spin", className) }, props));
}

// src/ui/switch.tsx
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { jsx as jsx17 } from "react/jsx-runtime";
function Switch(_a) {
  var _b = _a, {
    className,
    size = "default"
  } = _b, props = __objRest(_b, [
    "className",
    "size"
  ]);
  return /* @__PURE__ */ jsx17(
    SwitchPrimitive.Root,
    __spreadProps(__spreadValues({
      "data-slot": "switch",
      "data-size": size,
      className: cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 data-[size=default]:h-[16.6px] data-[size=default]:w-[28px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-input dark:data-unchecked:bg-input/80 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )
    }, props), {
      children: /* @__PURE__ */ jsx17(
        SwitchPrimitive.Thumb,
        {
          "data-slot": "switch-thumb",
          className: "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-3.5 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] dark:data-checked:bg-primary-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 dark:data-unchecked:bg-foreground"
        }
      )
    })
  );
}

// src/ui/tabs.tsx
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva as cva4 } from "class-variance-authority";
import { jsx as jsx18 } from "react/jsx-runtime";
function Tabs(_a) {
  var _b = _a, {
    className,
    orientation = "horizontal"
  } = _b, props = __objRest(_b, [
    "className",
    "orientation"
  ]);
  return /* @__PURE__ */ jsx18(
    TabsPrimitive.Root,
    __spreadValues({
      "data-slot": "tabs",
      "data-orientation": orientation,
      className: cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )
    }, props)
  );
}
var tabsListVariants = cva4(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function TabsList(_a) {
  var _b = _a, {
    className,
    variant = "default"
  } = _b, props = __objRest(_b, [
    "className",
    "variant"
  ]);
  return /* @__PURE__ */ jsx18(
    TabsPrimitive.List,
    __spreadValues({
      "data-slot": "tabs-list",
      "data-variant": variant,
      className: cn(tabsListVariants({ variant }), className)
    }, props)
  );
}
function TabsTrigger(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx18(
    TabsPrimitive.Tab,
    __spreadValues({
      "data-slot": "tabs-trigger",
      className: cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:py-[calc(--spacing(1.25))] hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className
      )
    }, props)
  );
}
function TabsContent(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ jsx18(
    TabsPrimitive.Panel,
    __spreadValues({
      "data-slot": "tabs-content",
      className: cn("flex-1 text-xs/relaxed outline-none", className)
    }, props)
  );
}

// src/ui/text-input.tsx
import { Input as InputPrimitive2 } from "@base-ui/react/input";
import { jsx as jsx19, jsxs as jsxs7 } from "react/jsx-runtime";
var TextInput = (_a) => {
  var _b = _a, { className, type, icon } = _b, props = __objRest(_b, ["className", "type", "icon"]);
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
  return /* @__PURE__ */ jsxs7("div", { className: "inline-flex items-center gap-2 w-full min-w-0 bg-transparent select-none", children: [
    icon && /* @__PURE__ */ jsx19(
      "div",
      {
        className: cn(
          "flex shrink-0 items-center justify-center transition-colors duration-200 pb-0.5",
          invalid ? "text-destructive" : "text-foreground/60"
        ),
        children: icon
      }
    ),
    /* @__PURE__ */ jsx19(
      InputPrimitive2,
      __spreadValues({
        type,
        "data-slot": "input",
        className: cn(
          "min-w-0 bg-transparent outline-none transition-colors shadow-none border-0 border-b border-transparent rounded-none hover:border-muted-foreground/30 focus-visible:border-b-primary focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 placeholder:text-muted-foreground/70 text-foreground",
          "aria-invalid:border-b-destructive aria-invalid:placeholder:text-destructive/60",
          className
        )
      }, props)
    )
  ] });
};

// src/common/add-new-button.tsx
import { jsx as jsx20 } from "react/jsx-runtime";
var AddNewButton = (_a) => {
  var _b = _a, {
    label,
    className
  } = _b, props = __objRest(_b, [
    "label",
    "className"
  ]);
  return /* @__PURE__ */ jsx20(
    Button,
    __spreadProps(__spreadValues({
      size: "sm",
      className: cn("min-w-12 shrink-0 h-8 px-2", className)
    }, props), {
      children: label
    })
  );
};

// src/common/back-button.tsx
import { ChevronLeftIcon as ChevronLeftIcon2 } from "lucide-react";
import { jsx as jsx21 } from "react/jsx-runtime";
var CoreBackButton = (_a) => {
  var _b = _a, {
    variant = "ghost",
    size = "icon",
    className,
    children
  } = _b, props = __objRest(_b, [
    "variant",
    "size",
    "className",
    "children"
  ]);
  return /* @__PURE__ */ jsx21(
    Button,
    __spreadProps(__spreadValues({
      variant,
      size,
      className: cn("shrink-0 size-8", className)
    }, props), {
      children: children != null ? children : /* @__PURE__ */ jsx21(ChevronLeftIcon2, { className: "size-4" })
    })
  );
};

// src/common/data-list.tsx
import { useMemo as useMemo2, useState } from "react";
import { CheckIcon as CheckIcon3, SlidersHorizontalIcon } from "lucide-react";
import { jsx as jsx22, jsxs as jsxs8 } from "react/jsx-runtime";
var EMPTY = "\u2014";
var ALIGN_CLASS = {
  left: "justify-start text-left",
  right: "justify-end text-right",
  center: "justify-center text-center"
};
var CheckSquare = ({ checked }) => /* @__PURE__ */ jsx22(
  "span",
  {
    className: cn(
      "flex size-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
      checked ? "border-primary bg-primary text-primary-foreground" : "border-input"
    ),
    children: checked && /* @__PURE__ */ jsx22(CheckIcon3, { className: "size-3", strokeWidth: 3 })
  }
);
var DataList = ({
  list,
  columns,
  onItemClick,
  className,
  empty
}) => {
  const [overrides, setOverrides] = useState({});
  const [activeIDs, setActiveIDs] = useState([]);
  const selected = useMemo2(
    () => columns.reduce((result, column) => {
      var _a, _b;
      result[column.key] = column.pinned ? true : (_b = (_a = overrides[column.key]) != null ? _a : column.defaultVisible) != null ? _b : false;
      return result;
    }, {}),
    [columns, overrides]
  );
  const visibleColumns = useMemo2(
    () => columns.filter((column) => selected[column.key]),
    [columns, selected]
  );
  const hideableColumns = useMemo2(
    () => columns.filter((column) => !column.pinned),
    [columns]
  );
  const handleToggleRow = (id, e) => {
    e.stopPropagation();
    const nextIDs = activeIDs.includes(id) ? activeIDs.filter((each) => each !== id) : [...activeIDs, id];
    setActiveIDs(nextIDs);
  };
  const alignClass = (align) => ALIGN_CLASS[align != null ? align : "left"];
  return /* @__PURE__ */ jsxs8("div", { className, children: [
    /* @__PURE__ */ jsxs8("div", { className: "flex items-center gap-2 h-8 border-b border-border px-2 py-1 bg-muted", children: [
      /* @__PURE__ */ jsx22("div", { className: "flex w-8 shrink-0 px-1", children: /* @__PURE__ */ jsx22(
        ColumnsConfigs,
        {
          columns: hideableColumns,
          selected,
          onToggle: (key) => setOverrides((prev) => __spreadProps(__spreadValues({}, prev), { [key]: !selected[key] }))
        }
      ) }),
      visibleColumns.map((column) => /* @__PURE__ */ jsx22(
        "div",
        {
          className: cn(
            "flex flex-1 min-w-0 items-center text-xs font-semibold text-muted-foreground",
            alignClass(column.align),
            column.className
          ),
          children: /* @__PURE__ */ jsx22("span", { className: "truncate", children: column.label })
        },
        column.key
      ))
    ] }),
    /* @__PURE__ */ jsxs8("div", { className: "flex flex-col", children: [
      list.length === 0 && empty,
      list.map((item) => {
        const isIncluded = activeIDs.includes(item._id);
        return /* @__PURE__ */ jsxs8(
          "div",
          {
            onClick: onItemClick ? () => onItemClick(item) : void 0,
            className: cn(
              "flex items-center gap-2 border-b border-border px-2 py-2 bg-background",
              onItemClick && "cursor-pointer hover:bg-muted/50"
            ),
            children: [
              /* @__PURE__ */ jsx22(
                "div",
                {
                  className: "flex w-8 shrink-0 items-center justify-center h-full py-1",
                  onClick: (e) => handleToggleRow(item._id, e),
                  children: /* @__PURE__ */ jsx22(CheckSquare, { checked: isIncluded })
                }
              ),
              visibleColumns.map((column) => {
                var _a;
                return /* @__PURE__ */ jsx22(
                  "div",
                  {
                    className: cn(
                      "flex flex-1 min-w-0 items-center text-sm text-foreground",
                      alignClass(column.align),
                      column.className
                    ),
                    children: /* @__PURE__ */ jsx22("span", { className: "truncate", children: (_a = column.render(item)) != null ? _a : EMPTY })
                  },
                  column.key
                );
              })
            ]
          },
          item._id
        );
      })
    ] })
  ] });
};
var ColumnsConfigs = ({
  columns,
  selected,
  onToggle
}) => /* @__PURE__ */ jsxs8(Popover, { children: [
  /* @__PURE__ */ jsx22(
    PopoverTrigger,
    {
      render: /* @__PURE__ */ jsx22(
        Button,
        {
          variant: "ghost",
          className: "size-6 p-0 text-muted-foreground",
          children: /* @__PURE__ */ jsx22(SlidersHorizontalIcon, { className: "size-4" })
        }
      )
    }
  ),
  /* @__PURE__ */ jsx22(PopoverContent, { align: "start", className: "w-60 gap-0 p-1", children: /* @__PURE__ */ jsx22("div", { className: "max-h-80 overflow-y-auto", children: columns.map((column) => /* @__PURE__ */ jsxs8(
    "button",
    {
      type: "button",
      onClick: () => onToggle(column.key),
      className: "flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted",
      children: [
        /* @__PURE__ */ jsx22(CheckSquare, { checked: selected[column.key] }),
        /* @__PURE__ */ jsx22("span", { className: "truncate", children: column.label })
      ]
    },
    column.key
  )) }) })
] });

// src/common/date-picker.tsx
import { format } from "date-fns";
import { jsx as jsx23, jsxs as jsxs9 } from "react/jsx-runtime";
var DatePicker = ({
  date,
  placeholder,
  onChange,
  invalid,
  className
}) => /* @__PURE__ */ jsxs9(Popover, { children: [
  /* @__PURE__ */ jsx23(
    PopoverTrigger,
    {
      render: /* @__PURE__ */ jsx23(
        Button,
        {
          variant: "outline",
          "aria-invalid": invalid,
          className: cn("justify-start font-normal", className),
          children: date ? format(date, "yyyy-MM-dd") : placeholder
        }
      )
    }
  ),
  /* @__PURE__ */ jsx23(PopoverContent, { className: "w-auto overflow-hidden p-0", align: "start", children: /* @__PURE__ */ jsx23(
    Calendar,
    {
      mode: "single",
      selected: date,
      defaultMonth: date,
      captionLayout: "dropdown",
      onSelect: onChange
    }
  ) })
] });

// src/common/duration-stats.tsx
import { jsx as jsx24, jsxs as jsxs10 } from "react/jsx-runtime";
var Stat = ({ label, value, className }) => /* @__PURE__ */ jsxs10("div", { className: "flex flex-col gap-1 px-4 py-3", children: [
  /* @__PURE__ */ jsx24("span", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground select-none", children: label }),
  /* @__PURE__ */ jsx24("span", { className: cn("text-sm font-semibold text-foreground select-none", className), children: value })
] });
var DEFAULT_TIME_FORMAT = {
  hour: "numeric",
  minute: "2-digit",
  hour12: true
};
var DurationStats = ({
  now,
  timeIntervals,
  startLabel = "Start",
  durationLabel = "Duration",
  withSeconds = true,
  className,
  timeFormat = DEFAULT_TIME_FORMAT,
  locale = "en-US"
}) => {
  const startTime = (timeIntervals == null ? void 0 : timeIntervals.start) ? timeIntervals.start.toLocaleTimeString(locale, timeFormat) : "--:--";
  const duration = timeIntervals ? formatDuration(getActiveDuration(timeIntervals, now), withSeconds) : "--:--:--";
  return /* @__PURE__ */ jsx24("div", { className: cn("rounded-md border border-border bg-muted/30", className), children: /* @__PURE__ */ jsxs10("div", { className: "grid grid-cols-2 divide-primary/20 divide-x", children: [
    /* @__PURE__ */ jsx24(Stat, { label: startLabel, value: startTime }),
    /* @__PURE__ */ jsx24(Stat, { label: durationLabel, value: duration })
  ] }) });
};

// src/common/empty-state.tsx
import { FolderOpenIcon, PlusIcon } from "lucide-react";
import { jsx as jsx25, jsxs as jsxs11 } from "react/jsx-runtime";
var EmptyState = ({
  title,
  subtitle,
  onNew,
  newLabel = "New",
  className
}) => /* @__PURE__ */ jsxs11(Empty, { className: cn("h-full border-none pb-24", className), children: [
  /* @__PURE__ */ jsxs11(EmptyHeader, { children: [
    /* @__PURE__ */ jsx25(EmptyMedia, { variant: "icon", children: /* @__PURE__ */ jsx25(FolderOpenIcon, {}) }),
    /* @__PURE__ */ jsx25(EmptyTitle, { children: title }),
    subtitle && /* @__PURE__ */ jsx25(EmptyDescription, { children: subtitle })
  ] }),
  onNew && /* @__PURE__ */ jsx25(EmptyContent, { children: /* @__PURE__ */ jsxs11(Button, { size: "default", className: "flex items-center h-8 gap-1.5 pl-1.5 pr-3", onClick: onNew, children: [
    /* @__PURE__ */ jsx25(PlusIcon, { className: "size-4" }),
    newLabel
  ] }) })
] });

// src/common/form-field.tsx
import { jsx as jsx26, jsxs as jsxs12 } from "react/jsx-runtime";
var FormField = ({ label, htmlFor, required, invalid, children, className }) => /* @__PURE__ */ jsxs12(Field, { className: cn("grid grid-cols-[140px_1fr] items-center gap-2", className), "data-invalid": invalid, children: [
  /* @__PURE__ */ jsx26(FieldLabel, { htmlFor, className: "text-sm font-medium text-foreground", children: /* @__PURE__ */ jsxs12("span", { children: [
    label,
    required && /* @__PURE__ */ jsx26("span", { className: "text-destructive ml-0.5", children: "*" })
  ] }) }),
  /* @__PURE__ */ jsx26("div", { className: "min-w-0", children })
] });

// src/common/form-section.tsx
import { jsx as jsx27, jsxs as jsxs13 } from "react/jsx-runtime";
var FormSection = ({ title, children, className }) => /* @__PURE__ */ jsxs13("section", { className: cn("space-y-4", className), children: [
  /* @__PURE__ */ jsx27("h2", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground border-b border-border pb-2", children: title }),
  /* @__PURE__ */ jsx27("div", { className: "space-y-3", children })
] });

// src/common/halo-button.tsx
import { jsx as jsx28, jsxs as jsxs14 } from "react/jsx-runtime";
var HaloButton = (_a) => {
  var _b = _a, {
    className,
    children
  } = _b, props = __objRest(_b, [
    "className",
    "children"
  ]);
  return /* @__PURE__ */ jsxs14("div", { className: "relative flex size-56 items-center justify-center", children: [
    /* @__PURE__ */ jsx28("span", { className: "absolute size-56 rounded-full bg-primary/5", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx28("span", { className: "absolute size-44 rounded-full bg-primary/10", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx28(
      "button",
      __spreadProps(__spreadValues({
        type: "button",
        className: cn(
          "relative flex size-32 flex-col items-center justify-center gap-1 rounded-full bg-primary font-medium text-primary-foreground shadow-lg transition-transform outline-none",
          "hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/40",
          "disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100",
          className
        )
      }, props), {
        children
      })
    )
  ] });
};

// src/common/live-time.tsx
import { useEffect as useEffect2, useState as useState2 } from "react";

// src/common/time.tsx
import { jsx as jsx29 } from "react/jsx-runtime";
var DEFAULT_TIME_FORMAT2 = {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
};
var Time = (_a) => {
  var _b = _a, {
    value,
    timeFormat,
    locale = "en-US",
    className
  } = _b, props = __objRest(_b, [
    "value",
    "timeFormat",
    "locale",
    "className"
  ]);
  const resolvedFormat = __spreadValues(__spreadValues({}, DEFAULT_TIME_FORMAT2), timeFormat);
  return /* @__PURE__ */ jsx29(
    "time",
    __spreadProps(__spreadValues({
      suppressHydrationWarning: true,
      className: cn("tabular-nums select-none", className)
    }, props), {
      children: value ? value.toLocaleTimeString(locale, resolvedFormat) : "--:--:--"
    })
  );
};

// src/common/live-time.tsx
import { jsx as jsx30 } from "react/jsx-runtime";
var LiveTime = (props) => {
  const [now, setNow] = useState2(null);
  useEffect2(() => {
    setNow(/* @__PURE__ */ new Date());
    const timer = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(timer);
  }, []);
  return /* @__PURE__ */ jsx30(Time, __spreadValues({ value: now }, props));
};

// src/common/qr-scanner.tsx
import { useEffect as useEffect3, useRef as useRef2, useState as useState3 } from "react";
import QrScannerLib from "qr-scanner";
import { jsx as jsx31, jsxs as jsxs15 } from "react/jsx-runtime";
var QrScanner = ({ onScan, className }) => {
  const videoRef = useRef2(null);
  const [error, setError] = useState3(null);
  const onScanRef = useRef2(onScan);
  onScanRef.current = onScan;
  useEffect3(() => {
    const video = videoRef.current;
    if (!video) return;
    let hasScanned = false;
    const scanner = new QrScannerLib(
      video,
      (result) => {
        if (hasScanned) return;
        hasScanned = true;
        onScanRef.current(result.data);
        scanner.stop();
      },
      {
        preferredCamera: "environment",
        highlightScanRegion: true,
        highlightCodeOutline: true
      }
    );
    scanner.start().catch(() => {
      setError("Could not access the camera. Please check permissions and try again.");
    });
    return () => {
      scanner.stop();
      scanner.destroy();
    };
  }, []);
  return /* @__PURE__ */ jsxs15("div", { className: cn("overflow-hidden rounded-md border border-border bg-black", className), children: [
    /* @__PURE__ */ jsx31("video", { ref: videoRef, className: "aspect-square w-full object-cover", muted: true, playsInline: true }),
    error && /* @__PURE__ */ jsx31("p", { className: "p-3 text-center text-sm text-destructive", children: error })
  ] });
};

// src/common/time-picker.tsx
import { useEffect as useEffect4, useRef as useRef3 } from "react";
import { ClockIcon } from "lucide-react";
import { jsx as jsx32, jsxs as jsxs16 } from "react/jsx-runtime";
var pad = (n) => String(n).padStart(2, "0");
var parseValue = (value) => {
  const [h, m] = value.split(":");
  const hour = Number.parseInt(h, 10);
  const minute = Number.parseInt(m, 10);
  return {
    hour: Number.isNaN(hour) ? 0 : Math.min(23, Math.max(0, hour)),
    minute: Number.isNaN(minute) ? 0 : Math.min(59, Math.max(0, minute))
  };
};
var Column = ({ label, options, selected, onSelect }) => {
  const listRef = useRef3(null);
  useEffect4(() => {
    const raf = requestAnimationFrame(() => {
      var _a;
      const node = (_a = listRef.current) == null ? void 0 : _a.querySelector(
        "[data-selected='true']"
      );
      node == null ? void 0 : node.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(raf);
  }, [selected]);
  return /* @__PURE__ */ jsx32(
    "div",
    {
      ref: listRef,
      role: "listbox",
      "aria-label": label,
      className: "no-scrollbar flex max-h-56 w-14 flex-col gap-1 overflow-y-auto",
      children: options.map((opt) => {
        const isSelected = opt.value === selected;
        return /* @__PURE__ */ jsx32(
          Button,
          {
            type: "button",
            variant: isSelected ? "default" : "ghost",
            size: "sm",
            role: "option",
            "data-selected": isSelected,
            "aria-selected": isSelected,
            className: "justify-center font-medium tabular-nums",
            onClick: () => onSelect(opt.value),
            children: opt.label
          },
          opt.value
        );
      })
    }
  );
};
var TimePicker = ({
  value = "00:00",
  onChange,
  mode = "12HR",
  minuteStep = 1,
  showIcon = true,
  disabled,
  className,
  "aria-label": ariaLabel
}) => {
  const { hour, minute } = parseValue(value);
  const is12 = mode === "12HR";
  const emit = (nextHour, nextMinute) => {
    onChange == null ? void 0 : onChange(`${pad(nextHour)}:${pad(nextMinute)}`);
  };
  const hourOptions = (is12 ? Array.from({ length: 12 }, (_, i) => i + 1) : Array.from({ length: 24 }, (_, i) => i)).map((h) => ({ value: h, label: pad(h) }));
  const minuteValues = /* @__PURE__ */ new Set();
  for (let m = 0; m < 60; m += Math.max(1, minuteStep)) minuteValues.add(m);
  minuteValues.add(minute);
  const minuteOptions = Array.from(minuteValues).sort((a, b) => a - b).map((m) => ({ value: m, label: pad(m) }));
  const period = hour < 12 ? "AM" : "PM";
  const displayHour = is12 ? hour % 12 || 12 : hour;
  const handleHour = (v) => {
    const h = Number(v);
    if (!is12) return emit(h, minute);
    const base = h % 12;
    emit(period === "PM" ? base + 12 : base, minute);
  };
  const handleMinute = (v) => {
    emit(hour, Number(v));
  };
  const handlePeriod = (v) => {
    const base = hour % 12;
    emit(v === "PM" ? base + 12 : base, minute);
  };
  const displayText = is12 ? `${pad(displayHour)}:${pad(minute)} ${period}` : `${pad(hour)}:${pad(minute)}`;
  return /* @__PURE__ */ jsxs16(Popover, { children: [
    /* @__PURE__ */ jsx32(
      PopoverTrigger,
      {
        render: /* @__PURE__ */ jsxs16(
          Button,
          {
            size: "sm",
            variant: "outline",
            disabled,
            "aria-label": ariaLabel,
            className: cn(
              "flex items-center shrink-0 min-h-7 px-2 gap-1.5",
              className
            ),
            children: [
              /* @__PURE__ */ jsx32("span", { className: "tabular-nums", children: displayText }),
              showIcon && /* @__PURE__ */ jsx32(ClockIcon, { className: "size-3.5 shrink-0 text-muted-foreground" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs16(PopoverContent, { align: "start", className: "w-auto flex-row gap-0 p-1.5", children: [
      /* @__PURE__ */ jsx32(
        Column,
        {
          label: "Hour",
          options: hourOptions,
          selected: is12 ? displayHour : hour,
          onSelect: handleHour
        }
      ),
      /* @__PURE__ */ jsx32(
        Column,
        {
          label: "Minute",
          options: minuteOptions,
          selected: minute,
          onSelect: handleMinute
        }
      ),
      is12 && /* @__PURE__ */ jsx32(
        Column,
        {
          label: "AM or PM",
          options: [
            { value: "AM", label: "AM" },
            { value: "PM", label: "PM" }
          ],
          selected: period,
          onSelect: handlePeriod
        }
      )
    ] })
  ] });
};

// src/common/timezone-select.tsx
import { useMemo as useMemo3 } from "react";
import { jsx as jsx33, jsxs as jsxs17 } from "react/jsx-runtime";
var DEFAULT_TIMEZONE = 7;
var TIMEZONES = [
  { value: -12, city: "Baker Island" },
  { value: -11, city: "Pago Pago" },
  { value: -10, city: "Honolulu" },
  { value: -9.5, city: "Marquesas Islands" },
  { value: -9, city: "Anchorage" },
  { value: -8, city: "Los Angeles" },
  { value: -7, city: "Denver" },
  { value: -6, city: "Mexico City" },
  { value: -5, city: "New York" },
  { value: -4, city: "Santiago" },
  { value: -3.5, city: "St. John's" },
  { value: -3, city: "S\xE3o Paulo" },
  { value: -2, city: "South Georgia" },
  { value: -1, city: "Azores" },
  { value: 0, city: "London" },
  { value: 1, city: "Paris" },
  { value: 2, city: "Cairo" },
  { value: 3, city: "Moscow" },
  { value: 3.5, city: "Tehran" },
  { value: 4, city: "Dubai" },
  { value: 4.5, city: "Kabul" },
  { value: 5, city: "Karachi" },
  { value: 5.5, city: "Mumbai" },
  { value: 5.75, city: "Kathmandu" },
  { value: 6, city: "Dhaka" },
  { value: 6.5, city: "Yangon" },
  { value: 7, city: "Bangkok" },
  { value: 8, city: "Singapore" },
  { value: 9, city: "Tokyo" },
  { value: 9.5, city: "Adelaide" },
  { value: 10, city: "Sydney" },
  { value: 10.5, city: "Lord Howe Island" },
  { value: 11, city: "Noum\xE9a" },
  { value: 12, city: "Auckland" },
  { value: 12.75, city: "Chatham Islands" },
  { value: 13, city: "Nuku'alofa" },
  { value: 14, city: "Kiritimati" }
];
function formatOffset(offset) {
  if (offset === 0) return "UTC";
  const sign = offset > 0 ? "+" : "-";
  const abs = Math.abs(offset);
  const hours = Math.floor(abs);
  const minutes = Math.round((abs - hours) * 60);
  return minutes === 0 ? `UTC${sign}${hours}` : `UTC${sign}${hours}:${String(minutes).padStart(2, "0")}`;
}
function formatTimezoneLabel(value, city) {
  return `(${formatOffset(value)}) - ${city}`;
}
var TimezoneSelect = ({
  value,
  onChange,
  disabled,
  className,
  placeholder = "Select timezone",
  "aria-label": ariaLabel
}) => {
  const timezones = useMemo3(() => TIMEZONES, []);
  const cityByValue = useMemo3(
    () => new Map(TIMEZONES.map((tz) => [String(tz.value), tz.city])),
    []
  );
  return /* @__PURE__ */ jsxs17(
    Select,
    {
      value: value === void 0 ? void 0 : String(value),
      onValueChange: (v) => v !== "" && (onChange == null ? void 0 : onChange(Number(v))),
      disabled,
      children: [
        /* @__PURE__ */ jsx33(SelectTrigger, { className, "aria-label": ariaLabel != null ? ariaLabel : "Timezone", children: /* @__PURE__ */ jsx33(SelectValue, { placeholder, children: (val) => {
          var _a;
          return val === "" || val == null ? placeholder : formatTimezoneLabel(Number(val), (_a = cityByValue.get(val)) != null ? _a : "");
        } }) }),
        /* @__PURE__ */ jsx33(SelectContent, { className: "max-h-72", children: timezones.map((tz) => /* @__PURE__ */ jsx33(SelectItem, { value: String(tz.value), children: formatTimezoneLabel(tz.value, tz.city) }, tz.value)) })
      ]
    }
  );
};

// src/common/today.tsx
import { jsx as jsx34 } from "react/jsx-runtime";
var DEFAULT_DATE_FORMAT = {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
};
var Today = (_a) => {
  var _b = _a, {
    value,
    dateFormat = DEFAULT_DATE_FORMAT,
    locale = "en-US",
    className
  } = _b, props = __objRest(_b, [
    "value",
    "dateFormat",
    "locale",
    "className"
  ]);
  const resolvedFormat = __spreadValues(__spreadValues({}, DEFAULT_DATE_FORMAT), dateFormat);
  return /* @__PURE__ */ jsx34(
    "time",
    __spreadProps(__spreadValues({
      suppressHydrationWarning: true,
      className: cn("tabular-nums select-none", className)
    }, props), {
      children: value ? value.toLocaleDateString(locale, resolvedFormat) : "--/--/--"
    })
  );
};
export {
  AddNewButton,
  Button,
  Calendar,
  CalendarDayButton,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CoreBackButton,
  DEFAULT_TIMEZONE,
  DataList,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DurationStats,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyState,
  EmptyTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  FormField,
  FormSection,
  HaloButton,
  Input,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Label,
  LiveTime,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  QrScanner,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Spinner,
  Switch,
  TIMEZONES,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextInput,
  Time,
  TimePicker,
  TimezoneSelect,
  Toaster,
  Today,
  buttonVariants,
  cn,
  formatClock,
  formatDuration,
  formatOffset,
  formatTimezoneLabel,
  getActiveDuration,
  reduceTimeIntervals,
  tabsListVariants,
  toLocalDate,
  toUTCDateString,
  transformToUTCDate
};
//# sourceMappingURL=index.js.map