import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Control, FieldValues, Path } from "react-hook-form"

type Option<T = any> = {
  label: string
  value: T
}

type FormSelectProps<
  TFieldValues extends FieldValues,
  TValue = any
> = {
  control: Control<TFieldValues>
  name: Path<TFieldValues>
  label: string
  placeholder?: string
  options: Option<TValue>[]
}

export function FormSelect<
  TFieldValues extends FieldValues,
  TValue = any
>({
  control,
  name,
  label,
  placeholder,
  options,
}: FormSelectProps<TFieldValues, TValue>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem>
            <FormLabel className="text-lg">
              {label}
            </FormLabel>

            <Select
              value={
                field.value !== undefined
                  ? String(field.value)
                  : ""
              }
              onValueChange={(selectedValue) => {
                const selectedOption = options.find(
                  (option) =>
                    String(option.value) === selectedValue
                )

                field.onChange(selectedOption?.value)
              }}
            >
              <FormControl>
                <SelectTrigger className="w-full py-6">
                  <SelectValue
                    placeholder={placeholder}
                  />
                </SelectTrigger>
              </FormControl>

              <SelectContent>
                {options.map((option) => (
                  <SelectItem
                    key={String(option.value)}
                    value={String(option.value)}
                  >
                    {option.label}
                  </SelectItem>
                ))} 
              </SelectContent>
            </Select>

            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}