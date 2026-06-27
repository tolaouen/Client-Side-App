// components/shared/form/FormArrayInput.tsx
import React from "react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";
import { Control, FieldValues, Path } from "react-hook-form";

interface FormArrayInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  require?: string;
}

export function FormArrayInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  require,
}: FormArrayInputProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-lg">
            {label} {require && <span className="text-red-500">{require}</span>}
          </FormLabel>
          <FormControl>
            <div className="space-y-2 flex items-center">
              {Array.isArray(field.value) && field.value.map((item: string, index: number) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder={placeholder}
                    className="py-6 rounded-sm"
                    value={item || ""}
                    onChange={(e) => {
                      const newArray = [...(field.value as string[])];
                      newArray[index] = e.target.value;
                      field.onChange(newArray);
                    }}
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    className="rounded-sm"
                    size="sm"
                    onClick={() => {
                      const newArray = (field.value as string[]).filter(
                        (_: string, i: number) => i !== index
                      );
                      field.onChange(newArray);
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                className="rounded-sm bg-blue-500"
                size="sm"
                onClick={() => field.onChange([...(field.value || []), ""])}
              >
                <Plus className="h-4 w-4 mr-2" />
               Add
              </Button>
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}