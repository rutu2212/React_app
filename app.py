from flask import Flask, request, jsonify, Response
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)  # Enable cross-origin requests for React

API_KEY = "e67c307e6744ce8711087e9678e32680"  # <-- Replace with your key

# ----------------- In-memory user storage -----------------
users = []
user_id_counter = 1

# ----------------- User Routes -----------------
@app.route('/users', methods=['GET'])
def get_users():
    return jsonify(users)

@app.route('/users', methods=['POST'])
def add_user():
    global user_id_counter
    data = request.json
    user = {"id": user_id_counter, "name": data.get("name"), "email": data.get("email")}
    users.append(user)
    user_id_counter += 1
    return jsonify(user)

@app.route('/users/<int:user_id>', methods=['PUT'])
def edit_user(user_id):
    data = request.json
    for u in users:
        if u['id'] == user_id:
            u['name'] = data.get("name")
            u['email'] = data.get("email")
            return jsonify(u)
    return jsonify({"error": "User not found"}), 404

@app.route('/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    global users
    users = [u for u in users if u['id'] != user_id]
    return jsonify({"message": "Deleted successfully"})

# ----------------- Weather Routes -----------------
@app.route('/weather', methods=['GET'])
def get_weather():
    cities = request.args.get('cities', 'London,Tokyo').split(',')
    results = []
    for city in cities:
        try:
            url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
            resp = requests.get(url)
            data = resp.json()

            if resp.status_code == 200 and "main" in data:
                temp = data['main']['temp']
                weather = data['weather'][0]['description']
            else:
                temp = None
                weather = f"Error: {data.get('message','Unknown error')}"

            results.append({
                "city": city,
                "temperature": temp,
                "weather": weather
            })
        except Exception as e:
            results.append({
                "city": city,
                "temperature": None,
                "weather": f"Error: {str(e)}"
            })
    return jsonify(results)

@app.route('/weather/csv', methods=['GET'])
def get_weather_csv():
    cities = request.args.get('cities', 'London,Tokyo').split(',')
    results = []
    for city in cities:
        try:
            url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
            resp = requests.get(url)
            data = resp.json()

            if resp.status_code == 200 and "main" in data:
                temp = data['main']['temp']
                weather = data['weather'][0]['description']
            else:
                temp = ""
                weather = f"Error: {data.get('message','Unknown error')}"

            results.append({
                "city": city,
                "temperature": temp,
                "weather": weather
            })
        except Exception as e:
            results.append({
                "city": city,
                "temperature": "",
                "weather": f"Error: {str(e)}"
            })

    output = "city,temperature,weather\n" + "\n".join(
        [f"{r['city']},{r['temperature']},{r['weather']}" for r in results]
    )

    return Response(
        output,
        mimetype="text/csv",
        headers={"Content-disposition": "attachment; filename=weather_results.csv"}
    )

# ----------------- Run the App -----------------
if __name__ == "__main__":
    app.run(debug=True)
