/**
 * 生成 API 签名工具
 * 
 * 使用方法：
 * node sign.js <app_secret>
 * 
 * 例如：
 * node sign.js hciKcc6sXRDjYUQp
 */

const crypto = require('crypto');

function generateSignature(appSecret, nonce, timestamp) {
    const str = appSecret + nonce + timestamp;
    return crypto.createHash('sha1').update(str).digest('hex');
}

function generateNonce() {
    return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// 命令行参数
const args = process.argv.slice(2);

if (args.length < 1) {
    console.log('使用方法: node sign.js <app_secret>');
    console.log('');
    console.log('示例:');
    console.log('  node sign.js hciKcc6sXRDjYUQp');
    process.exit(1);
}

const appSecret = args[0];
const nonce = generateNonce();
const timestamp = Date.now().toString();
const signature = generateSignature(appSecret, nonce, timestamp);

console.log('=== API 签名参数 ===');
console.log('nonce:', nonce);
console.log('timestamp:', timestamp);
console.log('signature:', signature);
console.log('');
console.log('=== curl 命令示例 ===');
console.log(`curl -X POST http://127.0.0.1:9003/apigateway/users/register \\`);
console.log(`  -H "Content-Type: application/json" \\`);
console.log(`  -H "appkey: testapp" \\`);
console.log(`  -H "nonce: ${nonce}" \\`);
console.log(`  -H "timestamp: ${timestamp}" \\`);
console.log(`  -H "signature: ${signature}" \\`);
console.log(`  -d '{"user_id": "user001", "nickname": "用户1"}'`);



