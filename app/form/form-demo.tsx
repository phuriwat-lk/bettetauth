"use client";

import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "กรุณากรอกชื่อสินค้า")
    .max(100, "ชื่อสินค้ายาวเกินไป"),
  price: z.coerce
    .number()
    .positive("ราคาต้องมากกว่า 0")
    .max(1_000_000, "ราคาสูงเกินขอบเขตที่กำหนด"),
  description: z
    .string()
});

type FormValues = {
  name: string;
  price: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmittedValues = z.infer<typeof formSchema>;

const initialValues: FormValues = {
  name: "",
  price: "",
  description: "",
};

export function FormDemo() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedValues, setSubmittedValues] = useState<SubmittedValues | null>(null);
  const [statusMessage, setStatusMessage] = useState("กรอกข้อมูลแล้วกดปุ่มเพื่อดูผลลัพธ์");

  function updateValue(field: keyof FormValues, value: string) {
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: undefined,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationResult = formSchema.safeParse(values);

    if (!validationResult.success) {
      const fieldErrors = validationResult.error.flatten().fieldErrors;

      setErrors({
        name: fieldErrors.name?.[0],
        price: fieldErrors.price?.[0],
        description: fieldErrors.description?.[0],
      });
      setSubmittedValues(null);
      setStatusMessage("ยังบันทึกไม่ได้ กรุณาตรวจสอบข้อมูลที่กรอก");
      return;
    }

    setErrors({});
    setSubmittedValues(validationResult.data);
    setStatusMessage("บันทึกข้อมูลสำเร็จ");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="border-white/10 bg-white/85 shadow-2xl shadow-orange-950/10 backdrop-blur">
        <CardHeader>
          <CardTitle>Product Form</CardTitle>
          <CardDescription>
            กรอกชื่อ ราคา และรายละเอียดสินค้า จากนั้นกดปุ่มเพื่อ validate และแสดงผลข้อมูล
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={values.name}
                onChange={(event) => updateValue("name", event.target.value)}
                placeholder="เช่น Premium Matcha"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name ? (
                <p id="name-error" className="text-sm text-red-600">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input
                id="price"
                name="price"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={values.price}
                onChange={(event) => updateValue("price", event.target.value)}
                placeholder="เช่น 149"
                aria-invalid={Boolean(errors.price)}
                aria-describedby={errors.price ? "price-error" : undefined}
              />
              {errors.price ? (
                <p id="price-error" className="text-sm text-red-600">
                  {errors.price}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                name="description"
                value={values.description}
                onChange={(event) => updateValue("description", event.target.value)}
                placeholder="อธิบายสินค้าโดยย่อ"
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? "description-error" : undefined}
                className="flex min-h-32 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
              />
              {errors.description ? (
                <p id="description-error" className="text-sm text-red-600">
                  {errors.description}
                </p>
              ) : null}
            </div>

            <Button type="submit" size="lg" className="w-full bg-orange-500 text-white hover:bg-orange-400">
              ส่งข้อมูล
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-orange-200/70 bg-white/70 shadow-xl shadow-orange-950/5 backdrop-blur">
        <CardHeader>
          <CardTitle>Submitted Result</CardTitle>
          <CardDescription>{statusMessage}</CardDescription>
        </CardHeader>
        <CardContent>
          {submittedValues ? (
            <div className="space-y-4 rounded-2xl border border-orange-200 bg-orange-50/80 p-5 text-sm text-zinc-700">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-orange-500">
                  Name
                </p>
                <p className="mt-1 text-base font-semibold text-zinc-950">{submittedValues.name}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-orange-500">
                  Price
                </p>
                <p className="mt-1 text-base font-semibold text-zinc-950">
                  {submittedValues.price.toLocaleString("th-TH", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-orange-500">
                  Description
                </p>
                <p className="mt-1 leading-7 text-zinc-800">{submittedValues.description}</p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-5 text-sm leading-6 text-zinc-500">
              เมื่อกรอกข้อมูลถูกต้องแล้ว รายละเอียดที่ submit จะถูกแสดงที่ด้านขวานี้
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}