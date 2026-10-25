import { describe, expect, it } from "vitest";
import { company, landingServices, services } from "@/lib/site-data";

describe("Company contact", () => {
  it("uses the supplied company email", () => {
    expect(company.email).toBe("suporte@cachiluvia.com");
  });
  it("uses the supplied Angolan number for direct contact", () => {
    expect(company.phoneHref).toBe("tel:+244936370703");
    expect(company.whatsappHref).toBe("https://wa.me/244936370703");
  });
  it("keeps every service in the simplified presentation", () => {
    expect(landingServices.flatMap(group => group.ids).sort()).toEqual(services.map(service => service.id).sort());
  });
});