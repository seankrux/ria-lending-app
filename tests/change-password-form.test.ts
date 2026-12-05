import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { ChangePasswordForm } from "../components/staff/ChangePasswordForm";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/lib/supabase/client", () => ({ createClient: vi.fn() }));

it("associates each staff password input with its label", () => {
  const html = renderToStaticMarkup(createElement(ChangePasswordForm, { email: "staff@example.test" }));
  const inputs = [
    ["Current password", "staff-current-password", "current-password"],
    ["New password", "staff-new-password", "new-password"],
    ["Confirm new password", "staff-confirm-password", "new-password"],
  ];

  for (const [label, id, autocomplete] of inputs) {
    const labels = [...html.matchAll(/<label([^>]*)>([^<]*)<\/label>/g)];
    const input = [...html.matchAll(/<input([^>]*)>/g)].find(([, attributes]) => attributes.includes('id="' + id + '"'));
    expect(labels.find(([, , text]) => text === label)?.[1], "label association for " + label).toContain('for="' + id + '"');
    expect(input?.[1].toLowerCase()).toContain('autocomplete="' + autocomplete + '"');
  }
});
