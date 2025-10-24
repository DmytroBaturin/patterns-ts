import { Layout } from "@/shared/layout";
import { useBuilderModel } from "../model/zustand.ts";
import { Button } from "@/shared/components/ui/button.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select.tsx";
import { Color, Engine } from "@/patterns/builder/types";
import { UsageForm } from "@/shared/components/ui/usage-form.tsx";

const colors: Color[] = ["red", "green", "blue"];
const engine: Engine[] = ["V8", "V18"];

export const BuilderPattern = () => {
  const { draft, car, builder: carBuilder } = useBuilderModel();

  return (
    <Layout patternName={"Builder"}>
      <UsageForm className="flex flex-col gap-2 items-center justify-center">
        <UsageForm.Box className="flex flex-col gap-2">
          <Select
            onValueChange={(value: Color) => {
              carBuilder().setColor(value);
            }}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Car colors" />
            </SelectTrigger>
            <SelectContent>
              {colors.map((item) => (
                <SelectItem value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            onValueChange={(value: Engine) => {
              carBuilder().setEngine(value);
            }}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Car engine" />
            </SelectTrigger>
            <SelectContent>
              {engine.map((item) => (
                <SelectItem value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="secondary"
            onClick={() => {
              carBuilder().setSpoiler(true);
            }}
          >
            Add Spoiler
          </Button>
        </UsageForm.Box>
        <UsageForm.Form className="flex gap-2">
          <UsageForm.Box className="flex bg-black/[3%] p-4 rounded-xl max-w-[200px] flex-col gap-4">
            <UsageForm.Title className="font-bold uppercase text-[14px]">
              Car draft
            </UsageForm.Title>
            <UsageForm.Box>
              <pre className="text-[12px]">
                {JSON.stringify(draft, null, 2)}
              </pre>
            </UsageForm.Box>
            <UsageForm.Actions className="flex flex-col gap-1">
              <Button onClick={() => carBuilder().build()}>Create car</Button>
              <Button
                variant="destructive"
                onClick={() => carBuilder().resetDraft()}
              >
                Reset
              </Button>
            </UsageForm.Actions>
          </UsageForm.Box>
          <UsageForm.Box className="flex bg-black/[3%] p-4 rounded-xl max-w-[200px] flex-col gap-4">
            <UsageForm.Title className="font-bold uppercase text-[14px]">
              Car draft
            </UsageForm.Title>
            <UsageForm.Box>
              <pre className="text-[12px]"> {JSON.stringify(car, null, 2)}</pre>
            </UsageForm.Box>
          </UsageForm.Box>
        </UsageForm.Form>
      </UsageForm>
    </Layout>
  );
};
