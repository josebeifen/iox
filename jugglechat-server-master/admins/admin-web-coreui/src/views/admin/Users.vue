<template>
  <CContainer fluid>
    <!-- 统计卡片 -->
    <CRow class="mb-4">
      <CCol :md="3">
        <CCard class="shadow-sm border-top border-top-4 border-top-primary">
          <CCardBody>
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-body-secondary small mb-1">总用户数</div>
                <div class="fs-4 fw-bold text-primary">{{ formatNumber(totalUsers) }}</div>
              </div>
              <div class="bg-primary bg-opacity-10 text-primary rounded-circle p-3">
                <CIcon icon="cil-people" size="xl" />
              </div>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
      <CCol :md="3">
        <CCard class="shadow-sm border-top border-top-4 border-top-success">
          <CCardBody>
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-body-secondary small mb-1">正常用户</div>
                <div class="fs-4 fw-bold text-success">{{ formatNumber(normalUsers) }}</div>
              </div>
              <div class="bg-success bg-opacity-10 text-success rounded-circle p-3">
                <CIcon icon="cil-check-circle" size="xl" />
              </div>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
      <CCol :md="3">
        <CCard class="shadow-sm border-top border-top-4 border-top-danger">
          <CCardBody>
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-body-secondary small mb-1">已禁用</div>
                <div class="fs-4 fw-bold text-danger">{{ formatNumber(bannedUsers) }}</div>
              </div>
              <div class="bg-danger bg-opacity-10 text-danger rounded-circle p-3">
                <CIcon icon="cil-ban" size="xl" />
              </div>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
      <CCol :md="3">
        <CCard class="shadow-sm border-top border-top-4 border-top-info">
          <CCardBody>
            <div class="d-flex justify-content-between align-items-start">
  <div>
                <div class="text-body-secondary small mb-1">已认证</div>
                <div class="fs-4 fw-bold text-info">{{ formatNumber(verifiedUsers) }}</div>
              </div>
              <div class="bg-info bg-opacity-10 text-info rounded-circle p-3">
                <CIcon icon="cil-shield-alt" size="xl" />
              </div>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>

    <CRow>
      <CCol>
        <CCard class="shadow-sm">
          <CCardHeader class="bg-white border-bottom">
            <div class="d-flex justify-content-between align-items-center">
              <CCardTitle class="mb-0 fw-semibold">
                <CIcon icon="cil-people" class="me-2 text-primary" />
                用户列表
              </CCardTitle>
              <CButton color="primary" class="btn-action-primary" @click="handleAddUser">
                <CIcon icon="cil-user-plus" class="me-2" />
                新增用户
              </CButton>
            </div>
      </CCardHeader>
      <CCardBody>
            <!-- 错误提示 -->
            <CAlert v-if="errorMessage" color="danger" dismissible @dismiss="errorMessage = ''" class="mb-3">
              <CIcon icon="cil-warning" class="me-2" />
              {{ errorMessage }}
            </CAlert>

            <!-- App Key 提示 -->
            <CAlert v-if="!appKey" color="warning" class="mb-3">
              <CIcon icon="cil-info" class="me-2" />
              请先设置应用 Key (app_key)，否则无法查询用户数据。
              <CButton color="link" size="sm" class="p-0 ms-2" @click="showAppKeyModal = true">
                立即设置
              </CButton>
            </CAlert>

            <!-- 搜索筛选区域 -->
            <CCard class="mb-4 search-filter-card">
              <CCardBody>
                <CRow class="g-3">
                  <CCol :md="3">
                    <CFormInput
                      v-model="searchForm.userId"
                      placeholder="用户ID"
                      @keyup.enter="handleSearch"
                    >
                      <template #label>
                        <CIcon icon="cil-user" class="me-1" />
                        用户ID
                      </template>
                    </CFormInput>
                  </CCol>
                  <CCol :md="3">
                    <CFormInput
                      v-model="searchForm.phone"
                      placeholder="手机号"
                      @keyup.enter="handleSearch"
                    >
                      <template #label>
                        <CIcon icon="cil-phone" class="me-1" />
                        手机号
                      </template>
                    </CFormInput>
                  </CCol>
                  <CCol :md="3">
                    <CFormInput
                      v-model="searchForm.nickname"
                      placeholder="昵称"
                      @keyup.enter="handleSearch"
                    >
                      <template #label>
                        <CIcon icon="cil-pencil" class="me-1" />
                        昵称
                      </template>
                    </CFormInput>
                  </CCol>
                  <CCol :md="3">
                    <CFormSelect v-model="searchForm.status" @change="handleSearch">
                      <template #label>
                        <CIcon icon="cil-info" class="me-1" />
                        账户状态
                      </template>
                      <option value="">全部状态</option>
                      <option value="0">正常</option>
                      <option value="1">已禁用</option>
                    </CFormSelect>
                  </CCol>
                  <CCol :md="3">
                    <CFormSelect v-model="searchForm.kycStatus" @change="handleSearch">
                      <template #label>
                        <CIcon icon="cil-shield-alt" class="me-1" />
                        认证状态
                      </template>
                      <option value="">全部认证状态</option>
                      <option value="verified">已认证</option>
                      <option value="pending">待认证</option>
                      <option value="unverified">未认证</option>
                    </CFormSelect>
                  </CCol>
                  <CCol :md="3">
                    <CFormInput
                      v-model="searchForm.startDate"
                      type="date"
                      @change="handleSearch"
                    >
                      <template #label>
                        <CIcon icon="cil-calendar" class="me-1" />
                        注册开始时间
                      </template>
                    </CFormInput>
                  </CCol>
                  <CCol :md="3">
                    <CFormInput
                      v-model="searchForm.endDate"
                      type="date"
                      @change="handleSearch"
                    >
                      <template #label>
                        <CIcon icon="cil-calendar" class="me-1" />
                        注册结束时间
                      </template>
                    </CFormInput>
                  </CCol>
                  <CCol :md="12">
                    <div class="d-flex gap-2 justify-content-end">
                      <CButton 
                        color="primary" 
                        class="btn-action-primary"
                        @click="handleSearch" 
                        :disabled="loading"
                      >
                        <CIcon icon="cil-magnifying-glass" class="me-2" />
                        搜索
                      </CButton>
                      <CButton 
                        color="secondary" 
                        variant="outline"
                        class="btn-action-secondary"
                        @click="handleReset" 
                        :disabled="loading"
                      >
                        <CIcon icon="cil-reload" class="me-2" />
                        重置
                      </CButton>
                      <CButton 
                        color="info" 
                        variant="outline"
                        class="btn-action-info"
                        @click="loadUsers" 
                        :disabled="loading"
                      >
                        <CIcon icon="cil-sync" :class="{ 'spinning': loading }" class="me-2" />
                        刷新
                      </CButton>
                    </div>
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>

            <!-- 用户列表表格 -->
            <div v-if="loading" class="text-center py-5">
              <CSpinner />
              <div class="mt-3 text-body-secondary">加载中...</div>
            </div>
            <CTable
              v-else
              align="middle"
              class="mb-0"
              hover
              responsive
              :items="tableItems"
              :fields="tableFields"
            >
              <template #avatar="{ item }">
                <CAvatar
                  :src="getAvatarUrl(item)"
                  size="md"
                  :status="item.status === 0 ? 'success' : 'danger'"
                />
              </template>

              <template #user_info="{ item }">
                <div>
                  <div class="fw-semibold">{{ item.nickname || '未设置' }}</div>
                  <div class="small text-body-secondary">
                    <CIcon icon="cil-tag" size="sm" class="me-1" />
                    ID: {{ item.user_id }}
                  </div>
                </div>
              </template>

              <template #phone="{ item }">
                {{ item.phone || '未绑定' }}
              </template>

              <template #kyc_status="{ item }">
                <CBadge :color="getKycBadgeColor(item.kyc_status)">
                  {{ getKycStatusText(item.kyc_status) }}
                </CBadge>
              </template>

              <template #status="{ item }">
                <CBadge :color="item.status === 0 ? 'success' : 'danger'">
                  {{ item.status === 0 ? '正常' : '已禁用' }}
                </CBadge>
              </template>

              <template #created_time="{ item }">
                {{ formatDate(item.created_time) }}
              </template>

              <template #last_active_time="{ item }">
                {{ formatDate(item.last_active_time) }}
              </template>

              <template #inviter="{ item }">
                {{ item.inviter_id || '无' }}
              </template>

              <template #actions="{ item }">
                <CDropdown>
                  <CDropdownToggle color="transparent" size="sm" class="px-2">
                    <CIcon icon="cil-options" />
                  </CDropdownToggle>
                  <CDropdownMenu>
                    <CDropdownItem @click="handleViewDetail(item)">
                      <CIcon icon="cil-info" class="me-2" />
                      查看详情
                    </CDropdownItem>
                    <CDropdownItem @click="handleViewWallet(item)">
                      <CIcon icon="cil-wallet" class="me-2" />
                      查看钱包
                    </CDropdownItem>
                    <CDropdownItem @click="handleViewBills(item)">
                      <CIcon icon="cil-list" class="me-2" />
                      查看账单
                    </CDropdownItem>
                    <CDropdownItem @click="handleViewTeam(item)">
                      <CIcon icon="cil-people" class="me-2" />
                      查看团队
                    </CDropdownItem>
                    <CDropdownDivider />
                    <CDropdownItem @click="handleToggleStatus(item)">
                      <CIcon
                        :icon="item.status === 0 ? 'cil-ban' : 'cil-check-circle'"
                        class="me-2"
                      />
                      {{ item.status === 0 ? '禁用账户' : '启用账户' }}
                    </CDropdownItem>
                    <CDropdownItem @click="handleResetPassword(item)">
                      <CIcon icon="cil-lock-locked" class="me-2" />
                      重置密码
                    </CDropdownItem>
                    <CDropdownItem @click="handleAdjustWallet(item)">
                      <CIcon icon="cil-dollar" class="me-2" />
                      调整钱包
                    </CDropdownItem>
                  </CDropdownMenu>
                </CDropdown>
              </template>
            </CTable>

            <!-- 空状态 -->
            <div v-if="!loading && users.length === 0" class="text-center py-5">
              <CIcon icon="cil-inbox" size="3xl" class="text-body-secondary mb-3" />
              <div class="text-body-secondary">暂无用户数据</div>
              <div v-if="!appKey" class="text-body-secondary small mt-2">
                请先设置应用 Key 后再查询
              </div>
            </div>

            <!-- 分页和加载更多 -->
            <CRow v-if="users.length > 0" class="mt-4">
              <CCol class="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div class="text-body-secondary">
                  共 {{ total }} 条记录
                  <span v-if="hasMore" class="text-warning ms-2">
                    <CIcon icon="cil-info" class="me-1" />
                    还有更多数据
                  </span>
                </div>
                <div class="d-flex gap-2 align-items-center">
                  <CButton
                    v-if="hasMore"
                    color="info"
                    variant="outline"
                    size="sm"
                    @click="loadUsers(true)"
                    :disabled="loading"
                  >
                    <CIcon icon="cil-sync" :class="{ 'spinning': loading }" class="me-2" />
                    加载全部数据
                  </CButton>
                  <CPagination
                    v-model:active-page="currentPage"
                    :pages="totalPages"
                    @update:active-page="handlePageChange"
                  />
                </div>
              </CCol>
            </CRow>
      </CCardBody>
    </CCard>
      </CCol>
    </CRow>

    <!-- App Key 设置弹窗 -->
    <CModal
      v-model:visible="showAppKeyModal"
      title="设置应用 Key"
      @close="showAppKeyModal = false"
    >
      <CForm @submit.prevent="handleSetAppKey">
        <div class="mb-3">
          <CFormLabel>应用 Key (app_key)</CFormLabel>
          <CFormInput
            v-model="appKeyInput"
            placeholder="请输入应用 Key"
            required
          />
          <CFormText class="text-body-secondary small mt-1">
            应用 Key 用于标识不同的应用实例，请从系统管理员处获取
          </CFormText>
        </div>
        <template #footer>
          <CButton color="secondary" @click="showAppKeyModal = false">取消</CButton>
          <CButton color="primary" type="submit">确认设置</CButton>
        </template>
      </CForm>
    </CModal>

    <!-- 调整钱包弹窗 -->
    <CModal
      v-model:visible="walletModalVisible"
      title="调整钱包余额"
      size="lg"
      @close="handleCloseWalletModal"
    >
      <CAlert v-if="selectedUser" color="info" class="mb-3">
        <CIcon icon="cil-user" class="me-2" />
        用户：<strong>{{ selectedUser.nickname || selectedUser.user_id }}</strong>
        <span v-if="selectedUser.phone" class="ms-2">手机号：{{ selectedUser.phone }}</span>
      </CAlert>
      <CForm @submit.prevent="handleSubmitWalletAdjust">
        <div class="mb-3">
          <CFormLabel>钱包类型 <span class="text-danger">*</span></CFormLabel>
          <CFormSelect v-model="walletForm.walletType" required>
            <option value="">请选择钱包类型</option>
            <option value="subsidy">补贴钱包</option>
            <option value="salary">薪资钱包</option>
            <option value="bean">金豆钱包</option>
          </CFormSelect>
        </div>
        <div class="mb-3">
          <CFormLabel>操作类型 <span class="text-danger">*</span></CFormLabel>
          <CFormSelect v-model="walletForm.operation" required>
            <option value="">请选择操作类型</option>
            <option value="add">增加金额</option>
            <option value="subtract">减少金额</option>
          </CFormSelect>
        </div>
        <div class="mb-3">
          <CFormLabel>金额 <span class="text-danger">*</span></CFormLabel>
          <CFormInput
            v-model.number="walletForm.amount"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="请输入金额（必须大于0）"
            required
          />
          <CFormText class="text-body-secondary small mt-1">
            请输入要调整的金额，支持小数点后两位
          </CFormText>
        </div>
        <div class="mb-3">
          <CFormLabel>调整原因 <span class="text-danger">*</span></CFormLabel>
          <CFormTextarea
            v-model="walletForm.reason"
            rows="3"
            placeholder="请详细说明调整原因，此信息将记录在账单中"
            required
          />
          <CFormText class="text-body-secondary small mt-1">
            调整原因将记录在账单中，请如实填写
          </CFormText>
  </div>
        <template #footer>
          <CButton color="secondary" @click="handleCloseWalletModal" :disabled="walletSubmitting">取消</CButton>
          <CButton color="primary" type="submit" :disabled="walletSubmitting">
            <CSpinner v-if="walletSubmitting" size="sm" class="me-2" />
            确认调整
          </CButton>
        </template>
      </CForm>
    </CModal>

    <!-- 重置密码弹窗 -->
    <CModal
      v-model:visible="passwordModalVisible"
      title="重置用户密码"
      @close="handleClosePasswordModal"
    >
      <CAlert color="warning">
        <CIcon icon="cil-warning" class="me-2" />
        确定要重置用户 <strong>{{ selectedUser?.nickname || selectedUser?.user_id }}</strong> 的密码吗？
        重置后密码将发送到用户手机号。
      </CAlert>
      <template #footer>
        <CButton color="secondary" @click="handleClosePasswordModal">取消</CButton>
        <CButton color="primary" @click="handleConfirmResetPassword" :disabled="passwordSubmitting">
          <CSpinner v-if="passwordSubmitting" size="sm" class="me-2" />
          确认重置
        </CButton>
      </template>
    </CModal>

    <!-- 新增用户弹窗 -->
    <CModal
      v-model:visible="addUserModalVisible"
      size="lg"
      @close="handleCloseAddUserModal"
      :backdrop="!addUserSubmitting"
      class="add-user-modal"
    >
      <template #header>
        <div class="d-flex align-items-center w-100">
          <div class="modal-header-icon me-3">
            <CIcon icon="cil-user-plus" size="xl" class="text-primary" />
          </div>
          <div>
            <h5 class="mb-0 fw-semibold">新增用户</h5>
            <small class="text-muted">填写以下信息创建新用户</small>
          </div>
        </div>
      </template>

      <CForm @submit.prevent="handleSubmitAddUser" novalidate class="add-user-form">
        <!-- 基本信息卡片 -->
        <CCard class="mb-4 border-0 shadow-sm">
          <CCardHeader class="bg-light border-0 py-3">
            <div class="d-flex align-items-center">
              <CIcon icon="cil-info" class="text-primary me-2" />
              <h6 class="mb-0 fw-semibold">基本信息</h6>
            </div>
          </CCardHeader>
          <CCardBody class="p-4">
            <CRow class="g-4">
              <!-- 用户名 -->
              <CCol :md="6">
                <div class="form-field-wrapper">
                  <CFormLabel class="form-label-custom fw-semibold mb-2">
                    <CIcon icon="cil-user" class="me-2 text-primary" />
                    用户名 <span class="text-danger">*</span>
                  </CFormLabel>
                  <CInputGroup class="input-group-custom">
                    <CInputGroupText class="input-icon-wrapper">
                      <CIcon icon="cil-user" class="input-icon" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="addUserForm.nickname"
                      placeholder="请输入用户名（3-20个字符）"
                      :invalid="!!addUserFormErrors.nickname"
                      @blur="validateField('nickname')"
                      @input="clearFieldError('nickname')"
                      class="input-custom"
                    />
                  </CInputGroup>
                  <CFormFeedback v-if="addUserFormErrors.nickname" class="d-block mt-2">
                    <CIcon icon="cil-warning" size="sm" class="me-1" />
                    {{ addUserFormErrors.nickname }}
                  </CFormFeedback>
                  <CFormText v-else class="text-body-secondary small mt-2 d-block">
                    <CIcon icon="cil-info" size="sm" class="me-1" />
                    用户名长度为 3-20 个字符
                  </CFormText>
                </div>
              </CCol>

              <!-- 用户ID -->
              <CCol :md="6">
                <div class="form-field-wrapper">
                  <CFormLabel class="form-label-custom fw-semibold mb-2">
                    <CIcon icon="cil-badge" class="me-2 text-primary" />
                    用户ID <span class="text-danger">*</span>
                  </CFormLabel>
                  <CInputGroup class="input-group-custom">
                    <CInputGroupText class="input-icon-wrapper">
                      <CIcon icon="cil-badge" class="input-icon" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="addUserForm.user_id"
                      placeholder="请输入用户ID（唯一标识）"
                      :invalid="!!addUserFormErrors.user_id"
                      @blur="validateField('user_id')"
                      @input="clearFieldError('user_id')"
                      class="input-custom"
                    />
                  </CInputGroup>
                  <CFormFeedback v-if="addUserFormErrors.user_id" class="d-block mt-2">
                    <CIcon icon="cil-warning" size="sm" class="me-1" />
                    {{ addUserFormErrors.user_id }}
                  </CFormFeedback>
                  <CFormText v-else class="text-body-secondary small mt-2 d-block">
                    <CIcon icon="cil-info" size="sm" class="me-1" />
                    用户ID将作为唯一标识，不能重复
                  </CFormText>
                </div>
              </CCol>

              <!-- 手机号 -->
              <CCol :md="6">
                <div class="form-field-wrapper">
                  <CFormLabel class="form-label-custom fw-semibold mb-2">
                    <CIcon icon="cil-phone" class="me-2 text-primary" />
                    手机号
                  </CFormLabel>
                  <CInputGroup class="input-group-custom">
                    <CInputGroupText class="input-icon-wrapper">
                      <CIcon icon="cil-phone" class="input-icon" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="addUserForm.phone"
                      type="tel"
                      placeholder="请输入手机号（可选）"
                      :invalid="!!addUserFormErrors.phone"
                      @blur="validateField('phone')"
                      @input="clearFieldError('phone')"
                      class="input-custom"
                    />
                  </CInputGroup>
                  <CFormFeedback v-if="addUserFormErrors.phone" class="d-block mt-2">
                    <CIcon icon="cil-warning" size="sm" class="me-1" />
                    {{ addUserFormErrors.phone }}
                  </CFormFeedback>
                  <CFormText v-else class="text-body-secondary small mt-2 d-block">
                    <CIcon icon="cil-info" size="sm" class="me-1" />
                    手机号可用于登录和找回密码
                  </CFormText>
                </div>
              </CCol>

              <!-- 邮箱 -->
              <CCol :md="6">
                <div class="form-field-wrapper">
                  <CFormLabel class="form-label-custom fw-semibold mb-2">
                    <CIcon icon="cil-envelope" class="me-2 text-primary" />
                    邮箱
                  </CFormLabel>
                  <CInputGroup class="input-group-custom">
                    <CInputGroupText class="input-icon-wrapper">
                      <CIcon icon="cil-envelope" class="input-icon" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="addUserForm.email"
                      type="email"
                      placeholder="请输入邮箱地址（可选）"
                      :invalid="!!addUserFormErrors.email"
                      @blur="validateField('email')"
                      @input="clearFieldError('email')"
                      class="input-custom"
                    />
                  </CInputGroup>
                  <CFormFeedback v-if="addUserFormErrors.email" class="d-block mt-2">
                    <CIcon icon="cil-warning" size="sm" class="me-1" />
                    {{ addUserFormErrors.email }}
                  </CFormFeedback>
                  <CFormText v-else class="text-body-secondary small mt-2 d-block">
                    <CIcon icon="cil-info" size="sm" class="me-1" />
                    邮箱可用于登录和找回密码
                  </CFormText>
                </div>
              </CCol>
            </CRow>
          </CCardBody>
        </CCard>

        <!-- 安全设置卡片 -->
        <CCard class="mb-4 border-0 shadow-sm">
          <CCardHeader class="bg-light border-0 py-3">
            <div class="d-flex align-items-center">
              <CIcon icon="cil-lock-locked" class="text-primary me-2" />
              <h6 class="mb-0 fw-semibold">安全设置</h6>
            </div>
          </CCardHeader>
          <CCardBody class="p-4">
            <CRow class="g-4">
              <!-- 登录密码 -->
              <CCol :md="6">
                <div class="form-field-wrapper">
                  <CFormLabel class="form-label-custom fw-semibold mb-2">
                    <CIcon icon="cil-lock-locked" class="me-2 text-primary" />
                    登录密码 <span class="text-danger">*</span>
                  </CFormLabel>
                  <CInputGroup class="input-group-custom">
                    <CInputGroupText class="input-icon-wrapper">
                      <CIcon icon="cil-lock-locked" class="input-icon" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="addUserForm.password"
                      type="password"
                      placeholder="请输入登录密码（至少8位）"
                      :invalid="!!addUserFormErrors.password"
                      @blur="validateField('password')"
                      @input="clearFieldError('password')"
                      class="input-custom"
                    />
                  </CInputGroup>
                  <CFormFeedback v-if="addUserFormErrors.password" class="d-block mt-2">
                    <CIcon icon="cil-warning" size="sm" class="me-1" />
                    {{ addUserFormErrors.password }}
                  </CFormFeedback>
                  <CFormText v-else class="text-body-secondary small mt-2 d-block">
                    <CIcon icon="cil-info" size="sm" class="me-1" />
                    密码长度至少 8 位，建议包含字母和数字
                  </CFormText>
                </div>
              </CCol>

              <!-- 确认密码 -->
              <CCol :md="6">
                <div class="form-field-wrapper">
                  <CFormLabel class="form-label-custom fw-semibold mb-2">
                    <CIcon icon="cil-lock-locked" class="me-2 text-primary" />
                    确认密码 <span class="text-danger">*</span>
                  </CFormLabel>
                  <CInputGroup class="input-group-custom">
                    <CInputGroupText class="input-icon-wrapper">
                      <CIcon icon="cil-lock-locked" class="input-icon" />
                    </CInputGroupText>
                    <CFormInput
                      v-model="addUserForm.confirmPassword"
                      type="password"
                      placeholder="请再次输入密码"
                      :invalid="!!addUserFormErrors.confirmPassword"
                      @blur="validateField('confirmPassword')"
                      @input="clearFieldError('confirmPassword')"
                      class="input-custom"
                    />
                  </CInputGroup>
                  <CFormFeedback v-if="addUserFormErrors.confirmPassword" class="d-block mt-2">
                    <CIcon icon="cil-warning" size="sm" class="me-1" />
                    {{ addUserFormErrors.confirmPassword }}
                  </CFormFeedback>
                </div>
              </CCol>
            </CRow>
          </CCardBody>
        </CCard>

        <!-- 其他信息卡片 -->
        <CCard class="mb-4 border-0 shadow-sm">
          <CCardHeader class="bg-light border-0 py-3">
            <div class="d-flex align-items-center">
              <CIcon icon="cil-image" class="text-primary me-2" />
              <h6 class="mb-0 fw-semibold">其他信息</h6>
            </div>
          </CCardHeader>
          <CCardBody class="p-4">
            <div class="form-field-wrapper">
              <CFormLabel class="form-label-custom fw-semibold mb-2">
                <CIcon icon="cil-image" class="me-2 text-primary" />
                头像URL
              </CFormLabel>
              <CInputGroup class="input-group-custom">
                <CInputGroupText class="input-icon-wrapper">
                  <CIcon icon="cil-image" class="input-icon" />
                </CInputGroupText>
                <CFormInput
                  v-model="addUserForm.avatar"
                  type="url"
                  placeholder="请输入头像图片URL（可选）"
                  :invalid="!!addUserFormErrors.avatar"
                  @blur="validateField('avatar')"
                  @input="clearFieldError('avatar')"
                  class="input-custom"
                />
              </CInputGroup>
              <CFormFeedback v-if="addUserFormErrors.avatar" class="d-block mt-2">
                <CIcon icon="cil-warning" size="sm" class="me-1" />
                {{ addUserFormErrors.avatar }}
              </CFormFeedback>
              <CFormText v-else class="text-body-secondary small mt-2 d-block">
                <CIcon icon="cil-info" size="sm" class="me-1" />
                支持图片URL链接，留空将使用默认头像
              </CFormText>
            </div>
          </CCardBody>
        </CCard>

        <template #footer>
          <div class="d-flex justify-content-end gap-3 w-100">
            <CButton 
              color="secondary" 
              variant="outline"
              @click="handleCloseAddUserModal" 
              :disabled="addUserSubmitting"
              class="px-4"
            >
              <CIcon icon="cil-x" class="me-2" />
              取消
            </CButton>
            <CButton 
              color="primary" 
              type="submit" 
              :disabled="addUserSubmitting"
              class="px-4 btn-action-primary"
            >
              <CSpinner v-if="addUserSubmitting" size="sm" class="me-2" />
              <CIcon v-else icon="cil-check" class="me-2" />
              {{ addUserSubmitting ? '保存中...' : '保存' }}
            </CButton>
          </div>
        </template>
      </CForm>
    </CModal>
  </CContainer>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CCardTitle,
  CButton,
  CInputGroup,
  CInputGroupText,
  CForm,
  CFormInput,
  CFormSelect,
  CFormLabel,
  CFormTextarea,
  CFormText,
  CTable,
  CPagination,
  CBadge,
  CAvatar,
  CDropdown,
  CDropdownToggle,
  CDropdownMenu,
  CDropdownItem,
  CDropdownDivider,
  CModal,
  CAlert,
  CSpinner,
} from '@coreui/vue-pro'
import CIcon from '@coreui/icons-vue'
import { getUsers, banUsers, unbanUsers, resetUserPassword, adjustUserWallet, addUser } from '@/services/userService'
import { useAdminStore } from '@/stores/adminStore'
import type { User } from '@/services/userService'

const router = useRouter()
const adminStore = useAdminStore()

// App Key 相关
const appKey = computed(() => adminStore.appKey)
const showAppKeyModal = ref(false)
const appKeyInput = ref('')

// 搜索表单
const searchForm = ref({
  userId: '',
  phone: '',
  nickname: '',
  status: '',
  kycStatus: '',
  startDate: '',
  endDate: '',
})

// 表格数据
const users = ref<User[]>([])
const loading = ref(false)
const errorMessage = ref('')
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(50) // 增加每页数量
const offset = ref<string | undefined>()
const hasMore = ref(true) // 是否还有更多数据

// 弹窗状态
const walletModalVisible = ref(false)
const passwordModalVisible = ref(false)
const addUserModalVisible = ref(false)
const selectedUser = ref<User | null>(null)
const walletSubmitting = ref(false)
const passwordSubmitting = ref(false)
const addUserSubmitting = ref(false)

// 钱包调整表单
const walletForm = ref({
  walletType: '',
  operation: '',
  amount: 0,
  reason: '',
})

// 新增用户表单接口定义
interface UserForm {
  user_id: string
  nickname: string
  phone: string
  email: string
  avatar: string
  password: string
  confirmPassword: string
}

// 表单错误信息接口
interface UserFormErrors {
  user_id?: string
  nickname?: string
  phone?: string
  email?: string
  avatar?: string
  password?: string
  confirmPassword?: string
}

// 添加用户表单
const addUserForm = ref<UserForm>({
  user_id: '',
  nickname: '',
  phone: '',
  email: '',
  avatar: '',
  password: '',
  confirmPassword: '',
})

// 表单错误信息
const addUserFormErrors = ref<UserFormErrors>({})

// 统计信息
const totalUsers = computed(() => users.value.length)
const normalUsers = computed(() => users.value.filter(u => u.status === 0).length)
const bannedUsers = computed(() => users.value.filter(u => u.status === 1).length)
const verifiedUsers = computed(() => users.value.filter(u => u.kyc_status === 'verified').length)

// 表格字段定义
const tableFields = [
  { key: 'avatar', label: '头像', _style: 'width:80px' },
  { key: 'user_info', label: '用户信息', _style: 'width:200px' },
  { key: 'phone', label: '手机号', _style: 'width:120px' },
  { key: 'kyc_status', label: '实名认证', _style: 'width:100px' },
  { key: 'status', label: '账户状态', _style: 'width:100px' },
  { key: 'created_time', label: '注册时间', _style: 'width:150px' },
  { key: 'last_active_time', label: '最后登录', _style: 'width:150px' },
  { key: 'inviter', label: '上级推荐人', _style: 'width:120px' },
  { key: 'actions', label: '操作', _style: 'width:100px' },
]

// 表格数据项（添加扩展字段）
const tableItems = computed(() => {
  return users.value.map((user) => ({
    ...user,
    phone: user.phone || '',
    kyc_status: user.kyc_status || 'unverified',
    inviter_id: user.inviter_id || '',
  }))
})

// 总页数
const totalPages = computed(() => {
  return Math.ceil(total.value / pageSize.value) || 1
})

// 获取头像URL
const getAvatarUrl = (user: User) => {
  return user.avatar || user.user_portrait || '/default-avatar.png'
}

// 获取实名认证状态文本
const getKycStatusText = (status?: string) => {
  const map: Record<string, string> = {
    verified: '已认证',
    pending: '待认证',
    unverified: '未认证',
  }
  return map[status || 'unverified'] || '未认证'
}

// 获取实名认证状态颜色
const getKycBadgeColor = (status?: string) => {
  const map: Record<string, string> = {
    verified: 'success',
    pending: 'warning',
    unverified: 'secondary',
  }
  return map[status || 'unverified'] || 'secondary'
}

// 格式化日期
const formatDate = (timestamp?: number) => {
  if (!timestamp) return '-'
  // 后端返回的是 UnixMilli，直接使用
  const date = new Date(timestamp)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// 格式化数字
const formatNumber = (num: number) => {
  return new Intl.NumberFormat('zh-CN').format(num)
}

// 设置 App Key
const handleSetAppKey = () => {
  if (appKeyInput.value.trim()) {
    adminStore.setAppKey(appKeyInput.value.trim())
    showAppKeyModal.value = false
    appKeyInput.value = ''
    loadUsers()
  }
}

// 加载用户列表（支持分页加载所有数据）
const loadUsers = async (loadAll = false) => {
  if (!appKey.value) {
    errorMessage.value = '请先设置应用 Key (app_key)'
    users.value = []
    return
  }

  loading.value = true
  errorMessage.value = ''
  
  // 如果是加载所有数据，重置状态
  if (loadAll) {
    users.value = []
    offset.value = undefined
    currentPage.value = 1
    hasMore.value = true
  }
  
  try {
    const allUsers: User[] = []
    let currentOffset: string | undefined = offset.value
    
    // 循环加载所有数据
    do {
      const params: any = {
        count: pageSize.value,
        app_key: appKey.value,
      }

      if (currentOffset) {
        params.offset = currentOffset
      }

      if (searchForm.value.userId) {
        params.user_id = searchForm.value.userId
      }
      if (searchForm.value.nickname) {
        params.nickname = searchForm.value.nickname
      }

      const response = await getUsers(params)
      const items = response.items || []
      
      if (items.length > 0) {
        allUsers.push(...items)
        currentOffset = response.offset
        
        // 如果返回的数据少于请求的数量，说明没有更多数据了
        if (items.length < pageSize.value) {
          hasMore.value = false
          break
        }
      } else {
        hasMore.value = false
        break
      }
      
      // 如果不需要加载所有数据，只加载一页
      if (!loadAll) {
        break
      }
    } while (hasMore.value && loadAll)
    
    if (loadAll) {
      // 加载所有数据时，替换整个列表
      users.value = allUsers
      offset.value = currentOffset
    } else {
      // 分页加载时，追加或替换数据
      if (currentPage.value === 1) {
        users.value = allUsers
      } else {
        users.value.push(...allUsers)
      }
      offset.value = currentOffset
    }
    
    total.value = users.value.length
    
    // 如果没有数据且不是第一页，返回第一页
    if (users.value.length === 0 && currentPage.value > 1) {
      currentPage.value = 1
      offset.value = undefined
      await loadUsers(loadAll)
    }
  } catch (error: any) {
    console.error('加载用户列表失败:', error)
    errorMessage.value = error.message || '加载用户列表失败，请稍后重试'
    users.value = []
    
    // 如果是 app_key 相关的错误，提示设置
    if (error.message && error.message.includes('app')) {
      showAppKeyModal.value = true
    }
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  offset.value = undefined
  hasMore.value = true
  loadUsers(true) // 搜索时加载所有匹配的数据
}

// 重置搜索
const handleReset = () => {
  searchForm.value = {
    userId: '',
    phone: '',
    nickname: '',
    status: '',
    kycStatus: '',
    startDate: '',
    endDate: '',
  }
  currentPage.value = 1
  offset.value = undefined
  hasMore.value = true
  loadUsers(true) // 重置时加载所有数据
}

// 分页变化
const handlePageChange = async (page: number) => {
  currentPage.value = page
  // 如果当前页的数据还没有加载，加载更多数据
  const expectedCount = page * pageSize.value
  if (users.value.length < expectedCount && hasMore.value) {
    await loadUsers(false) // 分页加载
  }
}

// 查看详情
const handleViewDetail = (user: User) => {
  router.push(`/admin/users/${user.user_id}`)
}

// 查看钱包
const handleViewWallet = (user: User) => {
  router.push(`/admin/users/${user.user_id}/wallets`)
}

// 查看账单
const handleViewBills = (user: User) => {
  router.push(`/admin/bill?user_id=${user.user_id}`)
}

// 查看团队
const handleViewTeam = (user: User) => {
  router.push(`/admin/team?user_id=${user.user_id}`)
}

// 切换账户状态
const handleToggleStatus = async (user: User) => {
  try {
    const isBanned = user.status === 1
    if (isBanned) {
      await unbanUsers([{ user_id: user.user_id }])
    } else {
      await banUsers([{ user_id: user.user_id, ban_type: 1 }])
    }
    await loadUsers()
    errorMessage.value = ''
  } catch (error: any) {
    console.error('操作失败:', error)
    errorMessage.value = error.message || '操作失败，请稍后重试'
  }
}

// 重置密码
const handleResetPassword = (user: User) => {
  selectedUser.value = user
  passwordModalVisible.value = true
}

const handleClosePasswordModal = () => {
  passwordModalVisible.value = false
  selectedUser.value = null
}

const handleConfirmResetPassword = async () => {
  if (!selectedUser.value) return
  passwordSubmitting.value = true
  try {
    // 生成随机密码（8位数字+字母）
    const newPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8)
    await resetUserPassword(selectedUser.value.user_id, newPassword)
    
    // 显示成功消息（密码会通过短信发送给用户）
    errorMessage.value = ''
    passwordModalVisible.value = false
    
    // 显示成功提示
    alert(`密码重置成功！新密码已发送到用户手机号：${selectedUser.value.phone || '未绑定手机号'}`)
  } catch (error: any) {
    console.error('重置密码失败:', error)
    errorMessage.value = error.message || '重置密码失败，请稍后重试'
  } finally {
    passwordSubmitting.value = false
  }
}

// 调整钱包
const handleAdjustWallet = (user: User) => {
  selectedUser.value = user
  walletForm.value = {
    walletType: '',
    operation: '',
    amount: 0,
    reason: '',
  }
  walletModalVisible.value = true
}

const handleCloseWalletModal = () => {
  walletModalVisible.value = false
  selectedUser.value = null
  walletForm.value = {
    walletType: '',
    operation: '',
    amount: 0,
    reason: '',
  }
}

const handleSubmitWalletAdjust = async () => {
  if (!selectedUser.value) return
  
  // 验证表单
  if (!walletForm.value.walletType || !walletForm.value.operation || !walletForm.value.amount || !walletForm.value.reason) {
    errorMessage.value = '请填写完整的钱包调整信息'
    return
  }
  
  if (walletForm.value.amount <= 0) {
    errorMessage.value = '调整金额必须大于0'
    return
  }
  
  walletSubmitting.value = true
  try {
    await adjustUserWallet({
      user_id: selectedUser.value.user_id,
      wallet_type: walletForm.value.walletType as 'subsidy' | 'salary' | 'bean',
      operation: walletForm.value.operation as 'add' | 'subtract',
      amount: walletForm.value.amount,
      reason: walletForm.value.reason
    })
    
    walletModalVisible.value = false
    await loadUsers()
    errorMessage.value = ''
    
    // 显示成功提示
    const operationText = walletForm.value.operation === 'add' ? '增加' : '减少'
    const walletTypeText = {
      subsidy: '补贴钱包',
      salary: '薪资钱包',
      bean: '金豆钱包'
    }[walletForm.value.walletType] || walletForm.value.walletType
    
    alert(`钱包调整成功！${operationText} ${walletForm.value.amount} 到 ${walletTypeText}`)
  } catch (error: any) {
    console.error('调整钱包失败:', error)
    errorMessage.value = error.message || '调整钱包失败，请稍后重试'
  } finally {
    walletSubmitting.value = false
  }
}

// 表单字段校验
const validateField = (field: keyof UserForm) => {
  const form = addUserForm.value
  const errors = addUserFormErrors.value

  switch (field) {
    case 'nickname':
      if (!form.nickname || form.nickname.trim() === '') {
        errors.nickname = '请输入用户名'
      } else if (form.nickname.length < 3 || form.nickname.length > 20) {
        errors.nickname = '用户名长度为 3-20 个字符'
      } else {
        delete errors.nickname
      }
      break

    case 'user_id':
      if (!form.user_id || form.user_id.trim() === '') {
        errors.user_id = '请输入用户ID'
      } else if (form.user_id.length < 3) {
        errors.user_id = '用户ID至少需要 3 个字符'
      } else {
        delete errors.user_id
      }
      break

    case 'phone':
      if (form.phone && form.phone.trim() !== '') {
        const phoneRegex = /^1[3-9]\d{9}$/
        if (!phoneRegex.test(form.phone)) {
          errors.phone = '请输入正确的手机号格式'
        } else {
          delete errors.phone
        }
      } else {
        delete errors.phone
      }
      break

    case 'email':
      if (form.email && form.email.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(form.email)) {
          errors.email = '请输入正确的邮箱格式'
        } else {
          delete errors.email
        }
      } else {
        delete errors.email
      }
      break

    case 'password':
      if (!form.password || form.password.trim() === '') {
        errors.password = '请输入登录密码'
      } else if (form.password.length < 8) {
        errors.password = '密码长度至少 8 位'
      } else {
        delete errors.password
        // 如果确认密码已填写，重新校验确认密码
        if (form.confirmPassword) {
          validateField('confirmPassword')
        }
      }
      break

    case 'confirmPassword':
      if (!form.confirmPassword || form.confirmPassword.trim() === '') {
        errors.confirmPassword = '请再次输入密码'
      } else if (form.confirmPassword !== form.password) {
        errors.confirmPassword = '两次输入的密码不一致'
      } else {
        delete errors.confirmPassword
      }
      break

    case 'avatar':
      if (form.avatar && form.avatar.trim() !== '') {
        try {
          new URL(form.avatar)
          delete errors.avatar
        } catch {
          errors.avatar = '请输入正确的URL格式'
        }
      } else {
        delete errors.avatar
      }
      break
  }
}

// 清除字段错误
const clearFieldError = (field: keyof UserFormErrors) => {
  if (addUserFormErrors.value[field]) {
    delete addUserFormErrors.value[field]
  }
}

// 校验整个表单
const validateForm = (): boolean => {
  // 校验所有必填字段
  validateField('nickname')
  validateField('user_id')
  validateField('password')
  validateField('confirmPassword')

  // 校验选填字段（如果已填写）
  if (addUserForm.value.phone) {
    validateField('phone')
  }
  if (addUserForm.value.email) {
    validateField('email')
  }
  if (addUserForm.value.avatar) {
    validateField('avatar')
  }

  // 检查是否有错误
  return Object.keys(addUserFormErrors.value).length === 0
}

// 重置表单
const resetAddUserForm = () => {
  addUserForm.value = {
    user_id: '',
    nickname: '',
    phone: '',
    email: '',
    avatar: '',
    password: '',
    confirmPassword: '',
  }
  addUserFormErrors.value = {}
}

// 打开新增用户弹窗
const handleAddUser = () => {
  resetAddUserForm()
  addUserModalVisible.value = true
}

// 关闭新增用户弹窗
const handleCloseAddUserModal = () => {
  if (addUserSubmitting.value) {
    return // 提交中不允许关闭
  }
  addUserModalVisible.value = false
  resetAddUserForm()
}

// 提交新增用户
const handleSubmitAddUser = async () => {
  // 先进行表单校验
  if (!validateForm()) {
    errorMessage.value = '请检查表单填写是否正确'
    return
  }

  addUserSubmitting.value = true
  errorMessage.value = ''

  try {
    // 调用后端API创建用户
    await addUser({
      user_id: addUserForm.value.user_id.trim(),
      nickname: addUserForm.value.nickname.trim(),
      user_portrait: addUserForm.value.avatar.trim() || undefined,
      ext_fields: {
        phone: addUserForm.value.phone.trim() || undefined,
        email: addUserForm.value.email.trim() || undefined,
        password: addUserForm.value.password, // 密码需要传递给后端
      }
    })
    
    // 提交成功
    addUserModalVisible.value = false
    resetAddUserForm()
    
    // 刷新用户列表
    await loadUsers(true)
    
    // 显示成功提示（使用更友好的方式）
    errorMessage.value = ''
    // 可以在这里添加 toast 通知
    console.log(`用户添加成功！用户ID：${addUserForm.value.user_id}`)
  } catch (error: any) {
    console.error('添加用户失败:', error)
    errorMessage.value = error.message || '添加用户失败，请稍后重试'
    
    // 如果是用户ID重复等错误，可以设置到对应字段
    if (error.message && error.message.includes('已存在') || error.message.includes('重复')) {
      addUserFormErrors.value.user_id = '该用户ID已存在，请使用其他ID'
    }
  } finally {
    addUserSubmitting.value = false
  }
}

// 监听 app_key 变化，自动重新加载用户列表
watch(() => adminStore.appKey, (newAppKey) => {
  if (newAppKey) {
    loadUsers(true) // 切换应用时加载所有数据
  }
})

// 监听全局应用切换事件
onMounted(() => {
  // 如果已有 app_key，直接加载所有数据
  if (appKey.value) {
    loadUsers(true)
  }
  
  // 监听应用切换事件
  window.addEventListener('app-key-changed', () => {
    if (appKey.value) {
      loadUsers(true) // 切换应用时加载所有数据
    }
  })
})
</script>

<style scoped>
.border-top-4 {
  border-top-width: 4px !important;
}

.search-filter-card {
  background-color: var(--cui-body-bg);
  border: 1px solid var(--cui-border-color);
}

.btn-action-primary {
  min-width: 100px;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.btn-action-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.btn-action-secondary {
  min-width: 100px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-action-secondary:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn-action-info {
  min-width: 100px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-action-info:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 深色模式适配 */
:global([data-coreui-theme='dark']) .search-filter-card {
  background-color: var(--cui-body-bg);
  border-color: var(--cui-border-color);
}

/* 新增用户弹窗美化 */
:deep(.add-user-modal) {
  border-radius: 16px;
  overflow: hidden;
}

:deep(.add-user-modal .modal-content) {
  border: none;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

:deep(.add-user-modal .modal-header) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1.5rem;
  border-radius: 16px 16px 0 0;
}

:deep(.add-user-modal .modal-header .btn-close) {
  filter: brightness(0) invert(1);
  opacity: 0.8;
}

:deep(.add-user-modal .modal-header .btn-close:hover) {
  opacity: 1;
}

.modal-header-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.modal-header-icon .icon {
  color: white !important;
}

/* 表单样式 */
.add-user-form {
  padding: 0;
}

.form-field-wrapper {
  position: relative;
}

.form-label-custom {
  color: var(--cui-body-color);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
}

.form-label-custom .icon {
  font-size: 1rem;
}

.input-group-custom {
  margin-bottom: 0;
  position: relative;
}

.input-icon-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 2px solid transparent;
  border-right: none;
  color: white;
  padding: 0.625rem 1rem;
  border-radius: 8px 0 0 8px;
  transition: all 0.3s ease;
  min-width: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.input-icon-wrapper .input-icon {
  font-size: 1rem;
}

.input-custom {
  border: 2px solid var(--cui-border-color);
  border-left: none;
  border-radius: 0 8px 8px 0;
  padding: 0.625rem 1rem;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background-color: var(--cui-body-bg);
  color: var(--cui-body-color);
}

.input-custom:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
  outline: none;
  background-color: var(--cui-body-bg);
}

.input-group-custom:focus-within .input-icon-wrapper {
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.15);
  border-color: #667eea;
}

.input-custom:invalid:not(:placeholder-shown) {
  border-color: var(--cui-danger);
}

.input-group-custom:has(.input-custom:invalid:not(:placeholder-shown)) .input-icon-wrapper {
  background: linear-gradient(135deg, #e55353 0%, #d63384 100%);
}

/* 卡片样式 */
:deep(.add-user-form .card) {
  transition: all 0.3s ease;
}

:deep(.add-user-form .card:hover) {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
}

:deep(.add-user-form .card-header) {
  border-radius: 8px 8px 0 0;
}

:deep(.add-user-form .card-body) {
  border-radius: 0 0 8px 8px;
}

/* 错误提示样式 */
:deep(.add-user-form .invalid-feedback) {
  display: flex;
  align-items: center;
  color: var(--cui-danger);
  font-size: 0.875rem;
  margin-top: 0.5rem;
  padding-left: 0.25rem;
}

:deep(.add-user-form .invalid-feedback .icon) {
  margin-right: 0.25rem;
}

/* 帮助文字样式 */
:deep(.add-user-form .form-text) {
  display: flex;
  align-items: center;
  font-size: 0.8rem;
  margin-top: 0.5rem;
  padding-left: 0.25rem;
}

:deep(.add-user-form .form-text .icon) {
  margin-right: 0.25rem;
  opacity: 0.7;
}

/* 按钮样式优化 */
:deep(.add-user-modal .modal-footer) {
  background-color: var(--cui-body-bg);
  border-top: 1px solid var(--cui-border-color);
  padding: 1.25rem 1.5rem;
  border-radius: 0 0 16px 16px;
}

:deep(.add-user-modal .modal-footer .btn) {
  border-radius: 8px;
  padding: 0.625rem 1.5rem;
  font-weight: 500;
  transition: all 0.3s ease;
  min-width: 100px;
}

:deep(.add-user-modal .modal-footer .btn-primary) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

:deep(.add-user-modal .modal-footer .btn-primary:hover:not(:disabled)) {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

:deep(.add-user-modal .modal-footer .btn-secondary) {
  border: 2px solid var(--cui-border-color);
  background-color: transparent;
}

:deep(.add-user-modal .modal-footer .btn-secondary:hover:not(:disabled)) {
  background-color: var(--cui-secondary-bg);
  border-color: var(--cui-secondary-border-subtle);
  transform: translateY(-1px);
}

/* 深色模式适配 */
:global([data-coreui-theme='dark']) .input-icon-wrapper {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

:global([data-coreui-theme='dark']) .input-custom {
  background-color: var(--cui-body-bg);
  border-color: var(--cui-border-color);
  color: var(--cui-body-color);
}

:global([data-coreui-theme='dark']) .input-custom:focus {
  background-color: var(--cui-body-bg);
  border-color: #667eea;
}

:global([data-coreui-theme='dark']) :deep(.add-user-form .card-header) {
  background-color: var(--cui-secondary-bg) !important;
  border-color: var(--cui-border-color);
}

:global([data-coreui-theme='dark']) :deep(.add-user-form .card) {
  background-color: var(--cui-body-bg);
  border-color: var(--cui-border-color);
}
</style>
