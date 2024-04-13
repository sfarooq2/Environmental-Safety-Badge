#pip install constants

import machine
import urequests as requests
import network
import time
import ubinascii

#from micropython import const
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
    #connect_to_wifi("CNT-IoT", "")
    connect_to_wifi("TELUS1609","tr7u968nkw")
    # Need to substitute from DATA API
    url = "https://us-west-2.aws.data.mongodb-api.com/app/data-rirrd/endpoint/data/v1/action/insertOne"
    headers = { "api-key": "exPodNcxunwwkU8JHcdc5rJxAXqqjF2cNvf3kXZ58gS81J5aOlWvdvy9NxXm4jGV" }
    

    documentToAdd = {"device": "MyPico", "readings": [99, 80, 40, 60, 70, 80, 10]}

    insertPayload = {
        "dataSource": "Capstone-Cluster",
        "database": "Test",
        "collection": "books",
        "document": documentToAdd,
    }
    
#     documentToTake = {}
#     getThresholdPayload = {
#         "dataSource": "Capstone-Cluster",
#         "database": "Test",
#         "collection": "books",
#         "document": documentToTake,
#     }
    

    print("sending...")

    response = requests.post(url, headers=headers, json=insertPayload)

    print("Response: (" + str(response.status_code) + "), msg = " + str(response.text))

    if response.status_code == 201:
        print("Added Successfully")
    else:
        print("Error")

    # Always close response objects so we don't leak memory
    response.close()
    r = requests.get("http://date.jsontest.com")
    print(r.json())
#     getResponse = requests.get(url, headers, json=getThresholdPayload)
#     print("Response: (" + str(getResponse.status_code) + "), msg = " + str(getResponse.text))
# 
#     if getResponse.status_code == 201:
#         print("Added Successfully")
#     else:
#         print("Error")
#     getResponse.close()

except Exception as e:
    print(e)