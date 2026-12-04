import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it, vi } from "vitest";
import LandingPage from "../landing/LandingPage.jsx";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const readProjectFile = (file) => fs.readFileSync(path.join(projectRoot, file), "utf8");

const renderLanding = () =>
  render(
    <MemoryRouter>
      <LandingPage />
    </MemoryRouter>
  );

beforeAll(() => {
  // jsdom does not implement scrollIntoView; the landing page uses it for anchors.
  Element.prototype.scrollIntoView = vi.fn();
});

describe("public landing page", () => {
  it("renders the hero, CTAs and connects Sign In to the real login route", () => {
    renderLanding();

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("Smarter Hospital Management.");
    expect(heading).toHaveTextContent("Better Patient Care.");
    expect(
      screen.getByText(/One connected platform to manage hospital operations/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /explore platform/i }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();

    const signInLinks = screen.getAllByRole("link", { name: /sign in$/i });
    expect(signInLinks.length).toBeGreaterThanOrEqual(3);
    signInLinks.forEach((link) => expect(link).toHaveAttribute("href", "/login"));
  });

  it("exposes every section anchor referenced by the navigation", () => {
    renderLanding();

    for (const id of ["home", "features", "departments", "about", "contact"]) {
      expect(document.getElementById(id), `missing anchor #${id}`).not.toBeNull();
    }
    for (const label of ["Home", "Features", "Departments", "About", "Contact"]) {
      expect(screen.getAllByRole("button", { name: label }).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("presents all nine capabilities and the six workflow stages", () => {
    renderLanding();

    const capabilities = [
      "Patient Management",
      "Doctor & Staff Management",
      "Appointment Scheduling",
      "Electronic Medical Records",
      "Pharmacy Management",
      "Diagnostic & Radiology Management",
      "Emergency Management",
      "Billing & Invoicing",
      "Administrative Management",
    ];
    for (const title of capabilities) {
      expect(
        screen.getAllByRole("heading", { name: title }).length,
        `missing feature: ${title}`
      ).toBeGreaterThanOrEqual(1);
    }

    for (const stage of [
      "Patient Registration",
      "Appointment",
      "Consultation",
      "Diagnostics",
      "Pharmacy",
      "Billing",
    ]) {
      expect(screen.getAllByRole("heading", { name: stage }).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("switches the role panel and points each role at a valid login route", async () => {
    renderLanding();

    const pharmacyTab = screen.getByRole("tab", { name: /^pharmacy/i });
    fireEvent.click(pharmacyTab);
    expect(pharmacyTab).toHaveAttribute("aria-selected", "true");
    // Panel content for the newly selected role (enters after the exit animation).
    expect(
      await screen.findByText(/prescription queues with pharmacist verification/i)
    ).toBeInTheDocument();

    const patientTab = screen.getByRole("tab", { name: /^patient/i });
    fireEvent.click(patientTab);
    expect(await screen.findByText(/patients create their own account/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /sign in as patient/i })).toHaveAttribute(
      "href",
      "/patient/login"
    );

    const staffTab = screen.getByRole("tab", { name: /^doctor/i });
    fireEvent.click(staffTab);
    expect(
      await screen.findByText(/provisioned by your hospital administrator/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /sign in as doctor/i })).toHaveAttribute(
      "href",
      "/login"
    );
  });

  it("provides only working links in the footer", () => {
    renderLanding();

    const footer = screen.getByRole("contentinfo");
    const links = within(footer).getAllByRole("link");
    const hrefs = links.map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("/login");
    expect(hrefs).toContain("/patient/login");
    expect(hrefs).toContain("/patient/help-support");
  });

  it("is wired into the router without touching existing routes", () => {
    // Source-level integration check (same pattern as portalDesign.test.js),
    // so this file never imports App/Login and cannot leak module mocks.
    const app = readProjectFile("src/App.jsx");

    expect(app).toContain('<Route path="/" element={<LandingPage />} />');
    expect(app).toContain('<Route path="/login" element={<Login />} />');
    expect(app).toContain('import("./landing/LandingPage.jsx")');
    expect(app).not.toContain('<Route path="/" element={<Navigate to="/dashboard"');
  });
});
