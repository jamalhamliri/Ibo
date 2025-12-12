"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  useMemo,
} from "react";
import { useRouter } from "next/navigation";

type Status = "idle" | "sending" | "ok" | "error";

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  deviceType: string;
  paymentMethod: string;
  notes: string;
}

interface DeviceOption {
  id: string;
  label: string;
  price: string;
}

interface PlanConfig {
  title: string;
  description: string;
  duration: string;
  deviceOptions: DeviceOption[];
}

interface OrderFormProps {
  plan: PlanConfig;
  slug: string;
}

export default function OrderForm({ plan, slug }: OrderFormProps) {
  const router = useRouter();

  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    whatsapp: "",
    country: "",
    deviceType: "",
    paymentMethod: "",
    notes: "",
  });

  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    plan?.deviceOptions?.[0]?.id ?? ""
  );

  const selectedPackage = useMemo(() => {
    if (!plan) return undefined;
    return (
      plan.deviceOptions.find((opt) => opt.id === selectedPackageId) ??
      plan.deviceOptions[0]
    );
  }, [plan, selectedPackageId]);

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "package") {
      setSelectedPackageId(value);
    } else {
      setFormState((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) return;

    setStatus("sending");
    setErrorMessage("");

    const fullLabel = `${plan.title} – ${selectedPackage.label}`;
    const price = selectedPackage.price;

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planSlug: slug,
          planLabel: fullLabel,
          planPrice: price,
          duration: plan.duration,
          ...formState,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send order.");
      }

      setFormState({
        name: "",
        email: "",
        whatsapp: "",
        country: "",
        deviceType: "",
        paymentMethod: "",
        notes: "",
      });
      setStatus("idle");

      router.push("/thank-you");
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err?.message || "Something went wrong.");
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-200 md:text-4xl text-center">
          {plan.title}
        </h1>

        <p className="text-center text-sm text-slate-400 md:text-base max-w-2xl mx-auto">
          Choose your preferred package below, fill in your details and submit
          the order form. You will receive payment instructions and activation
          details by email and WhatsApp.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-[2fr,1.2fr]">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-xs"
        >
          <div>
            <label
              htmlFor="package"
              className="text-xs font-medium text-slate-800"
            >
              Your Package
            </label>
            <select
              id="package"
              name="package"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
              value={selectedPackageId}
              onChange={handleChange}
            >
              {plan.deviceOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {plan.title} {opt.label} – {opt.price}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-xs font-medium text-slate-800"
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
                placeholder="Your name"
                value={formState.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="text-xs font-medium text-slate-800"
              >
                Your Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
                placeholder="you@example.com"
                value={formState.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="whatsapp"
                className="text-xs font-medium text-slate-800"
              >
                WhatsApp / Phone
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
                placeholder="E.g. +1 300 400 5000"
                value={formState.whatsapp}
                onChange={handleChange}
              />
            </div>

            <div>
              <label
                htmlFor="country"
                className="text-xs font-medium text-slate-800"
              >
                Country
              </label>
              <input
                id="country"
                name="country"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
                placeholder="Country of residence"
                value={formState.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="deviceType"
                className="text-xs font-medium text-slate-800"
              >
                Device type
              </label>
              <select
                id="deviceType"
                name="deviceType"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
                value={formState.deviceType}
                onChange={handleChange}
                required
              >
                <option value="">Select device</option>
                <option value="smart-tv">Smart TV</option>
                <option value="android-box">Android box</option>
                <option value="firestick">Firestick</option>
                <option value="mobile">Mobile / Tablet</option>
                <option value="pc">PC / Laptop</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="paymentMethod"
                className="text-xs font-medium text-slate-800"
              >
                Preferred payment method
              </label>
              <select
                id="paymentMethod"
                name="paymentMethod"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
                value={formState.paymentMethod}
                onChange={handleChange}
                required
              >
                <option value="">Select method</option>
                <option value="card">Credit / Debit card</option>
                <option value="paypal">PayPal</option>
                <option value="crypto">Crypto</option>
                <option value="bank">Bank transfer</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="notes"
              className="text-xs font-medium text-slate-800"
            >
              Notes (channels, special requests, timezone…)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-red-500"
              placeholder="Write any extra info that helps us process your order."
              value={formState.notes}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-60"
          >
            {status === "sending" ? "Sending order..." : "Submit order"}
          </button>

          {status === "error" && (
            <p className="mt-2 text-[11px] text-red-600">
              Could not send the order. {errorMessage || "Try again later."}
            </p>
          )}

          <p className="mt-2 text-[11px] text-slate-500">
            By submitting this form, you confirm that you are requesting a{" "}
            {plan.duration} package and that you will only use it for content
            that is legal in your country.
          </p>
        </form>

        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">
            What happens after you submit?
          </h2>
          <ol className="list-decimal space-y-1 pl-4">
            <li>We receive your order details and selected package.</li>
            <li>We send you the invoice and payment instructions.</li>
            <li>Once payment is confirmed, we activate your service.</li>
            <li>You receive your login / playlist and quick setup guide.</li>
          </ol>

          <h3 className="mt-3 text-sm font-semibold text-slate-900">
            Important notes
          </h3>
          <ul className="list-disc space-y-1 pl-4">
            <li>This form does not charge your card directly.</li>
            <li>
              Do not share your account or screenshots publicly. Keep your
              details private.
            </li>
            <li>
              Availability of content depends on your region and our legal
              agreements.
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
