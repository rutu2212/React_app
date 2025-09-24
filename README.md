# React_app
**User Management &; Weather Dashboard**
A full-stack web application built with Python (Flask) backend and React.js frontend that allows users to manage a list of users and fetch weather information for multiple cities.
Installation & Setup

1. Clone the Repository
git clone <your-repo-url>
cd <repository-folder>

2. Setup Backend (Flask)

Create a virtual environment (optional but recommended):

python -m venv venv
venv\Scripts\activate      # Windows
source venv/bin/activate   # macOS/Linux


3. Install dependencies:

pip install flask requests flask-cors


Open app.py and replace YOUR_OPENWEATHERMAP_API_KEY with your API key from OpenWeatherMap
.

4. Start the Flask server:

python app.py


Backend will run at http://127.0.0.1:5000.

5. Setup Frontend (React)

Navigate to the frontend folder (if separate):

cd frontend


6. Install dependencies:

npm install


7. Start the React app:

npm start


Frontend will run at http://localhost:3000.

Usage

Open http://localhost:3000 in your browser.

User Management: Add, edit, delete users directly from the interface.

Weather Dashboard: Enter city names (comma-separated) and click “Get Weather”.

Click Download Weather CSV to save weather data locally.
