# 后端API接口清单

## 一、用户认证与登录模块

### 1.1 登录注册
- **POST** `/api/login` - 用户登录（账号/手机号/邮箱）
- **POST** `/api/register` - 用户注册
- **POST** `/api/sms/send` - 发送短信验证码
- **POST** `/api/sms/login` - 验证码登录
- **POST** `/api/email/send` - 发送邮箱验证码
- **POST** `/api/email/login` - 邮箱验证码登录
- **GET** `/api/login/qrcode` - 生成登录二维码
- **POST** `/api/login/qrcode/check` - 检查二维码状态
- **POST** `/api/login/qrcode/confirm` - 确认二维码登录

### 1.2 用户信息管理
- **POST** `/api/users/update` - 更新用户信息
- **POST** `/api/users/updpass` - 修改登录密码
- **POST** `/api/users/updsettings` - 更新用户设置
- **GET** `/api/users/info` - 获取用户信息
- **GET** `/api/users/qrcode` - 获取用户二维码
- **POST** `/api/users/setaccount` - 设置登录账号
- **POST** `/api/users/search` - 搜索用户
- **POST** `/api/users/onlinestatus` - 查询用户在线状态

### 1.3 绑定管理
- **POST** `/api/users/bindemail/send` - 发送绑定邮箱验证码
- **POST** `/api/users/bindemail` - 绑定邮箱
- **POST** `/api/users/bindphone/send` - 发送绑定手机验证码
- **POST** `/api/users/bindphone` - 绑定手机号

### 1.4 黑名单管理
- **POST** `/api/users/blockusers/add` - 添加黑名单
- **POST** `/api/users/blockusers/del` - 移除黑名单
- **GET** `/api/users/blockusers/list` - 获取黑名单列表

---

## 二、好友管理模块

- **GET** `/api/friends/list` - 获取好友列表（分页）
- **POST** `/api/friends/search` - 搜索好友
- **POST** `/api/friends/add` - 添加好友
- **POST** `/api/friends/apply` - 申请添加好友
- **POST** `/api/friends/confirm` - 确认好友申请
- **POST** `/api/friends/del` - 删除好友
- **GET** `/api/friends/applications` - 获取好友申请列表
- **GET** `/api/friends/myapplications` - 获取我发出的申请列表
- **GET** `/api/friends/mypendingapplications` - 获取待处理的好友申请

---

## 三、群组管理模块

### 3.1 群组操作
- **POST** `/api/groups/add` - 创建群组
- **POST** `/api/groups/create` - 创建群组（别名）
- **POST** `/api/groups/update` - 更新群组信息
- **POST** `/api/groups/dissolve` - 解散群组
- **GET** `/api/groups/list` - 获取群组列表

### 3.2 群成员管理
- **POST** `/api/groups/members/add` - 添加群成员
- **POST** `/api/groups/members/del` - 移除群成员
- **GET** `/api/groups/members/list` - 获取群成员列表
- **POST** `/api/groups/members/update` - 更新群成员信息（角色等）

### 3.3 群申请管理
- **POST** `/api/groups/grpapplications/add` - 申请加入群组
- **POST** `/api/groups/grpapplications/del` - 取消申请
- **GET** `/api/groups/grpapplications/list` - 获取群申请列表
- **POST** `/api/groups/grpapplications/confirm` - 确认群申请

---

## 四、消息管理模块

- **POST** `/api/messages/recall` - 撤回消息
- **POST** `/api/messages/del` - 删除消息

---

## 五、对话管理模块

- **GET** `/api/converconfs/get` - 获取对话配置
- **POST** `/api/converconfs/set` - 设置对话配置

---

## 六、文件管理模块

- **POST** `/api/file_cred` - 获取文件上传凭证

---

## 七、翻译模块

- **POST** `/api/translate` - 翻译文本

---

## 八、配置同步模块

- **GET** `/api/syncconfs` - 同步配置

---

## 九、应用管理模块

- **GET** `/api/applications/list` - 获取应用列表

---

## 十、反馈模块

- **POST** `/api/feedbacks/add` - 提交反馈

---

## 十一、Telegram机器人模块

- **POST** `/api/telegrambots/add` - 添加Telegram机器人
- **POST** `/api/telegrambots/del` - 删除Telegram机器人
- **POST** `/api/telegrambots/batchdel` - 批量删除Telegram机器人
- **GET** `/api/telegrambots/list` - 获取Telegram机器人列表

---

## 十二、管理后台API（/admin前缀）

### 12.1 管理员认证
- **POST** `/admin/login` - 管理员登录
- **POST** `/admin/accounts/updpass` - 修改管理员密码
- **POST** `/admin/accounts/add` - 添加管理员账号
- **POST** `/admin/accounts/delete` - 删除管理员账号
- **POST** `/admin/accounts/disable` - 禁用管理员账号
- **POST** `/admin/accounts/bindapps` - 绑定应用
- **POST** `/admin/accounts/unbindapps` - 解绑应用
- **GET** `/admin/accounts/list` - 获取管理员列表

### 12.2 用户管理
- **GET** `/admin/apps/users/list` - 获取用户列表
- **POST** `/admin/apps/users/add` - 添加用户
- **POST** `/admin/apps/users/update` - 更新用户信息
- **POST** `/admin/apps/users/ban` - 封禁用户
- **POST** `/admin/apps/users/unban` - 解封用户

### 12.3 群组管理
- **GET** `/admin/apps/groups/list` - 获取群组列表
- **POST** `/admin/apps/groups/dissolve` - 解散群组

### 12.4 对话管理
- **GET** `/admin/apps/convers/list` - 获取对话列表
- **GET** `/admin/apps/historymsgs/list` - 获取历史消息列表

### 12.5 应用管理
- **POST** `/admin/apps/applications/add` - 添加应用
- **POST** `/admin/apps/applications/update` - 更新应用
- **POST** `/admin/apps/applications/delete` - 删除应用
- **GET** `/admin/apps/applications/list` - 获取应用列表

### 12.6 邮箱配置
- **POST** `/admin/apps/email/set` - 设置邮箱配置
- **GET** `/admin/apps/email/get` - 获取邮箱配置

### 12.7 文件凭证
- **POST** `/admin/apps/file_cred` - 获取文件上传凭证

---

## 十三、KYC（实名认证）模块（/admin前缀）

### 13.1 实名认证管理
- **GET** `/admin/apps/kyc/list` - 获取实名认证列表
- **GET** `/admin/apps/kyc/info` - 获取实名认证详情
- **POST** `/admin/apps/kyc/approve` - 审核通过实名认证
- **POST** `/admin/apps/kyc/reject` - 审核拒绝实名认证

---

## 十四、转账模块（/admin前缀）

### 14.1 转账管理
- **POST** `/admin/apps/transfer/submit` - 提交转账申请
- **GET** `/admin/apps/transfer/list` - 获取转账列表
- **GET** `/admin/apps/transfer/info` - 获取转账详情
- **POST** `/admin/apps/transfer/approve` - 审核通过转账
- **POST** `/admin/apps/transfer/reject` - 审核拒绝转账

---

## 十五、红包模块（/admin前缀）

### 15.1 红包管理
- **POST** `/admin/apps/redpacket/create` - 创建红包
- **GET** `/admin/apps/redpacket/list` - 获取红包列表
- **GET** `/admin/apps/redpacket/info` - 获取红包详情
- **POST** `/admin/apps/redpacket/receive` - 领取红包

---

## 十六、API网关接口（/apigateway前缀）

### 16.1 金豆兑换
- **POST** `/apigateway/bean/exchange/list` - 获取金豆兑换列表
- **POST** `/apigateway/bean/exchange/rate` - 获取金豆兑换比例

### 16.2 支付密码状态
- **POST** `/apigateway/payment/password/status` - 获取支付密码状态

---

## 十七、代理接口（通过IM Admin代理）

### 17.1 应用管理
- **POST** `/admin/apps/active` - 激活应用
- **POST** `/admin/apps/create` - 创建应用
- **GET** `/admin/apps/list` - 获取应用列表
- **GET** `/admin/apps/info` - 获取应用信息

### 17.2 配置管理
- **POST** `/admin/apps/configs/set` - 设置应用配置
- **POST** `/admin/apps/configs/get` - 获取应用配置
- **POST** `/admin/apps/eventsubconfig/set` - 设置事件订阅配置
- **GET** `/admin/apps/eventsubconfig/get` - 获取事件订阅配置

### 17.3 翻译配置
- **POST** `/admin/apps/translate/set` - 设置翻译配置
- **GET** `/admin/apps/translate/get` - 获取翻译配置

### 17.4 短信配置
- **POST** `/admin/apps/sms/set` - 设置短信配置
- **GET** `/admin/apps/sms/get` - 获取短信配置

### 17.5 RTC配置
- **POST** `/admin/apps/rtcconf/set` - 设置RTC配置
- **GET** `/admin/apps/rtcconf/get` - 获取RTC配置
- **POST** `/admin/apps/zegoconf/set` - 设置Zego配置
- **GET** `/admin/apps/zegoconf/get` - 获取Zego配置
- **POST** `/admin/apps/agoraconf/set` - 设置Agora配置
- **GET** `/admin/apps/agoraconf/get` - 获取Agora配置
- **POST** `/admin/apps/livekitconf/set` - 设置LiveKit配置
- **GET** `/admin/apps/livekitconf/get` - 获取LiveKit配置

### 17.6 推送配置
- **POST** `/admin/apps/iospushcer/set` - 设置iOS推送证书
- **POST** `/admin/apps/iospushcer/upload` - 上传iOS推送证书
- **GET** `/admin/apps/iospushcer/get` - 获取iOS推送证书
- **POST** `/admin/apps/fcmpushconf/upload` - 上传FCM推送配置
- **GET** `/admin/apps/fcmpushconf/get` - 获取FCM推送配置
- **POST** `/admin/apps/androidpushconf/set` - 设置Android推送配置
- **GET** `/admin/apps/androidpushconf/get` - 获取Android推送配置

### 17.7 文件配置
- **POST** `/admin/apps/fileconf/set` - 设置文件配置
- **GET** `/admin/apps/fileconf/get` - 获取文件配置
- **GET** `/admin/apps/fileconf/switch/get` - 获取文件开关状态
- **POST** `/admin/apps/fileconf/switch/set` - 设置文件开关

### 17.8 日志管理
- **POST** `/admin/apps/clientlogs/notify` - 通知客户端日志
- **GET** `/admin/apps/clientlogs/list` - 获取客户端日志列表
- **GET** `/admin/apps/clientlogs/download` - 下载客户端日志
- **GET** `/admin/apps/serverlogs/userconnect` - 获取用户连接日志
- **GET** `/admin/apps/serverlogs/connect` - 获取连接日志
- **GET** `/admin/apps/serverlogs/business` - 获取业务日志

### 17.9 统计数据
- **GET** `/admin/apps/statistic/msg` - 获取消息统计
- **GET** `/admin/apps/statistic/useractivity` - 获取用户活跃度统计
- **GET** `/admin/apps/statistic/userreg` - 获取用户注册统计
- **GET** `/admin/apps/statistic/connectcount` - 获取连接数统计
- **GET** `/admin/apps/statistic/maxconnectcount` - 获取最大连接数
- **GET** `/admin/apps/statistic/chrmconnectcount` - 获取Chrome连接数
- **GET** `/admin/apps/statistic/maxchrmconnectcount` - 获取最大Chrome连接数
- **GET** `/admin/apps/statistic/maxchrmconnectcount_v2` - 获取最大Chrome连接数（V2）

### 17.10 敏感词管理
- **GET** `/admin/apps/sensitivewords/list` - 获取敏感词列表
- **POST** `/admin/apps/sensitivewords/import` - 导入敏感词
- **POST** `/admin/apps/sensitivewords/add` - 添加敏感词
- **POST** `/admin/apps/sensitivewords/delete` - 删除敏感词

---

## 十八、动态（Posts）模块

### 18.1 动态管理
- **GET** `/api/posts/list` - 获取动态列表
- **GET** `/api/posts/info` - 获取动态详情
- **POST** `/api/posts/add` - 发布动态
- **POST** `/api/posts/update` - 更新动态
- **POST** `/api/posts/del` - 删除动态

### 18.2 动态互动
- **POST** `/api/posts/reactions/add` - 添加动态反应
- **POST** `/api/posts/reactions/del` - 删除动态反应
- **GET** `/api/posts/reactions/list` - 获取动态反应列表

### 18.3 动态评论
- **GET** `/api/posts/comments/list` - 获取评论列表
- **POST** `/api/posts/comments/add` - 添加评论
- **POST** `/api/posts/comments/update` - 更新评论
- **POST** `/api/posts/comments/del` - 删除评论

---

## 十九、需要新增的API接口（基于前端功能需求）

### 19.1 钱包管理
- **GET** `/api/wallets` - 获取用户钱包余额
- **PUT** `/api/wallets/update` - 更新钱包余额（内部调用）

### 19.2 金豆兑换
- **POST** `/api/exchange/bean-to-balance` - 金豆兑换余额
- **GET** `/api/exchange/records` - 获取兑换记录列表
- **GET** `/api/exchange/records/:id` - 获取兑换记录详情

### 19.3 余额提现
- **POST** `/api/withdraw/submit` - 提交提现申请
- **GET** `/api/withdraw/records` - 获取提现记录列表
- **GET** `/api/withdraw/records/:id` - 获取提现记录详情
- **PUT** `/api/withdraw/records/:id/approve` - 审核提现申请（管理员）

### 19.4 银行卡管理
- **POST** `/api/bank-cards` - 添加银行卡
- **GET** `/api/bank-cards` - 获取银行卡列表
- **PUT** `/api/bank-cards/:id/default` - 设置默认银行卡
- **DELETE** `/api/bank-cards/:id` - 删除银行卡

### 19.5 账单明细
- **GET** `/api/bills` - 获取账单列表
- **GET** `/api/bills/:id` - 获取账单详情
- **POST** `/api/bills/create` - 创建账单记录（内部调用）

### 19.6 实名认证
- **POST** `/api/real-name-auth/submit` - 提交实名认证申请
- **GET** `/api/real-name-auth/status` - 获取实名认证状态
- **PUT** `/api/real-name-auth/:id/approve` - 审核通过（管理员）
- **PUT** `/api/real-name-auth/:id/reject` - 审核拒绝（管理员）
- **GET** `/api/real-name-auth/list` - 获取认证列表（管理员）

### 19.7 交易密码
- **POST** `/api/trade-password/set` - 设置交易密码
- **GET** `/api/trade-password/check` - 检查交易密码是否已设置
- **POST** `/api/trade-password/verify` - 验证交易密码
- **POST** `/api/trade-password/reset` - 重置交易密码

### 19.8 签到管理
- **POST** `/api/checkin/daily` - 每日签到
- **POST** `/api/checkin/makeup` - 补签功能
- **GET** `/api/checkin/status` - 获取签到状态
- **GET** `/api/checkin/records` - 获取签到记录列表
- **GET** `/api/checkin/calendar` - 获取签到日历数据

### 19.9 团队与邀请
- **POST** `/api/invite/register` - 注册时创建邀请关系
- **GET** `/api/invite/relations` - 获取邀请关系
- **GET** `/api/invite/code` - 获取邀请码
- **GET** `/api/invite/statistics` - 获取团队统计
- **POST** `/api/invite/rewards/distribute` - 分配邀请奖励（内部调用）

### 19.10 文件上传
- **POST** `/api/upload/image` - 上传图片
- **POST** `/api/upload/file` - 上传文件

---

## 二十、接口统计

### 已实现接口
- **用户认证与登录**: 13个
- **好友管理**: 8个
- **群组管理**: 8个
- **消息管理**: 2个
- **对话管理**: 2个
- **文件管理**: 1个
- **翻译**: 1个
- **配置同步**: 1个
- **应用管理**: 1个
- **反馈**: 1个
- **Telegram机器人**: 4个
- **管理后台**: 20+个
- **KYC模块**: 4个
- **转账模块**: 5个
- **红包模块**: 4个
- **API网关**: 3个
- **代理接口**: 40+个
- **动态模块**: 9个

**总计：约130+个已实现接口**

### 需要新增接口
- **钱包管理**: 2个
- **金豆兑换**: 3个
- **余额提现**: 4个
- **银行卡管理**: 4个
- **账单明细**: 3个
- **实名认证**: 5个
- **交易密码**: 4个
- **签到管理**: 5个
- **团队与邀请**: 5个
- **文件上传**: 2个

**总计：约37个需要新增接口**

---

## 二十一、接口分类汇总

### 按模块分类
1. **用户认证模块**: 13个接口
2. **好友管理模块**: 8个接口
3. **群组管理模块**: 8个接口
4. **消息管理模块**: 2个接口
5. **对话管理模块**: 2个接口
6. **文件管理模块**: 3个接口
7. **翻译模块**: 1个接口
8. **配置管理模块**: 1个接口
9. **应用管理模块**: 1个接口
10. **反馈模块**: 1个接口
11. **Telegram机器人模块**: 4个接口
12. **管理后台模块**: 60+个接口
13. **KYC模块**: 4个接口
14. **转账模块**: 5个接口
15. **红包模块**: 4个接口
16. **动态模块**: 9个接口
17. **钱包财务模块**: 37个接口（需新增）

### 按HTTP方法分类
- **GET**: 约50个接口
- **POST**: 约80个接口
- **PUT**: 约10个接口
- **DELETE**: 约5个接口

---

## 二十二、接口前缀说明

- `/api` - 用户端API接口
- `/admin` - 管理后台API接口
- `/apigateway` - API网关接口（移动端）

---

## 二十三、认证方式

- **用户端接口**: 需要JWT Token认证（Header: `Authorization: Bearer {token}`）
- **管理后台接口**: 需要管理员Token认证（Header: `Authorization: Bearer {admin_token}`）
- **AppKey**: 所有接口都需要在Header中传递 `appkey`

