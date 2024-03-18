#pip install constants

import machine
import urequests as requests
import network
import time
import ubinascii

from micropython import const
#import constants
#const = const.Constants()


def connect_to_wifi(ssid, psk):
    wlan = network.WLAN(network.STA_IF)
    wlan.active(True)
    mac = ubinascii.hexlify(network.WLAN().config('mac'),':').decode()
    print(mac)
    wlan.connect(ssid, psk)

    while not wlan.isconnected() and wlan.status() >= 0:
        print("Waiting to Connect")
        time.sleep(10)
    if not wlan.isconnected():
        raise Exception("Wifi not available")
    print("Connected to WiFi")


try:
    connect_to_wifi("public", "")
    # Need to substitute from DATA API
    url = "https://us-west-2.aws.data.mongodb-api.com/app/data-rirrd/endpoint/data/v1/action/insertOne"
    headers = { "api-key": "FvM9KaxfXS3YPAiOdxt77GoVAaZouw5JCAW9XJOxNBfE1WN40Hied43ZOIFCIN3x" }

    documentToAdd = {"device": "MyPico", "readings": [77, 80, 40, 60, 70, 80, 10]}

    insertPayload = {
        "dataSource": "Capstone-Cluster",
        "database": "Test",
        "collection": "books",
        "document": documentToAdd,
    }

    print("sending...")

    response = requests.post(url, headers=headers, json=insertPayload)

    print("Response: (" + str(response.status_code) + "), msg = " + str(response.text))

    if response.status_code == 201:
        print("Added Successfully")
    else:
        print("Error")

    # Always close response objects so we don't leak memory
    response.close()

except Exception as e:
    print(e)