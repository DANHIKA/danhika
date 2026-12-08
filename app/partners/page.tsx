import PartnerForm from "./partner-form";

export const metadata = {
  title: "Partner Program — Dan Hika",
  description: "Refer clients or bring me in as a white-label developer. Earn 15% on every payment.",
};

export default function PartnersPage() {
  return (
    <main className="mx-auto w-full max-w-lg px-4 py-20 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-[0.26em] text-muted-foreground">
        For agencies & freelancers
      </p>
      <h1 className="mt-3 text-4xl font-normal tracking-tight leading-snug text-primary sm:text-5xl">
        Partner with me
      </h1>
      <p className="mt-3 text-muted-foreground">
        Refer clients and earn 15% on every payment they make, or bring me in as a white-label developer under your brand.
      </p>
      <div className="mt-10">
        <PartnerForm />
      </div>
    </main>
  );
}
