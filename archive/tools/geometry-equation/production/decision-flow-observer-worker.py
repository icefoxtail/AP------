import json,sys
from worker import read_request,VERSION
from decision_flow_observer import audit
input_hash,payload=read_request(sys.stdin.buffer.read(4000001))
try:
    result=audit(payload['flow'],payload['svg'],payload['description']);status='OK'
except (ValueError,KeyError,TypeError,IndexError) as error:
    result,status={'code':str(error)},'ERROR'
print(json.dumps({'wireVersion':VERSION,'inputObjectSha256':input_hash,'status':status,'result':result},ensure_ascii=False,allow_nan=False))
