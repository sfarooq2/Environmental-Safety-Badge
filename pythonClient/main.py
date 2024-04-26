import socket
address = 'localhost'
port = 1666
try:
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.settimeout(5) # probably way too long, but ok
    s.connect((address, port))
except socket.gaierror:
    print("Invalid address or hostname")
except socket.timeout:
    print("Connection timed out")
except ConnectionRefusedError:
    print("Connection refused by the server")
except Exception as e: # something unexpected
    print("An error occurred:", e)
else:
    print("Connection successful!")
    s.shutdown(socket.SHUT_RDWR) # Disable and shutdown both Rec/Send sides of the socket, close() does do it, but it isn't guaranteed to occur now
    s.close() # probably want to do something, return the connected socket
# s.close() will be automatically invoked when the socket is used in a with statement
