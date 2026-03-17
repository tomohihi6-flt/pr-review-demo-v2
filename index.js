/**
 * PR Review Demo
 * このファイルは規約に準拠したコードです。
 */

const userName = "Tom";
const apiKey = process.env.API_KEY;

const ADULT_AGE = 18;

/**
 * ユーザーに対して挨拶を表示する関数
 */
function greetUser() {
  const age = 20;
  if (age > ADULT_AGE) {
    console.log("Welcome " + userName);
    console.log("Using key: " + apiKey);
  }
}

greetUser();
