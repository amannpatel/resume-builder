# Resume Builder

TypeScript/Node.js backend that accepts resume data, generates a PDF, uploads it to AWS S3, and stores metadata in MongoDB so users can retrieve a download link later.

## Tech Stack
- Node.js + Express + TypeScript
- MongoDB with Mongoose ODM
- PDFKit for dynamic PDF generation
- AWS S3 (via AWS SDK v3) for object storage
- Zod validation & Swagger UI docs

## Getting Started
1. **Install dependencies**
	```bash
	cd backend
	npm install
	```
2. **Configure environment**
	- Duplicate `backend/.env.example` to `backend/.env`.
	- Provide MongoDB connection string plus AWS credentials/bucket info.
3. **Run the service**
	```bash
	# Development (reloads on change)
	npm run dev

	# Production build
	npm run build && npm start
	```

The API listens on `http://localhost:4000` by default. Interactive docs are available at `http://localhost:4000/docs` once the server is running.

## Environment Variables
| Name | Description |
| --- | --- |
| `PORT` | Port for the Express server (defaults to 4000). |
| `MONGODB_URI` | MongoDB connection string. |
| `AWS_REGION` | AWS region where the bucket lives. |
| `AWS_S3_BUCKET` | Bucket that stores generated resumes. |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | Credentials with permission to upload to the bucket. |

All objects remain private in S3. The backend stores only the object key and returns pre-signed download links that expire after five minutes when calling the API endpoints.

## API Summary
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/generate-resume` | Validate user input, create the PDF, upload to S3, persist metadata, and return the download URL + `userId`. |
| `GET` | `/resume/{userId}` | Retrieve the stored download link for a previously generated resume. |

Refer to the Swagger UI (`/docs`) for the OpenAPI schema, example payloads, and response shapes.

## Private S3 Download Flow
1. `POST /generate-resume` → backend uploads the PDF to S3 and stores only the object key (no public URL) in MongoDB.
2. The same request returns a short-lived (5-minute) pre-signed URL so the client can download immediately.
3. `GET /resume/{userId}` → backend looks up the stored key and generates a fresh pre-signed URL each time, keeping the bucket private.
