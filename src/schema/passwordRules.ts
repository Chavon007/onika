export interface PasswordRule {
  id: string;
  label: string;
  test: (value: string) => boolean;
}
export const passwordRules: PasswordRule[] = [
  {
    id: "length",
    label: "At least 8 character",
    test: (v: string) => v.length >= 8,
  },
  {
    id: "upper",
    label: "One uppercase letter (A-Z)",
    test: (v: string) => /[A-Z]/.test(v),
  },
  {
    id: "lower",
    label: "One lowercase letter (a-z)",
    test: (v: string) => /[a-z]/.test(v),
  },
  {
    id: "number",
    label: "One number (0-9)",
    test: (v: string) => /\d/.test(v),
  },
  {
    id: "special",
    label: "One special character (!@#$%...)",
    test: (v: string) => /[^A-Za-z0-9]/.test(v),
  },
];
