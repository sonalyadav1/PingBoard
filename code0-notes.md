## Activity: Understanding JWT auth middleware

**What I asked Code0:** how the Authorization Bearer header and jwt.verify
work in the protect middleware.

**How it helped:** gave a clear step-by-step walkthrough of my auth.js.

**What I verified / corrected myself:**
- Code0 said the header is in the request body. It is in req.headers.
- Code0 said "private key", but HS256 uses one shared secret.
- Code0 said select('-passwordHash') protects the plaintext password. We only
  store a hash; it prevents the hash leaking into req.user.
- Tested /api/auth/me: valid token -> 200, no token -> 401,
  edited token -> 401.

**Outcome:** working protect middleware, and I can explain it, including
that JWTs are signed but not encrypted.