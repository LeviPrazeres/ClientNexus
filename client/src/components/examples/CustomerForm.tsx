import { CustomerForm } from "../CustomerForm";

export default function CustomerFormExample() {
  return (
    <CustomerForm
      onSubmit={(data) => console.log("Form submitted:", data)}
    />
  );
}
