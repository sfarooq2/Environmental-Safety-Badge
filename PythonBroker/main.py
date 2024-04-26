'''
Title: Capstone Broker
Author: Subhan Farooqui
Date Created: April 26, 2024
'''

# Modules
import pymongo
import socket
import json
from datetime import datetime
import pytz

# Server configuration
HOST = '172.16.200.77'  # Listen on all available interfaces
PORT = 1666       # Port to listen on


def convert_to_utc_date(date_string, input_format):
    # Parse the string into a date object
    date_object = datetime.strptime(date_string, input_format)

    # Convert to UTC timezone
    utc_timezone = pytz.timezone('UTC')
    utc_date_object = date_object.astimezone(utc_timezone)

    # Format the date into desired string format
    utc_formatted_date = utc_date_object.strftime('%Y-%m-%dT%H:%M:%S.%f%z')

    return utc_formatted_date
def Mongo(yell):
    # Globals
    database = "Test"
    coll = "books"
    #Replace the connection string with your MongoDB Atlas connection string
    atlas_connection_string = "mongodb+srv://Jacob:something@capstone-cluster.plhg9yw.mongodb.net/?retryWrites=true&w=majority&appName=Capstone-Cluster"
    atlas_connection_string = "mongodb+srv://Jacob:something@capstone-cluster.plhg9yw.mongodb.net/Test?retryWrites=true&w=majority&appName=Capstone-Cluster"
    #Connect to MongoDB Atlas
    client = pymongo.MongoClient(atlas_connection_string)

    # Select the database
    db = client[database]

    #Select the collection
    collection = db[coll]

    #Make a request (e.g., find documents)
    results = collection.insert_one(yell)

    #Process the results
    print(results)



def startserver():
    # Create a TCP/IP socket
    with socket.socket(socket.AFINET, socket.SOCKSTREAM) as server_socket:
        # Bind the socket to the address and port
        server_socket.bind((HOST, PORT))

        # Listen for incoming connections
        server_socket.listen(1)
        print(f'Server listening on {HOST}:{PORT}')

        # Accept a client connection
        conn, addr = server_socket.accept()
        with conn:
            print('Connected by', addr)

            # Receive data from the client
            data = conn.recv(1024)
            if data:
                print('Received:', data.decode())

                # Send a response back to the client
                conn.sendall(b'Received data successfully')
                print('Response sent')

def newserver():
    global HOST
    # create a socket object
    server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

    # get the hostname
    host = "localhost"

    # choose a port number
    port = 1666

    # bind the socket object to the host and port, this could throw if the network is unavailable or the port is already bound.
    server_socket.bind(('', port))

    # listen for incoming connections, let 5 connections queue up
    server_socket.listen(1)

    # accept a connection from a client
    client_socket, client_address = server_socket.accept()
    print(f"Connected by {client_address}")

    # receive and send back the data
    while True:
        data = client_socket.recv(1024)
        json_string2 = data.decode('utf-8')
        #print(type(json.loads(json_string2)))
        try:
            jell = json.loads(json_string2)
        except Exception as e:
            jell = {}
        if jell:
            break
        if not data:
            break
        client_socket.sendall(data)
    print(jell['Time'])

    #Mongo(jell)
    # 2024-4-26T14:22:50.000+00:00
    # close the connection
    client_socket.shutdown(socket.SHUT_RDWR)
    client_socket.close()

def main():
    newserver()

if __name__ == "__main__":
   #main()
   date_string = '2024-04-26 12:00:00'  # Assuming the string is in this format
   input_format = '%Y-%m-%d %H:%M:%S'
   utc_formatted_date = convert_to_utc_date(date_string, input_format)
   print(datetime(utc_formatted_date).date())
