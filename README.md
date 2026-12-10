# API Routes - Scribble Backend

## Auth:

### Sign-up:

**Route:** POST `{baseURL}/api/auth/sign-up/email`

**Body:** `{ name:string, email: string, password: string }`

### Sign-in:

**Route:** POST `{baseURL}/api/auth/sign-in/email`

**Body:** `{ email: string, password: string }`

### Continue with Google:

**Route:** POST `{baseURL}/api/auth/callback/google`

### Sign-out:

**Route:** POST `{baseURL}/api/auth/sign-out`

### Request Password Reset:

**Route:** POST `{baseURL}/api/auth/request-password-reset` (email service not yet integrated)

### New Password:

**Route:** Post `{baseURL}/api/auth/reset-password?token={token}`