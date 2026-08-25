import { Field, Input } from 'cascadian-design';

export const WithHint = () => (
  <Field label="Process identifier" htmlFor="pid" hint="ISO/IEC/IEEE 12207:2026 clause numbering.">
    <Input id="pid" mono defaultValue="6.4.2" />
  </Field>
);

export const WithError = () => (
  <Field label="Process identifier" htmlFor="pid2" error="Clause number not found.">
    <Input id="pid2" mono defaultValue="6.9.9" invalid />
  </Field>
);
