import { Layout } from "@/shared/layout";
import { UsageForm } from "@/shared/components/ui/usage-form.tsx";
import { useAbstractButtonsFactory } from "@/patterns/abstract-factory/model";

export const AbstractFactoryPattern = () => {
  const abstractFactory = useAbstractButtonsFactory();

  const factory = abstractFactory.mac();

  const SubmitButton = factory.createSubmit();
  const DestructiveButton = factory.createDestructive();

  return (
    <Layout patternName="Abstract Factory">
      <UsageForm>
        <UsageForm.Form className="flex gap-2 flex-col">
          <UsageForm.Title>Mac</UsageForm.Title>
          <UsageForm.Box className='flex gap-2'>
          <SubmitButton>Submit Button</SubmitButton>
          <DestructiveButton>Destructive Button</DestructiveButton>
          </UsageForm.Box>
        </UsageForm.Form>
      </UsageForm>
    </Layout>
  );
};
