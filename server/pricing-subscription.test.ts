import { describe, expect, it } from "vitest";
import { handleWebhook, type WebhookPayload } from "./webhooks";
import { getDb } from "./db";
import { subscriptions, users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

describe("Pricing and Subscription Management", () => {
  it("should handle trial end webhook", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Get starter user
    const [starterUser] = await db.select().from(users).where(eq(users.email, 'starter@test.com'));
    expect(starterUser).toBeDefined();

    const payload: WebhookPayload = {
      event: 'trial_end',
      userId: starterUser.id,
      tier: 'starter',
      amount: 9.99,
      currency: 'USD',
    };

    const result = await handleWebhook(payload);
    expect(result.success).toBe(true);

    // Verify subscription is still active
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, starterUser.id));
    expect(subscription.status).toBe('active');
  });

  it("should handle payment success and reset lead counter", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const [professionalUser] = await db.select().from(users).where(eq(users.email, 'professional@test.com'));
    expect(professionalUser).toBeDefined();

    // Set some lead views
    await db
      .update(subscriptions)
      .set({ leadViewsThisMonth: 50 })
      .where(eq(subscriptions.userId, professionalUser.id));

    const payload: WebhookPayload = {
      event: 'payment_success',
      userId: professionalUser.id,
      tier: 'professional',
      amount: 79,
      currency: 'USD',
    };

    const result = await handleWebhook(payload);
    expect(result.success).toBe(true);

    // Verify lead counter was reset
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, professionalUser.id));
    expect(subscription.leadViewsThisMonth).toBe(0);
    expect(subscription.status).toBe('active');
  });

  it("should handle payment failure", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const [starterUser] = await db.select().from(users).where(eq(users.email, 'starter@test.com'));
    expect(starterUser).toBeDefined();

    const payload: WebhookPayload = {
      event: 'payment_failed',
      userId: starterUser.id,
      failureReason: 'insufficient_funds',
    };

    const result = await handleWebhook(payload);
    expect(result.success).toBe(true);

    // Verify subscription status changed to expired
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, starterUser.id));
    expect(subscription.status).toBe('expired');

    // Reset status for other tests
    await db
      .update(subscriptions)
      .set({ status: 'active' })
      .where(eq(subscriptions.userId, starterUser.id));
  });

  it("should handle subscription cancellation", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const [professionalUser] = await db.select().from(users).where(eq(users.email, 'professional@test.com'));
    expect(professionalUser).toBeDefined();

    const payload: WebhookPayload = {
      event: 'subscription_cancelled',
      userId: professionalUser.id,
    };

    const result = await handleWebhook(payload);
    expect(result.success).toBe(true);

    // Verify subscription marked as cancelled
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, professionalUser.id));
    expect(subscription.status).toBe('cancelled');

    // Reset status for other tests
    await db
      .update(subscriptions)
      .set({ status: 'active' })
      .where(eq(subscriptions.userId, professionalUser.id));
  });

  it("should handle subscription upgrade from starter to professional", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const [starterUser] = await db.select().from(users).where(eq(users.email, 'starter@test.com'));
    expect(starterUser).toBeDefined();

    const payload: WebhookPayload = {
      event: 'subscription_updated',
      userId: starterUser.id,
      tier: 'professional',
    };

    const result = await handleWebhook(payload);
    expect(result.success).toBe(true);

    // Verify tier and limit updated
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, starterUser.id));
    expect(subscription.tier).toBe('professional');
    expect(subscription.projectLimit).toBe(200);

    // Reset to starter for other tests
    await db
      .update(subscriptions)
      .set({ tier: 'starter', projectLimit: 10 })
      .where(eq(subscriptions.userId, starterUser.id));
  });

  it("should handle subscription downgrade from professional to starter", async () => {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    const [professionalUser] = await db.select().from(users).where(eq(users.email, 'professional@test.com'));
    expect(professionalUser).toBeDefined();

    const payload: WebhookPayload = {
      event: 'subscription_updated',
      userId: professionalUser.id,
      tier: 'starter',
    };

    const result = await handleWebhook(payload);
    expect(result.success).toBe(true);

    // Verify tier and limit updated
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, professionalUser.id));
    expect(subscription.tier).toBe('starter');
    expect(subscription.projectLimit).toBe(10);

    // Reset to professional for other tests
    await db
      .update(subscriptions)
      .set({ tier: 'professional', projectLimit: 200 })
      .where(eq(subscriptions.userId, professionalUser.id));
  });
});
