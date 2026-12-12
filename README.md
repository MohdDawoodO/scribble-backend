# Scribble Backend

Scribbles is a notes + todo list application which features paper-like UI and 3d effects.

**Roles:**

[Frontend](https://github.com/AbdullahDevHub/scribble-frontend): [AbdullahDevHub](https://github.com/AbdullahDevHub)

Backend: [MohdDawoodO](https://github.com/MohdDawoodO)

UI/UX: [MohdDawoodO](https://github.com/MohdDawoodO)

Live URL: [Scribble Notes](https://scribblenotes.vercel.app)

## API Auth:

**Required Header:** `{ x-api-key: <your api key> }`

## User:

### Continue with GitHub:

**Route:** POST `{baseURL}/api/auth/sign-in/social`

**Body:** `{ provider: "github", callbackURL?: <redirect url> }`

### Sign-out:

**Route:** POST `{baseURL}/api/auth/sign-out`

### Get Session:

**Route:** GET `{baseURL}/users/me`

### Check Authenticated:

**Route:** GET `{baseURL}/users/check-auth`

**Response:** `{ authenticated: boolean }`

### Change Name:

**Route:** PATCH `{baseURL}/users/me/change-name`

**Body:** `{ newName: string }`

## Notes:

### Create Note:

**Route**: POST `{baseURL}/notes/create`

**Body:** `{ title: string, description?: string, color?: string }`

**Response:**

error: `{ error: string, cause?: string }`

success: `{ success: "Note Created", note: { id: number, title: string, description: string, color: string } }`

### Get Notes:

**Route**: GET `{baseURL}/notes`

**Response:**: `{ notes: { id: number, title: string, description: string, color: string }[], length:number }`

**Query:** (optional) `limit?: number`: sets limit for the length of notes.

### Get Specific Note:

**Route:** GET `{baseURL}/notes/:id`

**Response:** `{ note: { id: number, title: string, description: string, color: string }, success: 'Note Found' }`

### Edit Note:

**Route:** PATCH `{baseURL}/notes/:id/update`

**Body:** `{ title?: string, description?: string, color?: string }`

**Response:**

error: `{ error: string, cause?: string }`

success: `{ success: "Note Updated", updatedNote: { id: number, title: string, description: string, color: string } }`

### Delete Note:

**Route:** DELETE `{baseURL}/notes/:id/delete`

**Response:**

error: `{ error: "Note not found" }`

success: `{ success: "Note Deleted", deletedNoteID: number }`

## Tasks:

### Create Note:

**Route**: POST `{baseURL}/tasks/create`

**Body:** `{ task: string }`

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
