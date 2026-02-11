import qrcode

server_ip = "10.27.255.91"   # your Flask IP

qr_ids = ["QR001", "QR002"]

for qr_id in qr_ids:
    data = f"http://{server_ip}:5000/info/{qr_id}"

    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(data)
    qr.make(fit=True)

    img = qr.make_image(fill="black", back_color="white")
    img.save(f"{qr_id}.png")

    print(f"{qr_id}.png created with link: {data}")
