/**
 * PR Review Demo
 * このファイルは初期状態（規約遵守）のコードです。
 */

const greetingMessage = "Hello, Antigravity!";

/**
 * 挨拶を表示する関数
 * @param {string} name 
 */
function sayHello(name) {
  const message = `${greetingMessage} Welcome, ${name}!`;
  console.log(message);
}

sayHello("Developer");
