import { useMutation } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { SERVICE_OPTIONS, auditRequestSchema, type AuditRequestInput } from "@/lib/audit-request";

type FieldErrors = Partial<Record<keyof AuditRequestInput, string>>;

export function AuditRequestForm() {
  const [errors, setErrors] = useState<FieldErrors>({});

  const send = useMutation({
    mutationFn: async (input: AuditRequestInput) => {
      const { error } = await supabase.from("audit_requests").insert({
        name: input.name,
        email: input.email,
        store_url: input.storeUrl === "" ? null : input.storeUrl,
        service: input.service,
        message: input.message,
      });
      if (error) throw new Error(error.message);
    },
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = auditRequestSchema.safeParse({
      name: form.get("name") ?? "",
      email: form.get("email") ?? "",
      storeUrl: form.get("storeUrl") ?? "",
      service: form.get("service") ?? "",
      message: form.get("message") ?? "",
    });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof AuditRequestInput | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    send.mutate(parsed.data);
  }

  if (send.isSuccess) {
    return (
      <div role="status" className="rounded-lg border border-border bg-card p-8">
        <CheckCircle2 className="size-8 text-signal-strong" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold">Request received</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          Thank you. Your details have been sent to StoreSignal and we will reply by email.
        </p>
        <button type="button" className="btn btn-outline mt-6" onClick={() => send.reset()}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-lg border border-border bg-card p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">Request a Shopify audit or consultation</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fields marked * are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name *" error={errors.name}>
          <Input id="name" name="name" autoComplete="name" maxLength={120} aria-invalid={!!errors.name} />
        </Field>
        <Field id="email" label="Email address *" error={errors.email}>
          <Input id="email" name="email" type="email" autoComplete="email" maxLength={254} aria-invalid={!!errors.email} />
        </Field>
        <Field id="storeUrl" label="Shopify store address" error={errors.storeUrl}>
          <Input id="storeUrl" name="storeUrl" placeholder="yourstore.com" maxLength={300} />
        </Field>
        <Field id="service" label="What do you need help with? *" error={errors.service}>
          <select
            id="service"
            name="service"
            defaultValue={SERVICE_OPTIONS[0]}
            className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="About your store and project *" error={errors.message}>
            <Textarea id="message" name="message" rows={5} maxLength={3000} aria-invalid={!!errors.message} />
          </Field>
        </div>
      </div>

      {send.isError ? (
        <p role="alert" className="mt-5 text-sm text-destructive">
          Your request could not be sent. Please try again in a moment.
        </p>
      ) : null}

      <button type="submit" disabled={send.isPending} className="btn btn-signal mt-6 px-7 py-3.5 disabled:opacity-60">
        {send.isPending ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
