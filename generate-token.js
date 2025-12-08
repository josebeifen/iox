/**
 * 简单的 Token 生成工具
 * 用于测试环境，生产环境应该由业务服务器生成
 * 
 * 使用方法：
 * node generate-token.js <app_key> <app_secret> <user_id>
 * 
 * 例如：
 * node generate-token.js testapp hciKcc6sXRDjYUQp user001
 */

const crypto = require('crypto');

function generateToken(appKey, appSecret, userId) {
    // 注意：这是简化版本，实际应该使用 protobuf 编码
    // 这里只是用于快速测试
    
    // 实际 Token 格式应该是：
    // base64({
    //   app_key: string,
    //   token_value: encrypted({
    //     user_id: string,
    //     device_id: string,
    //     token_time: int64
    //   })
    // })
    
    // 简化版本：直接返回一个测试 token
    // 生产环境请使用 jugglechat-server 的 GenerateToken 函数
    
    const tokenData = {
        app_key: appKey,
        user_id: userId,
        timestamp: Date.now()
    };
    
    // 使用 app_secret 作为密钥进行简单加密
    const cipher = crypto.createCipher('aes-256-cbc', appSecret);
    let encrypted = cipher.update(JSON.stringify(tokenData), 'utf8', 'base64');
    encrypted += cipher.final('base64');
    
    return encrypted;
}

// 命令行参数
const args = process.argv.slice(2);

if (args.length < 3) {
    console.log('使用方法: node generate-token.js <app_key> <app_secret> <user_id>');
    console.log('');
    console.log('示例:');
    console.log('  node generate-token.js testapp hciKcc6sXRDjYUQp user001');
    process.exit(1);
}

const [appKey, appSecret, userId] = args;

// 注意：这个简化版本可能无法正常工作
// 建议使用 im-server 的 API 或 jugglechat-server 来生成 Token
console.log('⚠️  警告：这是简化版本的 Token 生成工具');
console.log('⚠️  建议使用 im-server 的 API 或启动 jugglechat-server 来生成正确的 Token');
console.log('');
console.log('临时方案：如果服务端允许，可以直接使用 user_id 作为 token');
console.log('Token (简化版):', generateToken(appKey, appSecret, userId));
console.log('');
console.log('或者直接使用 user_id:', userId);



