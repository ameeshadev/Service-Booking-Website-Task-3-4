
from flask import Flask, jsonify, request
import csv
import os

app = Flask(__name__)

# Practice CSV file location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_FILE = os.path.join(BASE_DIR, "..", "data", "practice-data.csv")

# Temporary storage for fictional bookings
bookings = []


# Allow frontend to communicate with this API
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


# GET: Load services
@app.route("/api/services", methods=["GET"])
def get_services():
    try:
        with open(CSV_FILE, "r", newline="", encoding="utf-8") as file:
            reader = csv.DictReader(file)
            services = list(reader)

        return jsonify(services), 200

    except FileNotFoundError:
        return jsonify({"error": "Practice data file not found"}), 404


# POST: Submit a booking
@app.route("/api/bookings", methods=["POST"])
def create_booking():
    data = request.get_json(silent=True) or {}

    required_fields = ["name", "service", "date", "slot"]

    if not all(data.get(field) for field in required_fields):
        return jsonify({"error": "All booking fields are required"}), 400

    booking = {
        "booking_id": len(bookings) + 1,
        "name": data["name"],
        "service": data["service"],
        "date": data["date"],
        "slot": data["slot"]
    }

    bookings.append(booking)

    return jsonify({
        "message": "Booking submitted successfully!",
        "booking": booking
    }), 201


if __name__ == "__main__":
    app.run(debug=True, port=5000)
