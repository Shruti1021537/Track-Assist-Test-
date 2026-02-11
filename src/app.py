from flask import Flask, render_template_string
import os

app = Flask(__name__)

# ----------------------------
# Database of people
# ----------------------------
people_data = {
    "QR001": {
        "name": "Rahul Sharma",
        "address": "1234 Main Street, Mumbai",
        "phone": "9876543210",
        "photo": "/static/Rahul.png"
    },
    "QR002": {
        "name": "Sneha Patel",
        "address": "45 Park Avenue, Pune",
        "phone": "9123456780",
        "photo": "/static/Sneha.png"
    }
}

# ----------------------------
# Route for each QR ID
# ----------------------------
@app.route("/info/<qr_id>")
def info(qr_id):
    if qr_id in people_data:
        person = people_data[qr_id]
        html = f"""
        <h1>{person['name']}</h1>
        <p><b>Address:</b> {person['address']}</p>
        <p><b>Phone:</b> {person['phone']}</p>
        <img src="{person['photo']}" width="200"/>
        """
        return render_template_string(html)
    else:
        return "<h1>QR code not found in database</h1>"

# ----------------------------
# Run the server
# ----------------------------
if __name__ == "__main__":
    # Ensure static folder exists
    if not os.path.exists("static"):
        if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
