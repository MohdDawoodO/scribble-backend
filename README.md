# Scribble Backend

Scribbles is a notes + todo list application which features paper-like UI and 3d effects.

**Roles:**

[Frontend](https://github.com/AbdullahDevHub/scribbles): [AbdullahDevHub](https://github.com/AbdullahDevHub)

Backend: [MohdDawoodO](https://github.com/MohdDawoodO)

UI/UX: [MohdDawoodO](https://github.com/MohdDawoodO)

Live URL: [Scribble Notes](https://scribblenotes.vercel.app)

## API Auth:

**Required Header:** `{ x-api-key: <your api key> }`

## User:

### Change Name:

**Route:** PATCH `{baseURL}/users/me/change-name`

**Body:** `{ newName: string, userID: string }`

## Notes:

### Create Note:

**Route**: POST `{baseURL}/notes/create`

**Body:** `{ userID: string, title: string, description?: string, color?: string }`

**Response:**

error: `{ error: string, cause?: string }`

success: `{ success: "Note Created", note: { id: number, title: string, description: string, color: string } }`

### Get Notes:

**Route**: GET `{baseURL}/notes`

**Response:**: `{ notes: { id: number, title: string, description: string, color: string }[], length:number }`

**Query:**

(required) `userID: string`:

(optional) `limit?: number`: sets limit for the length of notes.

### Get Specific Note:

**Route:** GET `{baseURL}/notes/:id`

**Query:** (required) `userID: string`:

**Response:** `{ note: { id: number, title: string, description: string, color: string }, success: 'Note Found' }`

### Edit Note:

**Route:** PATCH `{baseURL}/notes/:id/update`

**Body:** `{ userID:string, title?: string, description?: string, color?: string }`

**Response:**

error: `{ error: string, cause?: string }`

success: `{ success: "Note Updated", updatedNote: { id: number, title: string, description: string, color: string } }`

### Delete Note:

**Route:** DELETE `{baseURL}/notes/:id/delete`

**Query:** (required) `userID: string`:

**Response:**

error: `{ error: "Note not found" }`

success: `{ success: "Note Deleted", deletedNoteID: number }`

## Tasks:

### Create Task:

**Route**: POST `{baseURL}/tasks/create`

**Body:** `{ userID: string, task: string }`

**Response:**

error: `{ error: string, cause?: string }`

success: `{ success: "Task Created", note: { id: number, task: string, completed: boolean } }`

### Get Tasks:

**Route**: GET `{baseURL}/tasks`

**Response:**: `{ tasks: { id: number, task: string, completed: boolean }[], length:number }`

**Query:**
(optional) `limit?: number`: sets limit for the length of tasks.

(required) `userID: string`:

### Get Specific Task:

**Route:** GET `{baseURL}/tasks/:id`

**Query:** (required) `userID: string`:

**Response:** `{ task: { id: number, task: string, completed: boolean }, success: 'Task Found' }`

### Edit Task:

**Route:** PATCH `{baseURL}/tasks/:id/update`

**Body:** `{ userID: string, task: string }`

**Response:**

error: `{ error: string }`

success: `{ success: "Task Updated", updatedTask: { id: number, task: string, completed: boolean } }`

### Complete Task:

**Route:** PATCH `{baseURL}/tasks/:id/complete`

**Body:** `{ completed: boolean }`

**Query:** (required) `userID: string`:

**Response:**

error: `{ error: string }`

success: `{ success: "Task Updated", updatedTask: { id: number, task: string, completed: boolean } }`

### Delete Task:

**Route:** DELETE `{baseURL}/tasks/:id/delete`

**Query:** (required) `userID: string`:

**Response:**

error: `{ error: "Task not found" }`

success: `{ success: "Task Deleted", deletedTaskID: number }`
