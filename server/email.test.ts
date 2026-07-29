import test from "node:test";
import assert from "node:assert/strict";
import { buildContactEmail } from "./email";

test("buildContactEmail includes visitor details and message", () => {
  const payload = buildContactEmail({
    name: "Ada",
    email: "ada@example.com",
    message: "Hello from the test",
    recipientEmail: "portfolio@example.com",
    senderName: "Portfolio Site",
    senderEmail: "portfolio@example.com",
  });

  assert.equal(payload.to, "portfolio@example.com");
  assert.equal(payload.from, "Portfolio Site <portfolio@example.com>");
  assert.match(payload.subject, /New contact message/i);
  assert.match(payload.text, /Ada/);
  assert.match(payload.text, /Hello from the test/);
  assert.match(payload.html, /ada@example.com/);
});
