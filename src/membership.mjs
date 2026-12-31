export const prices={monthly:499,annual:3999}
export function benefits(plan){
 const paid=plan==='Premium'
 return {questions:paid?20:1,notes:paid?null:10,readings:paid?12:0,
  audio:paid,transform:paid,vocal:paid,adaptive:paid,weekly:paid,mastery:paid,focus:paid,exports:paid}
}
