import { DATE_WINDOWS, DECLARATION } from "@insure/shared";
import { Controller, useFormContext } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";

import { DateField } from "./date-field";
import { describedBy, errorId } from "./form";
import type { LeadFormValues } from "./form";

export const PolicyStep = () => {
  const { control } = useFormContext<LeadFormValues>();

  return (
    <FieldGroup>
      <section className="flex flex-col gap-5">
        <DateField
          name="policy.startDate"
          label="When do you want the policy to start?"
          description="Any day from today up to 30 days ahead."
          window={DATE_WINDOWS.policyStart}
        />
      </section>

      <Separator />

      <Controller
        control={control}
        name="consent"
        render={({ field, fieldState }) => (
          <Field
            orientation="horizontal"
            data-invalid={fieldState.invalid || undefined}
            className="items-start"
          >
            <Checkbox
              id="consent"
              checked={field.value}
              onCheckedChange={field.onChange}
              aria-invalid={fieldState.invalid || undefined}
              aria-describedby={describedBy(field.name, fieldState.invalid)}
              className="mt-0.5"
            />

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <FieldLabel htmlFor="consent" className="font-normal">
                I have read and agree to the following declaration:
              </FieldLabel>
              <ol className="text-muted-foreground flex list-decimal flex-col gap-2 pl-4 text-xs leading-relaxed">
                {DECLARATION.map((clause) => (
                  <li key={clause}>{clause}</li>
                ))}
              </ol>
              <FieldError
                id={errorId(field.name)}
                errors={[fieldState.error]}
              />
            </div>
          </Field>
        )}
      />
    </FieldGroup>
  );
};
