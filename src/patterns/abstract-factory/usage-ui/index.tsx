import { Layout } from "@/shared/layout";
import { UsageForm } from "@/shared/components/ui/usage-form.tsx";

import { useButtonFactory } from "@/patterns/abstract-factory/model";

export const AbstractFactoryPattern = () => {
  const factory = useButtonFactory();

  const SubmitButton = factory.createSubmit();
  const DestructiveButton = factory.createDestructive();

  return (
    <Layout patternName="Abstract Factory">
      <UsageForm>
        <UsageForm.Actions></UsageForm.Actions>
        <UsageForm.Form className="flex gap-2">
          <SubmitButton>Submit Button</SubmitButton>
          <DestructiveButton>Destructive Button</DestructiveButton>
        </UsageForm.Form>
      </UsageForm>
    </Layout>
  );
};
