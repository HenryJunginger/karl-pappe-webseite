"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { kontaktSchema, type KontaktFormData } from "@/lib/schemas";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KontaktFormData>({
    resolver: zodResolver(kontaktSchema),
    defaultValues: { dsgvo: false },
  });

  const dsgvo = watch("dsgvo");

  async function onSubmit(data: KontaktFormData) {
    // TODO: Replace with actual form submission
    console.log("Formular-Daten:", data);
    await new Promise((r) => setTimeout(r, 500));
    toast.success("Ihre Anfrage wurde gesendet!", {
      description: "Wir melden uns baldmöglichst bei Ihnen.",
    });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">
            Name <span className="text-primary">*</span>
          </Label>
          <Input
            id="name"
            placeholder="Max Mustermann"
            {...register("name")}
            className={errors.name ? "border-destructive" : ""}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="firma">Firma (optional)</Label>
          <Input
            id="firma"
            placeholder="Musterfirma GmbH"
            {...register("firma")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            E-Mail <span className="text-primary">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="info@beispiel.de"
            {...register("email")}
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="telefon">Telefon (optional)</Label>
          <Input
            id="telefon"
            type="tel"
            placeholder="07327 / 000000"
            {...register("telefon")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="betreff">
          Betreff <span className="text-primary">*</span>
        </Label>
        <Select
          onValueChange={(val) =>
            setValue("betreff", val as KontaktFormData["betreff"], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger
            id="betreff"
            className={errors.betreff ? "border-destructive" : ""}
          >
            <SelectValue placeholder="Bitte wählen..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Hochbau">Hochbau</SelectItem>
            <SelectItem value="Tiefbau">Tiefbau</SelectItem>
            <SelectItem value="Komplettbau">Komplettbau</SelectItem>
            <SelectItem value="Sonstiges">Sonstiges</SelectItem>
          </SelectContent>
        </Select>
        {errors.betreff && (
          <p className="text-sm text-destructive">{errors.betreff.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="nachricht">
          Nachricht <span className="text-primary">*</span>
        </Label>
        <Textarea
          id="nachricht"
          rows={5}
          placeholder="Beschreiben Sie Ihr Bauvorhaben..."
          {...register("nachricht")}
          className={errors.nachricht ? "border-destructive" : ""}
        />
        {errors.nachricht && (
          <p className="text-sm text-destructive">{errors.nachricht.message}</p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="dsgvo"
          checked={dsgvo}
          onCheckedChange={(checked) =>
            setValue("dsgvo", !!checked, { shouldValidate: true })
          }
          className={errors.dsgvo ? "border-destructive" : ""}
        />
        <div className="space-y-1">
          <Label htmlFor="dsgvo" className="text-sm font-normal leading-snug cursor-pointer">
            Ich habe die{" "}
            <Link href="/datenschutz" className="text-primary underline">
              Datenschutzerklärung
            </Link>{" "}
            gelesen und bin mit der Verarbeitung meiner Daten einverstanden.{" "}
            <span className="text-primary">*</span>
          </Label>
          {errors.dsgvo && (
            <p className="text-sm text-destructive">{errors.dsgvo.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full md:w-auto inline-flex items-center justify-center px-10 py-4 bg-primary text-white font-bold uppercase tracking-wide text-sm hover:bg-[#B8430A] disabled:opacity-60 transition-colors duration-200"
      >
        {isSubmitting ? "Wird gesendet..." : "Anfrage absenden"}
      </button>
    </form>
  );
}
