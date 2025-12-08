package logic

import (
	"fmt"
	"strconv"

	"github.com/juggleim/jugglechat-server/admins/model"
)

// TransferListResult 转账列表结果
type TransferListResult struct {
	Items  []*TransferItem `json:"items"`
	Offset string          `json:"offset,omitempty"`
	Total  *int64          `json:"total,omitempty"`
}

// TransferItem 转账项
type TransferItem struct {
	ID            string  `json:"id"`
	TransferID    string  `json:"transfer_id"`
	SenderID      string  `json:"sender_id"`
	SenderName    *string `json:"sender_name,omitempty"`
	ReceiverID    string  `json:"receiver_id"`
	ReceiverName  *string `json:"receiver_name,omitempty"`
	AssetType     int     `json:"asset_type"`
	Amount        int64   `json:"amount"`
	Status        int     `json:"status"`
	Remark        *string `json:"remark,omitempty"`
	CreatedTime   int64   `json:"created_time"`
	CompletedTime *int64  `json:"completed_time,omitempty"`
	FailReason    *string `json:"fail_reason,omitempty"`
}

// ListTransfers 查询转账列表
func ListTransfers(appKey string, senderID, receiverID string, assetType, status *int, startTime, endTime *int64, offset string, count int64) (*TransferListResult, error) {
	repo := model.NewTransferRepository()
	params := &model.TransferListParams{
		AppKey:     appKey,
		SenderID:   senderID,
		ReceiverID: receiverID,
		AssetType:  assetType,
		Status:     status,
		StartTime:  startTime,
		EndTime:    endTime,
		Offset:     offset,
		Count:      count,
	}

	transfers, nextOffset, total, err := repo.List(params)
	if err != nil {
		return nil, err
	}

	items := make([]*TransferItem, 0, len(transfers))
	for _, transfer := range transfers {
		item := &TransferItem{
			ID:          strconv.FormatUint(transfer.ID, 10),
			TransferID:  transfer.TransferID,
			SenderID:    transfer.SenderID,
			ReceiverID:  transfer.ReceiverID,
			AssetType:   transfer.AssetType,
			Amount:      transfer.Amount,
			Status:      transfer.Status,
			CreatedTime: transfer.CreatedAt.UnixMilli(),
		}
		if transfer.SenderName != "" {
			item.SenderName = &transfer.SenderName
		}
		if transfer.ReceiverName != "" {
			item.ReceiverName = &transfer.ReceiverName
		}
		if transfer.Remark != "" {
			item.Remark = &transfer.Remark
		}
		if transfer.CompletedTime != nil {
			completedTime := transfer.CompletedTime.UnixMilli()
			item.CompletedTime = &completedTime
		}
		if transfer.FailReason != "" {
			item.FailReason = &transfer.FailReason
		}
		items = append(items, item)
	}

	result := &TransferListResult{
		Items:  items,
		Offset: nextOffset,
		Total:  &total,
	}
	return result, nil
}

// GetTransferDetail 查询转账详情
func GetTransferDetail(appKey, transferID string) (*TransferItem, error) {
	repo := model.NewTransferRepository()
	transfer, err := repo.GetByTransferID(transferID)
	if err != nil {
		return nil, fmt.Errorf("operation failed")
	}

	if transfer.AppKey != appKey {
		return nil, fmt.Errorf("operation failed")
	}

	item := &TransferItem{
		ID:          strconv.FormatUint(transfer.ID, 10),
		TransferID:  transfer.TransferID,
		SenderID:    transfer.SenderID,
		ReceiverID:  transfer.ReceiverID,
		AssetType:   transfer.AssetType,
		Amount:      transfer.Amount,
		Status:      transfer.Status,
		CreatedTime: transfer.CreatedAt.UnixMilli(),
	}
	if transfer.SenderName != "" {
		item.SenderName = &transfer.SenderName
	}
	if transfer.ReceiverName != "" {
		item.ReceiverName = &transfer.ReceiverName
	}
	if transfer.Remark != "" {
		item.Remark = &transfer.Remark
	}
	if transfer.CompletedTime != nil {
		completedTime := transfer.CompletedTime.UnixMilli()
		item.CompletedTime = &completedTime
	}
	if transfer.FailReason != "" {
		item.FailReason = &transfer.FailReason
	}

	return item, nil
}
