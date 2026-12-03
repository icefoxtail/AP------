import json,sys
from worker import read_request,VERSION
from state_transition_observer import audit
input_hash,payload=read_request(sys.stdin.buffer.read(4000001))
try:
 result=audit(payload['svg'],payload['source'],payload['positions'],payload['sides'],payload['description']);status='OK'
except (ValueError,KeyError,TypeError,IndexError) as error:
 result,status={'code':str(error)},'ERROR'
print(json.dumps({'wireVersion':VERSION,'inputObjectSha256':input_hash,'status':status,'result':result},ensure_ascii=False,allow_nan=False))
