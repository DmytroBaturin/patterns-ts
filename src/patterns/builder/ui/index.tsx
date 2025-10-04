import { Layout } from "@/shared/layout";
import { Color, Engine, useBuilderModel } from "../model";
import { Button } from "@/shared/components/ui/button.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select.tsx";

const colors: Color[] = ["red", "green", "blue"];

const engine: Engine[] = ["V8", "V18"];

export const BuilderPattern = () => {
  const { draft, car, builder: carBuilder } = useBuilderModel();

  return (
    <Layout patternName={"Builder"}>
      <div className="flex flex-col gap-2 items-center justify-center">
        <div className="flex gap-2">
          <div className="flex flex-col gap-2">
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
          </div>
          <div className="bg-secondary min-w-[300px] justify-center flex flex-col gap-4 p-4 rounded-lg">
            <span className="font-bold uppercase text-[14px]">Car draft</span>
            <pre className="text-[12px]">{JSON.stringify(draft, null, 2)}</pre>
            <div className="flex flex-col gap-1">
              <Button onClick={() => carBuilder().build()}>Create car</Button>
              <Button
                variant="destructive"
                onClick={() => carBuilder().resetDraft()}
              >
                Reset
              </Button>
            </div>
          </div>
          <div className="bg-secondary min-w-[300px] flex flex-col gap-4 p-4 rounded-lg">
            <span className="font-bold uppercase text-[14px]">Created car</span>
            <div className="flex h-full flex-col items-center justify-center">
              <pre className="text-[14px]">{JSON.stringify(car, null, 2)}</pre>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
