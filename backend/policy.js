export class InputError extends Error{}
export const batches=sql=>sql.split(/^[\t ]*GO[\t ]*(?:--[^\r\n]*)?\r?$/gim).map(x=>x.trim()).filter(Boolean)
// Restricted subset for a private teaching lab; DB permissions and an isolated host
// are the security boundary. Reject ambiguous constructs rather than run them.
export function validate(code){
 if(typeof code!=='string'||!code.trim()||Buffer.byteLength(code)>16384)throw new InputError('Nhập từ 1 đến 16.384 byte SQL.')
 const lines=batches(code)
 if(!lines.length||lines.length>12)throw new InputError('Cho phép 1–12 lô, mỗi GO trên một dòng riêng.')
 for(const s of lines){
  const sql=s.replace(/'(?:''|[^'])*'|--[^\r\n]*|\/\*[\s\S]*?\*\//g,' ').replace(/\[([A-Z_][A-Z_0-9]*)\]/gi,'$1')
  if(!/^\s*(?:SELECT|WITH|DECLARE|BEGIN|SET|PRINT|IF|INSERT|UPDATE|DELETE|EXEC(?:UTE)?|CREATE|ALTER|COMMIT|ROLLBACK|SAVE|THROW|RAISERROR)\b/i.test(sql.replace(/^\s*;+\s*/,'')))throw new InputError('Chỉ nhận lô T-SQL trong phạm vi bài học.')
  if(/[\x00"'£\[\]`]|##|\/\*|\*\/|\b(?:USE|MASTER|MODEL|MSDB|TEMPDB|SYS|INFORMATION_SCHEMA|LOGIN|SERVER|DATABASE|IMPERSONATE|SECURITY|GRANT|DENY|REVOKE|REVERT|OPENROWSET|OPENQUERY|OPENDATASOURCE|BULK|EXTERNAL|DBCC|SHUTDOWN|BACKUP|RESTORE|ASSEMBLY|KILL|RECONFIGURE|WAITFOR|SYNONYM|SERVICE|CREDENTIAL|TRUSTWORTHY|SNAPSHOT|GLOBAL|DROP|TRUNCATE|ENABLE|DISABLE|LOAD|SQL_VARIANT_PROPERTY|FREETEXTTABLE|FILESTREAM|OPENXML|OPENJSON|TRANSLATE|(?:xp|sp|dm|fn)_[a-z0-9_]+)\b/i.test(sql)||/\b(?:CREATE|ALTER)\s+(?!(?:OR\s+ALTER\s+)?(?:TABLE|TRIGGER|FUNCTION|PROC(?:EDURE)?|VIEW)\b)/i.test(sql)||/\b(?:[A-Z_]\w*\s*\.\s*){2,}|\.\s*\.|\bEXEC(?:UTE)?\s+(?!(?:@\w+\s*=\s*)?(?:dbo\s*\.\s*)?(?:usp|pr|proc)\w*\b)/i.test(sql))throw new InputError('Ngoài phạm vi phòng thực hành. Dùng dbo.tên, bí danh 2 phần và EXEC dbo.usp…; không dùng SQL động, quản trị hoặc truy cập ngoài CSDL.')
 }
 return lines
}
