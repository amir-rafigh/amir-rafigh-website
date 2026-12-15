import { BusinessCard } from "@/app/(english)/card/business-card";

export { persianMetadata as metadata } from "@/app/(english)/card/business-card";

export default function PersianCardPage() {
  return <BusinessCard theme="minimal" locale="fa" />;
}
