# 后台管理系统菜单规划

## 菜单结构

### 1. 后台首页
- 路径: `/dashboard`
- 图标: `cil-speedometer`
- 说明: 应用列表展示页面

### 2. 应用管理
- 主路径: `/admin/applications`
- 图标: `cil-apps`
- 子菜单:
  - 应用列表: `/admin/applications`
  - 创建应用: `/admin/applications/create`
  - 应用详情: `/admin/applications/:appKey`
    - 基本信息: `/admin/applications/:appKey/basic`
    - 功能配置: `/admin/applications/:appKey/features`
    - 事件设置: `/admin/applications/:appKey/events`
    - 推送配置: `/admin/applications/:appKey/push`
    - 存储配置: `/admin/applications/:appKey/storage`
    - 翻译配置: `/admin/applications/:appKey/translation`
    - 工作台配置: `/admin/applications/:appKey/workbench`
    - 音视频配置: `/admin/applications/:appKey/av`
    - 邮箱配置: `/admin/applications/:appKey/email`
    - 短信配置: `/admin/applications/:appKey/sms`

### 3. 用户管理
- 主路径: `/admin/users`
- 图标: `cil-user`
- 子菜单:
  - 用户列表: `/admin/users/list`
  - 用户资料查看: `/admin/users/profile`
  - 实名认证审核: `/admin/users/verify`
  - 黑名单管理: `/admin/users/blacklist`
  - 敏感词库: `/admin/users/sensitive-words`
  - 登录日志: `/admin/users/login-logs`
  - 操作日志: `/admin/users/operation-logs`

### 4. 群组管理
- 主路径: `/admin/groups`
- 图标: `cil-group`
- 子菜单:
  - 群列表: `/admin/groups/list`
  - 群成员管理: `/admin/groups/members`
  - 群设置管理: `/admin/groups/settings`
  - 加群申请审核: `/admin/groups/approvals`

### 5. 消息管理
- 主路径: `/admin/messages`
- 图标: `cil-chat-bubble`
- 子菜单:
  - 单聊消息: `/admin/messages/private`
  - 群聊消息: `/admin/messages/group`
  - 消息撤回: `/admin/messages/recall`
  - 聊天室消息: `/admin/messages/chatroom`

### 6. 财务中心
- 主路径: `/admin/finance`
- 图标: `cil-dollar`
- 子菜单:
  - 红包管理: `/admin/finance/redpackets`
  - 红包明细: `/admin/finance/redpacket-details`
  - 转账管理: `/admin/finance/transfers`
  - 支付密码重置: `/admin/finance/reset-password`
  - 用户余额调整: `/admin/finance/balance-adjust`
  - 钱包日志: `/admin/finance/wallet-logs`

### 7. 签到系统
- 主路径: `/admin/checkin`
- 图标: `cil-calendar-check`
- 子菜单:
  - 签到规则配置: `/admin/checkin/rules`
  - 签到记录: `/admin/checkin/records`

### 8. 团队系统
- 主路径: `/admin/team`
- 图标: `cil-people`
- 子菜单:
  - 用户邀请码查询: `/admin/team/invite-codes`
  - 团队结构树: `/admin/team/structure`
  - 团队业绩统计: `/admin/team/statistics`
  - 团队成员列表: `/admin/team/members`

### 9. 工作室系统
- 主路径: `/admin/studio`
- 图标: `cil-building`
- 子菜单:
  - 工作室列表: `/admin/studio/list`
  - 工作室审核: `/admin/studio/approvals`
  - 补贴申请: `/admin/studio/subsidies`

### 10. 系统配置
- 主路径: `/admin/system`
- 图标: `cil-settings`
- 子菜单:
  - 管理员: `/admin/system/admins`
  - 角色权限: `/admin/system/roles`
  - 系统公告: `/admin/system/announcements`
  - 操作日志: `/admin/system/operation-logs`

## 目录结构

```
src/views/admin/
├── Dashboard.vue                    # 后台首页（应用列表）
├── Applications.vue                 # 应用列表
├── CreateApplication.vue            # 创建应用
├── ApplicationDetail.vue            # 应用详情（包含子路由）
├── applications/                    # 应用管理子页面
│   ├── Basic.vue                    # 基本信息
│   ├── Features.vue                  # 功能配置
│   ├── Events.vue                    # 事件设置
│   ├── Push.vue                      # 推送配置
│   ├── Storage.vue                   # 存储配置
│   ├── Translation.vue               # 翻译配置
│   ├── Workbench.vue                 # 工作台配置
│   ├── AV.vue                        # 音视频配置
│   ├── Email.vue                     # 邮箱配置
│   └── SMS.vue                       # 短信配置
├── users/                           # 用户管理
│   ├── UsersList.vue
│   ├── UserProfile.vue
│   ├── UserVerify.vue
│   ├── UserBlacklist.vue
│   ├── SensitiveWords.vue
│   ├── LoginLogs.vue
│   └── OperationLogs.vue
├── groups/                          # 群组管理
│   ├── GroupsList.vue
│   ├── GroupMembers.vue
│   ├── GroupSettings.vue
│   └── GroupApprovals.vue
├── messages/                        # 消息管理
│   ├── PrivateMessages.vue
│   ├── GroupMessages.vue
│   ├── MessageRecall.vue
│   └── ChatroomMessages.vue
├── finance/                        # 财务中心
│   ├── Redpackets.vue
│   ├── RedpacketDetails.vue
│   ├── Transfers.vue
│   ├── ResetPassword.vue
│   ├── BalanceAdjust.vue
│   └── WalletLogs.vue
├── checkin/                        # 签到系统
│   ├── CheckinRules.vue
│   └── CheckinRecords.vue
├── team/                           # 团队系统
│   ├── InviteCodes.vue
│   ├── TeamStructure.vue
│   ├── TeamStatistics.vue
│   └── TeamMembers.vue
├── studio/                         # 工作室系统
│   ├── StudioList.vue
│   ├── StudioApprovals.vue
│   └── StudioSubsidies.vue
└── system/                         # 系统配置
    ├── SystemAdmins.vue
    ├── SystemRoles.vue
    ├── SystemAnnouncements.vue
    └── OperationLogs.vue
```

## 注意事项

1. **应用管理的子菜单**：应用详情页面的子菜单（基本信息、功能配置等）应该在 `ApplicationDetail.vue` 组件内通过 Tab 或侧边栏导航显示，而不是在主菜单中显示。

2. **路由守卫**：所有 `/admin/*` 路由都需要 `requiresAuth: true`，确保用户已登录。

3. **默认重定向**：
   - `/admin` → `/admin/applications`
   - `/admin/users` → `/admin/users/list`
   - `/admin/groups` → `/admin/groups/list`
   - `/admin/messages` → `/admin/messages/private`
   - `/admin/finance` → `/admin/finance/redpackets`
   - `/admin/checkin` → `/admin/checkin/rules`
   - `/admin/team` → `/admin/team/invite-codes`
   - `/admin/studio` → `/admin/studio/list`
   - `/admin/system` → `/admin/system/admins`

4. **应用详情子路由**：当访问 `/admin/applications/:appKey` 时，默认重定向到 `/admin/applications/:appKey/basic`。

