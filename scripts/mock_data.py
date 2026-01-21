import requests
import time
import random

API_URL = "http://localhost:8080/api/ingest"

def send_mock_data():
    print("Veri akışı başlatıldı...")
    while True:
        data = {
            "value": random.uniform(10.0, 100.0),
            "category": "system_load"
        }
        try:
            response = requests.post(API_URL, json=data)
            print(f"Veri gönderildi: {data['value']:.2f} - Durum: {response.status_code}")
        except Exception as e:
            print(f"Hata: {e}")
        
        time.sleep(2)

if __name__ == "__main__":
    send_mock_data()