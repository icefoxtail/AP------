for i in $(seq 1 40); do
 a=$(cat D:/AP-par/claims/*/owner 2>/dev/null | grep -c "미적분II_264\|미적분II_274" )
 o=$(for d in D:/AP-par/claims/*; do grep -l "미적분II_2[67]4" $d/owner 2>/dev/null; done | wc -l)
 [ "$o" = 0 ] && { echo FREE; exit; }
 sleep 60
done; echo STILL_TAKEN
