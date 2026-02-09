# HRMS Lite - Human Resource Management System

A full-stack web application for employee and attendance management built with React and Flask.

## 🚀 Live Demo

**Live Application**: [https://krmu-dusky.vercel.app](https://krmu-dusky.vercel.app)

## ✨ Features

- **Employee Management**
  - Add new employees with validation
  - View all employees in a table
  - Delete employees
  - Email format validation
  - Duplicate employee ID check

- **Attendance Tracking**
  - Mark daily attendance (Present/Absent/Other)
  - View attendance history by employee
  - Date-based attendance records
  - Custom reason support

- **User Interface**
  - Clean and responsive design
  - Toast notifications (success/error)
  - Real-time form validation
  - Autocomplete employee search

## 🛠️ Tech Stack

### Frontend
- React 19.2.4
- CSS3 (Custom styling)
- Fetch API for HTTP requests

### Backend
- Flask 2.3.0
- Flask-CORS for cross-origin requests
- Python 3.11

### Deployment
- **Frontend & Backend**: Vercel (Serverless)
- **CI/CD**: Automatic deployment on push

## 📦 Project Structure

```
hrms-system/
├── frontend/frontend/       # React frontend
│   ├── src/
│   │   ├── App.js          # Main application component
│   │   ├── App.css         # Styling
│   │   └── index.js        # Entry point
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
│
├── backend/                # Django backend (legacy)
│   ├── api/               # API app
│   ├── backend/           # Django settings
│   └── manage.py
│
├── api/                   # Flask API (production)
│   └── app.py            # Flask application
│
├── vercel.json           # Vercel configuration
└── README.md             # This file
```

## 🚀 Local Development

### Prerequisites
- Node.js 16+ and npm
- Python 3.11+

### Frontend Setup
```bash
cd frontend/frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

### Backend Setup
```bash
# Install dependencies
pip install -r requirements.txt

# Run Flask server
cd api
python app.py
```
Backend runs on `http://localhost:5000`

## 🌐 Deployment

The application is automatically deployed to Vercel on every push to the main branch.

### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees/` | Get all employees |
| POST | `/api/add_employee/` | Add new employee |
| DELETE | `/api/delete_employee/<id>/` | Delete employee |
| POST | `/api/attendance/` | Mark attendance |
| GET | `/api/attendance/<emp_id>/` | Get employee attendance history |

## 🎨 Features in Detail

### Employee Registration
- Validates all required fields
- Email format validation using regex
- Checks for duplicate employee IDs
- Success/error toast notifications

### Attendance Management
- Autocomplete employee search
- Date picker for attendance date
- Status dropdown (Present/Absent/Other)
- Custom reason input for "Other" status

### Attendance History
- Search employees by name
- View complete attendance records
- Shows "No records found" message when empty
- Sorted by date (newest first)

## 🔒 Security Features

- CORS enabled for secure cross-origin requests
- Input validation on both frontend and backend
- Email format validation
- Duplicate entry prevention

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Nidhi**
- GitHub: [@Nidhi-x](https://github.com/Nidhi-x)

## 🙏 Acknowledgments

- Built with React and Flask
- Deployed on Vercel
- Icons and styling inspired by modern UI/UX principles

---

**Note**: This application uses in-memory storage for demonstration purposes. For production use, consider integrating a persistent database like PostgreSQL or MongoDB.
