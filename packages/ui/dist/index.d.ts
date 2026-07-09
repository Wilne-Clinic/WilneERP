import { ClassValue } from 'clsx';
import * as React$1 from 'react';
import React__default, { ReactNode } from 'react';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { Button as Button$1 } from '@base-ui/react/button';
import { VariantProps } from 'class-variance-authority';
import { DayPicker, DayButton, Locale } from '@daypicker/react';
import { Dialog as Dialog$1 } from '@base-ui/react/dialog';
import { Menu } from '@base-ui/react/menu';
import { OTPInput } from 'input-otp';
import { Popover as Popover$1 } from '@base-ui/react/popover';
import { Select as Select$1 } from '@base-ui/react/select';
import { Separator as Separator$1 } from '@base-ui/react/separator';
import { ToasterProps } from 'sonner';
import { Switch as Switch$1 } from '@base-ui/react/switch';
import { Tabs as Tabs$1 } from '@base-ui/react/tabs';

declare function cn(...inputs: ClassValue[]): string;

declare const transformToUTCDate: (localDate: Date) => Date;
declare const toUTCDateString: (d: Date) => string;
declare const toLocalDate: (at: Date, timezoneOffsetHours: number) => Date;
interface ITimeIntervals {
    start: Date;
    msIntervals: number[];
    end?: Date;
    isActive?: boolean;
}
declare const reduceTimeIntervals: (intervals: ITimeIntervals) => {
    isActive: boolean;
    start: Date;
    end?: Date;
}[];
declare const getActiveDuration: (timeIntervals: ITimeIntervals, now?: Date) => number;
declare const formatDuration: (ms: number, withSeconds?: boolean) => string;
declare const formatClock: (ms: number) => string;

declare const buttonVariants: (props?: ({
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link" | null | undefined;
    size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function Button({ className, variant, size, ...props }: Button$1.Props & VariantProps<typeof buttonVariants>): React$1.JSX.Element;

declare function Calendar({ className, classNames, showOutsideDays, captionLayout, buttonVariant, locale, formatters, components, ...props }: React$1.ComponentProps<typeof DayPicker> & {
    buttonVariant?: React$1.ComponentProps<typeof Button>["variant"];
}): React$1.JSX.Element;
declare function CalendarDayButton({ className, day, modifiers, locale, ...props }: React$1.ComponentProps<typeof DayButton> & {
    locale?: Partial<Locale>;
}): React$1.JSX.Element;

declare function Card({ className, size, ...props }: React$1.ComponentProps<"div"> & {
    size?: "default" | "sm";
}): React$1.JSX.Element;
declare function CardHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function CardTitle({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function CardDescription({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function CardAction({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function CardContent({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function CardFooter({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;

declare function Dialog({ ...props }: Dialog$1.Root.Props): React$1.JSX.Element;
declare function DialogTrigger({ ...props }: Dialog$1.Trigger.Props): React$1.JSX.Element;
declare function DialogPortal({ ...props }: Dialog$1.Portal.Props): React$1.JSX.Element;
declare function DialogClose({ ...props }: Dialog$1.Close.Props): React$1.JSX.Element;
declare function DialogOverlay({ className, ...props }: Dialog$1.Backdrop.Props): React$1.JSX.Element;
declare function DialogContent({ className, children, showCloseButton, ...props }: Dialog$1.Popup.Props & {
    showCloseButton?: boolean;
}): React$1.JSX.Element;
declare function DialogHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function DialogFooter({ className, showCloseButton, children, ...props }: React$1.ComponentProps<"div"> & {
    showCloseButton?: boolean;
}): React$1.JSX.Element;
declare function DialogTitle({ className, ...props }: Dialog$1.Title.Props): React$1.JSX.Element;
declare function DialogDescription({ className, ...props }: Dialog$1.Description.Props): React$1.JSX.Element;

declare function DropdownMenu({ ...props }: Menu.Root.Props): React$1.JSX.Element;
declare function DropdownMenuPortal({ ...props }: Menu.Portal.Props): React$1.JSX.Element;
declare function DropdownMenuTrigger({ ...props }: Menu.Trigger.Props): React$1.JSX.Element;
declare function DropdownMenuContent({ align, alignOffset, side, sideOffset, className, ...props }: Menu.Popup.Props & Pick<Menu.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">): React$1.JSX.Element;
declare function DropdownMenuGroup({ ...props }: Menu.Group.Props): React$1.JSX.Element;
declare function DropdownMenuLabel({ className, inset, ...props }: Menu.GroupLabel.Props & {
    inset?: boolean;
}): React$1.JSX.Element;
declare function DropdownMenuItem({ className, inset, variant, ...props }: Menu.Item.Props & {
    inset?: boolean;
    variant?: "default" | "destructive";
}): React$1.JSX.Element;
declare function DropdownMenuSub({ ...props }: Menu.SubmenuRoot.Props): React$1.JSX.Element;
declare function DropdownMenuSubTrigger({ className, inset, children, ...props }: Menu.SubmenuTrigger.Props & {
    inset?: boolean;
}): React$1.JSX.Element;
declare function DropdownMenuSubContent({ align, alignOffset, side, sideOffset, className, ...props }: React$1.ComponentProps<typeof DropdownMenuContent>): React$1.JSX.Element;
declare function DropdownMenuCheckboxItem({ className, children, checked, inset, ...props }: Menu.CheckboxItem.Props & {
    inset?: boolean;
}): React$1.JSX.Element;
declare function DropdownMenuRadioGroup({ ...props }: Menu.RadioGroup.Props): React$1.JSX.Element;
declare function DropdownMenuRadioItem({ className, children, inset, ...props }: Menu.RadioItem.Props & {
    inset?: boolean;
}): React$1.JSX.Element;
declare function DropdownMenuSeparator({ className, ...props }: Menu.Separator.Props): React$1.JSX.Element;
declare function DropdownMenuShortcut({ className, ...props }: React$1.ComponentProps<"span">): React$1.JSX.Element;

declare function Empty({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare function EmptyHeader({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare const emptyMediaVariants: (props?: ({
    variant?: "default" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function EmptyMedia({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>): React$1.JSX.Element;
declare function EmptyTitle({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare function EmptyDescription({ className, ...props }: React.ComponentProps<"p">): React$1.JSX.Element;
declare function EmptyContent({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;

declare function Label({ className, ...props }: React$1.ComponentProps<"label">): React$1.JSX.Element;

declare function FieldSet({ className, ...props }: React.ComponentProps<"fieldset">): React$1.JSX.Element;
declare function FieldLegend({ className, variant, ...props }: React.ComponentProps<"legend"> & {
    variant?: "legend" | "label";
}): React$1.JSX.Element;
declare function FieldGroup({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare const fieldVariants: (props?: ({
    orientation?: "horizontal" | "vertical" | "responsive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function Field({ className, orientation, ...props }: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>): React$1.JSX.Element;
declare function FieldContent({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>): React$1.JSX.Element;
declare function FieldTitle({ className, ...props }: React.ComponentProps<"div">): React$1.JSX.Element;
declare function FieldDescription({ className, ...props }: React.ComponentProps<"p">): React$1.JSX.Element;
declare function FieldSeparator({ children, className, ...props }: React.ComponentProps<"div"> & {
    children?: React.ReactNode;
}): React$1.JSX.Element;
declare function FieldError({ className, children, errors, ...props }: React.ComponentProps<"div"> & {
    errors?: Array<{
        message?: string;
    } | undefined>;
}): React$1.JSX.Element | null;

declare function InputOTP({ className, containerClassName, ...props }: React$1.ComponentProps<typeof OTPInput> & {
    containerClassName?: string;
}): React$1.JSX.Element;
declare function InputOTPGroup({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function InputOTPSlot({ index, className, ...props }: React$1.ComponentProps<"div"> & {
    index: number;
}): React$1.JSX.Element;
declare function InputOTPSeparator({ ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;

declare function Input({ className, type, ...props }: React$1.ComponentProps<"input">): React$1.JSX.Element;

declare function Popover({ ...props }: Popover$1.Root.Props): React$1.JSX.Element;
declare function PopoverTrigger({ ...props }: Popover$1.Trigger.Props): React$1.JSX.Element;
declare function PopoverContent({ className, align, alignOffset, side, sideOffset, ...props }: Popover$1.Popup.Props & Pick<Popover$1.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">): React$1.JSX.Element;
declare function PopoverHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function PopoverTitle({ className, ...props }: Popover$1.Title.Props): React$1.JSX.Element;
declare function PopoverDescription({ className, ...props }: Popover$1.Description.Props): React$1.JSX.Element;

declare const Select: typeof Select$1.Root;
declare function SelectGroup({ className, ...props }: Select$1.Group.Props): React$1.JSX.Element;
declare function SelectValue({ className, ...props }: Select$1.Value.Props): React$1.JSX.Element;
declare function SelectTrigger({ className, size, children, ...props }: Select$1.Trigger.Props & {
    size?: "sm" | "default";
}): React$1.JSX.Element;
declare function SelectContent({ className, children, side, sideOffset, align, alignOffset, alignItemWithTrigger, ...props }: Select$1.Popup.Props & Pick<Select$1.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger">): React$1.JSX.Element;
declare function SelectLabel({ className, ...props }: Select$1.GroupLabel.Props): React$1.JSX.Element;
declare function SelectItem({ className, children, ...props }: Select$1.Item.Props): React$1.JSX.Element;
declare function SelectSeparator({ className, ...props }: Select$1.Separator.Props): React$1.JSX.Element;
declare function SelectScrollUpButton({ className, ...props }: React$1.ComponentProps<typeof Select$1.ScrollUpArrow>): React$1.JSX.Element;
declare function SelectScrollDownButton({ className, ...props }: React$1.ComponentProps<typeof Select$1.ScrollDownArrow>): React$1.JSX.Element;

declare function Separator({ className, orientation, ...props }: Separator$1.Props): React$1.JSX.Element;

declare function Sheet({ ...props }: Dialog$1.Root.Props): React$1.JSX.Element;
declare function SheetTrigger({ ...props }: Dialog$1.Trigger.Props): React$1.JSX.Element;
declare function SheetClose({ ...props }: Dialog$1.Close.Props): React$1.JSX.Element;
declare function SheetContent({ className, children, side, showCloseButton, ...props }: Dialog$1.Popup.Props & {
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
}): React$1.JSX.Element;
declare function SheetHeader({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function SheetFooter({ className, ...props }: React$1.ComponentProps<"div">): React$1.JSX.Element;
declare function SheetTitle({ className, ...props }: Dialog$1.Title.Props): React$1.JSX.Element;
declare function SheetDescription({ className, ...props }: Dialog$1.Description.Props): React$1.JSX.Element;

declare const Toaster: (props: ToasterProps) => React$1.JSX.Element;

declare function Spinner({ className, ...props }: React.ComponentProps<"svg">): React$1.JSX.Element;

declare function Switch({ className, size, ...props }: Switch$1.Root.Props & {
    size?: "sm" | "default";
}): React$1.JSX.Element;

declare function Tabs({ className, orientation, ...props }: Tabs$1.Root.Props): React$1.JSX.Element;
declare const tabsListVariants: (props?: ({
    variant?: "default" | "line" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare function TabsList({ className, variant, ...props }: Tabs$1.List.Props & VariantProps<typeof tabsListVariants>): React$1.JSX.Element;
declare function TabsTrigger({ className, ...props }: Tabs$1.Tab.Props): React$1.JSX.Element;
declare function TabsContent({ className, ...props }: Tabs$1.Panel.Props): React$1.JSX.Element;

interface ITextInputProps extends React$1.ComponentProps<"input"> {
    icon?: React$1.ReactNode;
}
declare const TextInput: ({ className, type, icon, ...props }: ITextInputProps) => React$1.JSX.Element;

interface IAddNewButtonProps extends React__default.ComponentPropsWithoutRef<typeof Button> {
    label: string;
}
declare const AddNewButton: ({ label, className, ...props }: IAddNewButtonProps) => React__default.JSX.Element;

type IBackButtonProps = React__default.ComponentPropsWithoutRef<typeof Button>;
declare const CoreBackButton: ({ variant, size, className, children, ...props }: IBackButtonProps) => React__default.JSX.Element;

interface IDataListColumn<T> {
    key: string;
    label: string;
    render: (item: T) => ReactNode;
    align?: "left" | "right" | "center";
    className?: string;
    /** Always shown and excluded from the column picker. */
    pinned?: boolean;
    /** Whether the column is shown by default in the column picker. */
    defaultVisible?: boolean;
}
interface IDataListProps<T> {
    list: T[];
    columns: IDataListColumn<T>[];
    onItemClick?: (item: T) => void;
    className?: string;
    empty?: ReactNode;
}
declare const DataList: <T extends {
    _id: string;
}>({ list, columns, onItemClick, className, empty, }: IDataListProps<T>) => React$1.JSX.Element;

declare const DatePicker: ({ date, placeholder, onChange, invalid, className, }: {
    date: Date | undefined;
    placeholder: string;
    onChange: (date: Date | undefined) => void;
    invalid?: boolean;
    className?: string;
}) => React$1.JSX.Element;

interface IDurationStatsProps {
    now: Date;
    timeIntervals: ITimeIntervals | null;
    startLabel?: string;
    durationLabel?: string;
    withSeconds?: boolean;
    className?: string;
    timeFormat?: Intl.DateTimeFormatOptions;
    locale?: string;
}
declare const DurationStats: ({ now, timeIntervals, startLabel, durationLabel, withSeconds, className, timeFormat, locale, }: IDurationStatsProps) => React$1.JSX.Element;

interface IEmptyStateProps {
    title: string;
    subtitle?: string;
    onNew?: () => void;
    newLabel?: string;
    className?: string;
}
declare const EmptyState: ({ title, subtitle, onNew, newLabel, className, }: IEmptyStateProps) => React$1.JSX.Element;

interface IFormFieldProps {
    label: string;
    htmlFor?: string;
    required?: boolean;
    invalid?: boolean;
    children: ReactNode;
    className?: string;
}
declare const FormField: ({ label, htmlFor, required, invalid, children, className }: IFormFieldProps) => React$1.JSX.Element;

interface IFormSectionProps {
    title: string;
    children: ReactNode;
    className?: string;
}
declare const FormSection: ({ title, children, className }: IFormSectionProps) => React$1.JSX.Element;

interface IHaloButtonProps extends React.ComponentPropsWithoutRef<"button"> {
}
declare const HaloButton: ({ className, children, ...props }: IHaloButtonProps) => React$1.JSX.Element;

interface ITimeProps extends React.ComponentProps<"time"> {
    value: Date | null;
    timeFormat?: Intl.DateTimeFormatOptions;
    locale?: string;
}
declare const Time: ({ value, timeFormat, locale, className, ...props }: ITimeProps) => React$1.JSX.Element;

interface ILiveTimeProps extends Omit<ITimeProps, "value"> {
}
declare const LiveTime: (props: ILiveTimeProps) => React$1.JSX.Element;

interface IQrScannerProps {
    onScan: (value: string) => void;
    className?: string;
}
declare const QrScanner: ({ onScan, className }: IQrScannerProps) => React$1.JSX.Element;

type TimePickerProps = {
    value?: string;
    onChange?: (value: string) => void;
    mode?: "12HR" | "24HR";
    minuteStep?: number;
    showIcon?: boolean;
    disabled?: boolean;
    className?: string;
    "aria-label"?: string;
};
declare const TimePicker: ({ value, onChange, mode, minuteStep, showIcon, disabled, className, "aria-label": ariaLabel, }: TimePickerProps) => React$1.JSX.Element;

declare const DEFAULT_TIMEZONE = 7;
/**
 * UTC offsets (in hours) paired with a representative major city. Stored in the
 * database as the numeric `value` (e.g. { timezone: 7 }). Fractional offsets
 * cover the half/quarter-hour zones that real regions use.
 */
declare const TIMEZONES: {
    value: number;
    city: string;
}[];
/** Formats a numeric offset as a UTC label, e.g. 7 -> "UTC+7", 5.5 -> "UTC+5:30", 0 -> "UTC". */
declare function formatOffset(offset: number): string;
/** Full option label, e.g. "(UTC+7) - Bangkok". */
declare function formatTimezoneLabel(value: number, city: string): string;
type TimezoneSelectProps = {
    value?: number;
    onChange?: (value: number) => void;
    disabled?: boolean;
    className?: string;
    placeholder?: string;
    "aria-label"?: string;
};
declare const TimezoneSelect: ({ value, onChange, disabled, className, placeholder, "aria-label": ariaLabel, }: TimezoneSelectProps) => React$1.JSX.Element;

interface ITodayProps extends React.ComponentProps<"time"> {
    value: Date | null;
    dateFormat?: Intl.DateTimeFormatOptions;
    locale?: string;
}
declare const Today: ({ value, dateFormat, locale, className, ...props }: ITodayProps) => React$1.JSX.Element;

export { AddNewButton, Button, Calendar, CalendarDayButton, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, CoreBackButton, DEFAULT_TIMEZONE, DataList, DatePicker, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, DurationStats, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyState, EmptyTitle, Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet, FieldTitle, FormField, FormSection, HaloButton, type IAddNewButtonProps, type IBackButtonProps, type IDataListColumn, type IDurationStatsProps, type IHaloButtonProps, type ILiveTimeProps, type IQrScannerProps, type ITimeIntervals, type ITimeProps, type ITodayProps, Input, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, Label, LiveTime, Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger, QrScanner, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, Separator, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Spinner, Switch, TIMEZONES, Tabs, TabsContent, TabsList, TabsTrigger, TextInput, Time, TimePicker, TimezoneSelect, Toaster, Today, buttonVariants, cn, formatClock, formatDuration, formatOffset, formatTimezoneLabel, getActiveDuration, reduceTimeIntervals, tabsListVariants, toLocalDate, toUTCDateString, transformToUTCDate };
