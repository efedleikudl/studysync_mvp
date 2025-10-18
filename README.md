# StudySync - AI-Powered Learning Assistant

A web-based learning assistant that helps students process study materials, PDFs, and notes using AI to generate summaries, explanations, and study aids.

## Features

- **PDF Processing:** Upload and analyze PDF documents for intelligent content extraction  
- **AI-Powered Responses:** Get summaries, concept explanations, memory aids, and exam preparation help  
- **Interactive Chat Interface:** Ask questions about your study materials  
- **Dark/Light Theme:** Toggle between dark and light modes for comfortable studying  
- **Quick Actions:** Pre-configured prompts for common study tasks  
- **Real-time Processing:** Instant AI responses to your queries  

## Tech Stack

### Backend
- Node.js with Express.js  
- OpenRouter API integration for AI responses  
- Multer for file upload handling  
- pdf-parse for PDF text extraction  
- Axios for HTTP requests  
- CORS enabled for cross-origin requests  

### Frontend
- React 19.1.0  
- Vite build tool  
- Modern CSS with animations and gradients  
- Responsive design  

## Prerequisites

- Node.js (v12 or higher)  
- npm or yarn package manager  
- OpenRouter API key  

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/studysync-mvp.git
cd studysync-mvp
```

### 2. Install Dependencies

**Backend Dependencies**
```bash
cd backend
npm install
```

**Frontend Dependencies**
```bash
cd ../frontend/vite-project
npm install
```

### 3. Environment Configuration

Create a `.env` file in the `backend` directory:
```env
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

## Usage

### Development Mode

**Start Backend Server**
```bash
cd backend
node server.js
```
The backend server will run on `http://localhost:3000`.

**Start Frontend Development Server**
```bash
cd frontend/vite-project
npm run dev
```
The frontend development server will run on `http://localhost:5173`.

### Production Mode

**Build Frontend**
```bash
cd frontend/vite-project
npm run build
```

**Run with Batch Script (Windows)**
```bash
start-all.bat
```
This will build the frontend and start the server, displaying your local IP address for network access.

## Project Structure
```
studysync-mvp/
├── backend/
│   ├── routes/
│   │   ├── chat.js         # AI chat endpoint
│   │   └── upload.js       # PDF upload handling
│   ├── server.js           # Express server setup
│   └── .env               # Environment variables
├── frontend/
│   └── vite-project/
│       ├── src/
│       │   ├── App.jsx    # Main React component
│       │   ├── App.css    # Application styles
│       │   └── main.jsx   # React entry point
│       ├── dist/          # Production build output
│       └── package.json
├── package.json           # Root package configuration
└── start-all.bat         # Windows startup script
```

## API Endpoints

### POST `/chat`
Send a prompt to the AI for processing.

**Request Body:**
```json
{
  "prompt": "Your question or text here"
}
```

**Response:**  
Text response from the AI model

---

### POST `/chat/upload`
Upload a PDF file for processing.

**Request:**
- Method: POST  
- Content-Type: multipart/form-data  
- Field name: `file`

**Response:**
```json
{
  "text": "Extracted PDF text",
  "suggestions": ["Topic 1", "Topic 2", "Topic 3"]
}
```

## Features Description

### PDF Upload and Processing
- Supports PDF file uploads  
- Extracts text content from PDFs  
- Automatically generates topic suggestions  
- Maintains PDF context for follow-up questions  

### AI-Powered Study Tools
- **Summaries:** Create concise bullet-point summaries  
- **Concept Explanations:** Break down complex topics  
- **Memory Aids:** Generate creative mnemonic devices  
- **Exam Preparation:** Get tailored study guidance  

### User Interface
- Clean, modern design with gradient backgrounds  
- Smooth animations and transitions  
- Responsive layout for various screen sizes  
- Dark/light theme toggle for eye comfort  
- Loading indicators for better user feedback  

## Configuration

### Backend Configuration
- Port: `3000` (configurable in `server.js`)  
- CORS: Enabled for all origins (modify for production)  
- Max Prompt Length: 6000 characters  
- Max Tokens: 512 (configurable in `chat.js`)  

### AI Model Configuration
- Model: `arcee-ai/coder-large` (via OpenRouter)  
- Provider: OpenRouter API  
- Response Format: Plain text  

## Security Considerations
- Store API keys in environment variables  
- Never commit `.env` files to version control  
- Add `.env` to `.gitignore`  
- Consider implementing rate limiting for production  
- Validate and sanitize user inputs  
- Implement proper error handling  

## Deployment

### Local Network Deployment
The application includes a batch script for Windows that:
- Builds the frontend  
- Starts the backend server  
- Displays the local network IP for access from other devices  

### Production Deployment
For production deployment, consider:
- Using a process manager like PM2 for Node.js  
- Setting up a reverse proxy with Nginx  
- Implementing HTTPS with SSL certificates  
- Using environment-specific configurations  
- Setting up proper logging and monitoring  

## Troubleshooting

### Common Issues

**API Key Issues**
- Ensure the OpenRouter API key is valid  
- Check that the `.env` file is in the correct location  

**Port Already in Use**
- Change the port in `backend/server.js`  
- Kill existing processes using port 3000  

**PDF Upload Failures**
- Verify the file is a valid PDF  
- Check file size limitations  
- Ensure proper CORS configuration  

**Build Errors**
- Clear `node_modules` and reinstall dependencies  
- Check Node.js version compatibility  


