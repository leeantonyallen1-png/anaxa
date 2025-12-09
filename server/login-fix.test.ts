import { describe, expect, it } from "vitest";

describe("Login Fix Verification", () => {
  it("should allow starter@test.com to login successfully", async () => {
    const response = await fetch('http://localhost:3000/api/trpc/user.login?batch=1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        "0": {
          email: 'starter@test.com',
          password: 'password123',
        },
      }),
    });
    
    expect(response.ok).toBe(true);
    const data = await response.json();
    expect(data[0]?.result?.data?.user).toBeDefined();
    expect(data[0]?.result?.data?.user?.email).toBe('starter@test.com');
  });

  it("should allow professional@test.com to login successfully", async () => {
    const response = await fetch('http://localhost:3000/api/trpc/user.login?batch=1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        "0": {
          email: 'professional@test.com',
          password: 'password123',
        },
      }),
    });
    
    expect(response.ok).toBe(true);
    const data = await response.json();
    expect(data[0]?.result?.data?.user).toBeDefined();
    expect(data[0]?.result?.data?.user?.email).toBe('professional@test.com');
  });

  it("should reject invalid credentials", async () => {
    const response = await fetch('http://localhost:3000/api/trpc/user.login?batch=1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        "0": {
          email: 'starter@test.com',
          password: 'wrongpassword',
        },
      }),
    });
    
    const data = await response.json();
    expect(data[0]?.error).toBeDefined();
  });

  it("should reject non-existent user", async () => {
    const response = await fetch('http://localhost:3000/api/trpc/user.login?batch=1', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        "0": {
          email: 'nonexistent@test.com',
          password: 'password123',
        },
      }),
    });
    
    const data = await response.json();
    expect(data[0]?.error).toBeDefined();
  });
});
