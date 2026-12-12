Please review and refactor the existing Header implementation.

Follow these requirements:

### 1. Use Tailwind CSS
- Use Tailwind CSS utility classes for styling wherever possible.
- Avoid writing unnecessary custom CSS.
- Keep the styling clean and consistent.
- Do not mix multiple styling approaches unnecessarily.

### 2. Use Existing CSS Variables
- Always use the centralized CSS variables defined in the project.
- Do not hardcode color values such as `#000`, `#fff`, or other hexadecimal colors directly in components.
- For example, instead of writing `text-[#000]`, use the existing `text-white` or appropriate project color utility if it represents the required color.
- Use the existing theme variables for text, backgrounds, borders and other colors.
- If a required variable is missing, add it to the common variables file instead of repeating hardcoded values.

### 3. Header Component Folder Structure
Currently, the Header implementation contains three components.

Organize all three Header components inside a dedicated `Header` folder.

Expected structure:

```text
src/
└── components/
    └── Header/
        ├── Header.jsx
        ├── HeaderMenu.jsx
        ├── HeaderActions.jsx
        └── index.js
```

Use the actual names of the three existing components if they are different. Do not create unnecessary additional components.

Keep all Header-related files together.

### 4. Code Organization
- Keep components reusable.
- Use meaningful component names.
- Keep imports and exports organized.
- Update all import paths after moving files.
- Remove duplicate or unused CSS.
- Do not break existing functionality.

### 5. Important
- Do not change the existing Header design.
- Do not change the original font family, colors, spacing, dimensions or icons.
- Do not redesign anything.
- Preserve the existing visual appearance exactly.
- Only improve the code structure and styling implementation as requested.

Before making changes, inspect the existing Header files and understand their dependencies. Then refactor them carefully.

After completion, verify that the Header still works correctly and looks the same as before.
