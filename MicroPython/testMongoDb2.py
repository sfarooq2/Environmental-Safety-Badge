import machine
import urequests as requests
import network
import time
import ubinascii
#import urllib.urequest as requests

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
    connect_to_wifi("TELUS1609","tr7u968nkw")
    # Need to substitute from DATA API
    url = "https://us-west-2.aws.data.mongodb-api.com/app/data-rirrd/endpoint/data/v1/action/insertOne"
    headers = { "api-key": "exPodNcxunwwkU8JHcdc5rJxAXqqjF2cNvf3kXZ58gS81J5aOlWvdvy9NxXm4jGV" }
    
    docAdd = {"UserID":1, "BadgeNum":1}
    
    insertPayload = {
        "dataSource": "Capstone-Cluster",
        "database": "Test",
        "collection": "books",
        "document": docAdd,
    }
    
    print("sending...")
    
    try:
        response = requests.post(url, headers=headers, json=insertPayload)
        #with urllib.request.urlopen(url, insertPayload, headers=headers) as f:
#         req = requests.Request(url, data=insertPayload, headers=headers, method='POST')
#         with requests.urlopen(req) as f:
#             pass
        
    except Exception as e:
        print(e)

    #print("Response: (" + str(f.status) + "), msg = " + str(f.reason))
    print("Response: (" + str(response.status_code) + "), msg = " + str(response.text))
    
    if response.status_code == 201:
        print("Added Successfully")
    else:
        print("Error")

    # Always close response objects so we don't leak memory
    #response.headers
    response.close()

except Exception as e:
    print(e)   