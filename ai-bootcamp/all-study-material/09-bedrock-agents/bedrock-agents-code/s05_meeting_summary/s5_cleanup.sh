#!/usr/bin/env bash
export AWS_PAGER=""
R=us-west-2
BUCKET=your-bucket-name-here               # <-- your bucket from Step 3
FN=bedrock-meeting-summary
API_IDS=$(aws apigatewayv2 get-apis --region "$R" --query "Items[?Name=='bedrock-meeting-api'].ApiId" --output text 2>/dev/null)
ROLES=$(aws iam list-roles --query "Roles[?starts_with(RoleName,'bedrock-meeting-summary-role-')].RoleName" --output text 2>/dev/null)

check() {
  for a in $API_IDS; do aws apigatewayv2 get-api --api-id "$a" --region "$R" >/dev/null 2>&1 && echo "  API        $a (bedrock-meeting-api)"; done
  aws lambda get-function --function-name "$FN" --region "$R" >/dev/null 2>&1 && echo "  Lambda     $FN"
  aws s3api head-bucket --bucket "$BUCKET" >/dev/null 2>&1 && echo "  S3 bucket  $BUCKET (and every file in it)"
  [ -n "$(aws logs describe-log-groups --region "$R" --log-group-name-prefix "/aws/lambda/$FN" --query "logGroups[?logGroupName=='/aws/lambda/$FN'].logGroupName" --output text 2>/dev/null)" ] && echo "  Log group  /aws/lambda/$FN"
  for r in $ROLES; do aws iam get-role --role-name "$r" >/dev/null 2>&1 && echo "  IAM role   $r (+ the log policy Lambda made for it)"; done
  true
}

LEFT=$(check)
if [ -z "$LEFT" ]; then echo "Nothing to delete. Section 5 is already cleaned up ✓"; exit 0; fi
echo "This will PERMANENTLY delete:"; echo "$LEFT"
aws s3api head-bucket --bucket "$BUCKET" >/dev/null 2>&1 || echo "  (No bucket called $BUCKET. If yours has another name, type n, fix the BUCKET= line and run again.)"
read -r -p "Type yes to continue: " OK
[ "$OK" = "yes" ] || { echo "Cancelled. Nothing deleted."; exit 1; }

for a in $API_IDS; do aws apigatewayv2 delete-api --api-id "$a" --region "$R"; done
aws lambda delete-function --function-name "$FN" --region "$R" >/dev/null 2>&1
aws s3 rb "s3://$BUCKET" --force >/dev/null 2>&1
aws logs delete-log-group --log-group-name "/aws/lambda/$FN" --region "$R" 2>/dev/null
for r in $ROLES; do
  for p in $(aws iam list-attached-role-policies --role-name "$r" --query 'AttachedPolicies[].PolicyArn' --output text); do
    aws iam detach-role-policy --role-name "$r" --policy-arn "$p"
    case $p in arn:aws:iam::aws:policy/*) ;; *) aws iam delete-policy --policy-arn "$p" ;; esac
  done
  for p in $(aws iam list-role-policies --role-name "$r" --query 'PolicyNames[]' --output text); do
    aws iam delete-role-policy --role-name "$r" --policy-name "$p"
  done
  aws iam delete-role --role-name "$r"
done

echo; echo "Checking again..."
LEFT=$(check)
if [ -z "$LEFT" ]; then echo "All gone ✓"; else echo "Still there (run: bash s5_cleanup.sh):"; echo "$LEFT"; fi
