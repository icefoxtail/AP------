import json, sys
from worker import read_request, VERSION
from cross_section_model import section_model
input_hash,payload=read_request(sys.stdin.buffer.read(4000001))
try:
    result=section_model(payload['section']);status='OK'
except (ValueError,KeyError,TypeError,IndexError,ZeroDivisionError,OverflowError) as error:
    result={'code':str(error)};status='ERROR'
print(json.dumps({'wireVersion':VERSION,'inputObjectSha256':input_hash,'status':status,'result':result},ensure_ascii=False,allow_nan=False))
