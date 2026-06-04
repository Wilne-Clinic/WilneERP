# V0 Guidelines and Rules

## Naming Conventions

### Actions (Server Actions)
- **Naming:** End with `Action` (e.g., `createEmployeeAction`, `getAllDepartmentsAction`)
- **Parameters:** Use `params` for function arguments, not `props`
- **Location:** `src/features/{domain}/actions/`

```typescript
// Good
export const createEmployeeAction = async (params: CreateEmployeeParams) => { ... }

// Bad
export const createEmployee = async (props: CreateEmployeeProps) => { ... }
```

### Components
- **Parameters:** Use `props` for component arguments
- **Location:** 
  - Shared UI: `src/components/ui/`
  - Common patterns: `src/components/common/`
  - Core layout: `src/components/core/`
  - Feature-specific: `src/features/{domain}/components/`

```typescript
// Good
export function NewDepartmentForm(props: NewDepartmentFormProps) { ... }
```

---

## Form Patterns

### Validation
- **Visual-only validation** — no error messages (avoids i18n complexity)
- Red border on invalid fields via `aria-invalid:border-destructive`
- Required indicator `*` on labels
- Tab indicator highlighting if invalid fields are on another tab

```typescript
// Track invalid fields
const [invalidFields, setInvalidFields] = useState<Set<string>>(new Set());

// Validate function returns boolean
const validate = (): boolean => {
  const invalid = new Set<string>();
  if (!formData.name.trim()) invalid.add("name");
  setInvalidFields(invalid);
  return invalid.size === 0;
};

// Pass to FormField
<FormField label="Name" required invalid={invalidFields.has("name")}>
  <Input aria-invalid={invalidFields.has("name")} ... />
</FormField>
```

### Date Handling
- Use `Date | undefined`, NOT `Date | null`
- Apply `transformToDateUTC()` before passing dates to server actions (prevents timezone bugs)

```typescript
// Good
const handleDate = (field: string, date: Date | undefined) => {
  setFormData((prev) => ({ ...prev, [field]: date }));
};

// Before server action
birthdate: transformToDateUTC(formData.birthdate!)
```

### Reusable Form Components
- Create shared form components in `features/{domain}/components/`
- Expose `save()` and `reset()` via `useImperativeHandle` for parent control
- Form handles its own state, validation, and action calls
- Reports success/failure to parent via callbacks

---

## Layout Rules

### Page Bars
- **Use CSS Grid strictly** for `PageListBar`, `PageEditBar`, `ModularBar`

### Everything Else
- **Flexbox first** — Use for most layouts
- **Grid** — Only for complex 2D layouts (e.g., form fields in 2-column responsive grid)

```typescript
// Form grid - responsive 2-column
<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
  <FormField>...</FormField>
  <FormField>...</FormField>
</div>
```

---

## UI Patterns

### New/Create Forms

| Pattern | Use Case |
|---------|----------|
| **Full Page** (`/new/page.tsx`) | Complex forms with multiple sections/tabs |
| **Dialog** | Simple forms (1-3 fields), quick creation from dropdown "New" option |

### Reusable Form Components

Create form components in `features/{module}/components/` that can be used in both pages and dialogs:

```
features/hr/components/
├── NewDepartmentForm.tsx      # Shared form logic + UI
├── NewDepartmentDialog.tsx    # Dialog wrapper for inline create
└── NewEmployeeForm.tsx        # (future) Shared employee form
```

### Select with "New" Option
- Add `__new__` value at end of options
- Opens sheet/dialog for quick creation
- After creation, add to local state and auto-select

```typescript
<SelectItem value="__new__" className="text-primary">
  <span className="flex items-center gap-1">
    <Plus className="size-3" />
    New
  </span>
</SelectItem>
```

---

## Translations (i18n)

- Use `toTranslations("namespace")` for domain-specific translations
- Use `toCommon()` for shared actions/labels
- Avoid error messages in validation (visual-only approach)

```typescript
const t = await toTranslations("hr.departments");
const c = await toCommon();

// Usage
t("title")           // "Departments"
c.actions.new()      // "New"
c.actions.save()     // "Save"
```

---

## File Structure

```
src/
├── app/hr/
│   ├── employees/
│   │   ├── page.tsx          # List page
│   │   └── new/page.tsx      # Full create page
│   └── departments/
│       ├── page.tsx
│       └── new/page.tsx
├── features/hr/
│   ├── actions/
│   │   ├── createEmployeeAction.ts
│   │   ├── createDepartmentAction.ts
│   │   └── getAllDepartmentsAction.ts
│   └── components/
│       ├── NewDepartmentForm.tsx
│       └── NewDepartmentDialog.tsx
├── services/HR/
│   ├── commands/
│   ├── events/
│   └── projections/
└── components/
    ├── ui/           # shadcn/base-ui primitives
    ├── common/       # FormField, FormSection, DatePicker
    └── core/         # PageContainer, PageContent, PageEditBar
```

---

## Code Style

- Remove unused imports after removing code usage
- Use `undefined` over `null` for optional values
- Prefer existing patterns over creating new ones
- Check existing components before creating duplicates
