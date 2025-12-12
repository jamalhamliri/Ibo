// app/thank-you/page.tsx
export default function ThankYouPage() {
  // 👉 change this to your real WhatsApp number in international format, digits only
  const whatsappNumber = "+44 7577 306319"; // example: 33 = France, then number
  const whatsappDisplay = "+44 7577 306319"; // how you want it to appear
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const supportEmail = "contact@iboproapp.tv/"; // your Gmail

  return (
    <div className="mx-auto max-w-2xl space-y-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-200 md:text-4xl">
        THANK YOU FOR YOUR ORDER
      </h1>

      <p className="text-sm text-slate-400 md:text-base">
        We have received your order details; thank you for choosing us! 🙏 An
        invoice for your recent purchase will be sent to you shortly via email
        and WhatsApp.
      </p>

      <p className="text-sm text-slate-400 md:text-base">
        Once payment is received, we will immediately provide you with your
        subscription and activation information. Please make the payment as soon
        as possible and notify us so we can finalize your setup without delay.
      </p>

      <p className="text-sm text-slate-400 md:text-base">
        To track your order or speed up the process, feel free to contact us
        directly via WhatsApp or email; we will be happy to assist you as
        quickly as possible.
      </p>

      {/* Contact buttons */}
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-green-600 px-6 py-2 text-xs font-semibold text-white hover:bg-green-500"
        >
          Contact us on WhatsApp
        </a>

        <a
          href={`mailto:${supportEmail}`}
          className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-2 text-xs font-semibold text-slate-800 hover:border-red-500 hover:text-red-600"
        >
          Contact us by Email
        </a>
      </div>

      {/* Inline contact info */}
      

      <a
        href="/"
        className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2 text-xs font-semibold text-white hover:bg-red-500 mt-4"
      >
        Back to home
      </a>
    </div>
  );
}
