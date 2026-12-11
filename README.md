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

**Body:** `{ email: string }`

### New Password:

**Route:** Post `{baseURL}/api/auth/reset-password?token={token}`

**Body:** `{ newPassword: string }`

## Notes:

### Create Note:

**Route**: POST `{baseURL}/notes/create`

**Body:** `{ note: { id: number, title: string - required, description: string - optional, color: string - optional } }`

**Response:**

error: `{ error: string, cause?: string }` OR
`{ error: "Invalid color", hint: "Only hex code is allowed. Don't include the hashtag" }`

success: `{ success: "Note Created", note: { id: number, title: string, description?: string, color?: string } }`

### Get Notes:

**Route**: GET `{baseURL}/notes`

**Response:**: `{ notes: { id: number, title: string, description: string, color: string }[], length:number }`

**Query:** `limit: number`: sets limit for the length of notes.

### Get Specific Note:

**Route:** GET `{baseURL}/notes/:id`

**Response:** `{ note: { id: number, title: string, description: string, color: string }, success: 'Note Found' }`

### Edit Note:

**Route:** PATCH `{baseURL}/notes/:id/update`

**Body:** `{ title?: string, description?: string, color?: string }`

**Response:**

error: `{ error: string, cause?: string }` OR
`{ error: "Invalid color", hint: "Only hex code is allowed. Don't include the hashtag" }`

success: `{ success: "Note Updated", updatedNote: { id: number, title: string, description: string, color: string } }`

### Delete Note:

**Route:** DELETE `{baseURL}/notes/:id/delete`

**Response:**

error: `{ error: "Note not found" }`

success: `{ success: "Note Deleted", deletedNoteID: number }`

## Tasks:

### Create Note:

**Route**: POST `{baseURL}/tasks/create`

**Body:** `{ task: { id: number, task: string, completed: boolean } }`

**Response:**

error: `{ error: string, cause?: string }`

success: `{ success: "Task Created", note: { id: number, task: string, completed: boolean } }`

### Get Tasks:

**Route**: GET `{baseURL}/tasks`

**Response:**: `{ tasks: { id: number, task: string, completed: boolean }[], length:number }`

**Query:** `limit: number`: sets limit for the length of tasks.

### Get Specific Task:

**Route:** GET `{baseURL}/tasks/:id`

**Response:** `{ task: { id: number, task: string, completed: boolean }, success: 'Task Found' }`

### Edit Task:

**Route:** PATCH `{baseURL}/tasks/:id/update`

**Body:** `{ task: string }`

**Response:**

error: `{ error: string }`

success: `{ success: "Task Updated", updatedTask: { id: number, task: string, completed: boolean } }`

### Complete Task:

**Route:** PATCH `{baseURL}/tasks/:id/complete`

**Body:** `{ completed: boolean }`

**Response:**

error: `{ error: string }`

success: `{ success: "Task Updated", updatedTask: { id: number, task: string, completed: boolean } }`

### Delete Task:

**Route:** DELETE `{baseURL}/tasks/:id/delete`

**Response:**

error: `{ error: "Task not found" }`

success: `{ success: "Task Deleted", deletedTaskID: number }`

