import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

// Fonts are normally loaded by the Next.js compiler when it reads the layout.
vi.mock("geist/font/mono", () => ({ GeistMono: { variable: "" } }));
vi.mock("geist/font/sans", () => ({ GeistSans: { variable: "" } }));

// Render the failure state of the actual form without sending a request.
vi.mock("@/components/leads/use-lead-form", () => ({
  useLeadForm: () => ({
    values: {},
    errors: {},
    status: "error",
    failure: { message: "We couldn't send your request.", fallbackHref: "mailto:a@example.com" },
  }),
}));

const example = "+91 79 0048 2716";
const real = "+44 (0)20 7946 0958";

async function renderWithPhone(realPhone: string) {
  vi.stubEnv("SITE_EXAMPLE_PHONE", example);
  vi.stubEnv("SITE_CONTACT_PHONE", realPhone);
  // Config and root metadata are evaluated once, as they are for each site's build.
  vi.resetModules();
  const [
    { publicSite },
    provider,
    { default: Contact },
    { default: Company },
    { SiteFooter },
    { LeadForm },
    { metadata },
  ] = await Promise.all([
    import("@/config/site"),
    import("@/components/site-provider"),
    import("@/app/(marketing)/contact/page"),
    import("@/app/(marketing)/company/page"),
    import("@/components/marketing/site-footer"),
    import("@/components/leads/lead-form"),
    import("@/app/layout"),
  ]);
  vi.spyOn(provider, "useSite").mockReturnValue(publicSite);
  return {
    contact: renderToStaticMarkup(createElement(Contact)),
    company: renderToStaticMarkup(createElement(Company)),
    footer: renderToStaticMarkup(createElement(SiteFooter)),
    form: renderToStaticMarkup(
      createElement(LeadForm, { variant: "contact", source: "test", onSuccess: vi.fn() }),
    ),
    formatDetection: metadata.formatDetection,
  };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("public phone display", () => {
  it("labels the example, links to the form and does not offer a call on form failure", async () => {
    const { contact, company, footer, form, formatDetection } = await renderWithPhone("");
    for (const html of [contact, company, footer]) {
      expect(html).toContain(`Example number: ${example}`);
      expect(html).toContain('href="/contact#contact-form"');
      expect(html).not.toContain('href="tel:');
    }
    expect(contact).toContain('id="contact-form"');
    expect(formatDetection).toEqual({ telephone: false });
    expect(form).toContain('role="alert"');
    expect(form).toContain("Send it by email instead");
    expect(form).not.toContain(example);
    expect(form).not.toContain("call us");
    expect(form).not.toContain('href="tel:');
  });

  it("uses only the host's real number for links and the form fallback", async () => {
    const { contact, company, footer, form, formatDetection } = await renderWithPhone(real);
    for (const html of [contact, company, footer, form]) {
      expect(html).toContain(real);
      expect(html).toContain('href="tel:+442079460958"');
      expect(html).not.toContain(example);
      expect(html).not.toContain("Example number:");
    }
    expect(formatDetection).toBeUndefined();
    expect(form).toContain("or call us at");
  });
});
