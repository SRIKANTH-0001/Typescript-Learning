// Note:
//Type Assertions and Type Guards can be used when we don't know the type of value
const rawResponse = '{"userId":2001,"userName":"SRIKANTH K"}';
const user = JSON.parse(rawResponse);
console.log(user.userName.toUpperCase);
export {};
