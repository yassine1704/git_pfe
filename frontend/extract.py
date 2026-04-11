import os
import re

logs_path = r"C:\Users\MSI\.gemini\antigravity\brain\bb15cc68-c2d3-4b18-88ba-903e4a03eef7\.system_generated\logs\overview.txt"
with open(logs_path, 'r', encoding='utf-8') as f:
    text = f.read()

# find <USER_REQUEST>
match = re.search(r'<USER_REQUEST>(.*?)</USER_REQUEST>', text, re.DOTALL)
if match:
    user_req = match.group(1)
    
    # We want only the <div>...</div> parts. The user's text:
    # "when i click on tutoriel in rh  those should be appear <div..."
    div_start = user_req.find('<div')
    if div_start != -1:
        code = user_req[div_start:]
        with open('c:\\game1\\frontend\\raw.txt', 'w', encoding='utf-8') as f:
            f.write(code)
        print("Successfully extracted code.")
    else:
        print("Couldn't find <div")
else:
    print("Couldn't find USER_REQUEST")
