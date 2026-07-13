# API 規格

Base path：`/api/v1`

## Prompts

### GET `/prompts`
Query:
- `q`
- `category`
- `model`
- `tag`
- `favorite`
- `sort`
- `page`
- `limit`

### POST `/prompts`
建立提示詞。

### GET `/prompts/:id`
取得單筆。

### PATCH `/prompts/:id`
更新單筆。

### DELETE `/prompts/:id`
軟刪除或移入回收桶。

### POST `/prompts/:id/copy`
記錄複製事件並回傳渲染後提示詞。

### POST `/prompts/:id/favorite`
切換收藏。

## Categories

- GET `/categories`
- POST `/categories`
- PATCH `/categories/:id`
- DELETE `/categories/:id`

## Import / Export

- POST `/imports/preview`
- POST `/imports/commit`
- GET `/exports/json`
- GET `/exports/zip`

## 回應格式

```json
{
  "data": {},
  "meta": {},
  "error": null
}
```

錯誤：

```json
{
  "data": null,
  "meta": {},
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "輸入資料格式不正確",
    "fields": {}
  }
}
```
