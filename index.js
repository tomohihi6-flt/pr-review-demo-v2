/**
 * PR Review Demo - Violating Rules
 * このファイルは規約違反を含むコードです。
 */

var user_name = "Tom"; // 違反: varの使用, snake_case
const api_key = "12345-ABCDE"; // 違反: シークレットのハードコード, snake_case

function GreetUser() { // 違反: PascalCase (camelCase推奨)
  let age = 20;
  if (age > 18) {
    console.log("Welcome " + user_name); // 違反: マジックナンバー18の使用
  }
}

GreetUser();
