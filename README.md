# Mipec ShanFlow — Workspace Mã Nguồn & Đóng Gói

![Mipec ShanFlow Logo](assets/mipec-shanflow-logo.png)

Thư mục tổng hợp toàn bộ mã nguồn giải nén, bản runtime chạy trực tiếp, các bản sao lưu, script vá/đóng gói và tài liệu của **Mipec ShanFlow** (`v2.1.14`, Electron).

## Cấu trúc thư mục

| Thư mục / Tệp | Nội dung |
|---|---|
| `app-src/` | Toàn bộ mã nguồn giải nén từ `resources/app.asar` (`package.json` và 121 tệp trong `out/main/`, `out/preload/`, `out/renderer/`), có thể chỉnh sửa trực tiếp. |
| `runtime/` | Bản chạy hoàn chỉnh (`ShanFlow.exe`, DLLs, `locales/`, `resources/app.asar`, `resources/app.asar.unpacked/`). Có thể chạy độc lập ngay từ ổ `E:`. |
| `user-data/` | Toàn bộ dữ liệu người dùng ở chế độ Portable (`app.json`, `ai-accounts.json`, lịch sử chat, `codex-engine`, cache, logs). Có thể ghi đè đường dẫn qua biến môi trường `SHANFLOW_USER_DATA`. |
| `backups/` | Toàn bộ bản sao lưu gốc và các mốc trước mỗi đợt vá: `ShanFlow.exe.bak`, `app.asar.bak` (gốc trước Việt hóa), `app.asar.pre-multi-account.bak` (trước đa tài khoản), `app.asar.pre-fix.bak`, `app.asar.pre-portable.bak`. |
| `patches/` | Script vá tự động (`build_multi_account.js`, `build_fixed_asar.js`), bản gốc tham chiếu (`originals/`), các bản snapshot trung gian và công cụ kiểm tra (`tools/`). |
| `scripts/` | Bộ script đóng gói, triển khai, khởi chạy, đổi shortcut và rollback. |
| `Mipec ShanFlow.cmd` | Chạy nhanh bản Portable bằng 1 lần nhấp chuột ngay tại thư mục gốc. |
| `Sync-GitHub.cmd` | Đồng bộ mã nguồn (`app-src/`, `scripts/`, `patches/`, `docs/`) lên GitHub và cập nhật gói Portable ZIP trên GitHub Release. |
| `docs/` | `manifest.json` (bảng kiểm SHA-256 toàn bộ tệp chính), `chat_export_90655e9f.pdf`, và bản chụp `logs/crash-guard.log`. |

> **Chế độ Portable hoàn toàn (`user-data/`):**  
> `out/main/index.cjs` cấu hình `app.setPath("userData", ...)` và `--user-data-dir` trỏ về `E:\AI\02_He_Thong_AI_Agents\Mipec ShanFlow\user-data` (cùng thư mục gốc với app), không phụ thuộc `C:\Users\MIPEC PC\AppData\Roaming\ShanFlow`. Thư mục `user-data/` đã được thêm vào `.gitignore` để không làm lộ OAuth token khi đẩy code lên Git.

## Cách làm việc (Edit -> Pack -> Deploy)

1. **Chỉnh sửa mã nguồn** trực tiếp trong `app-src/out/main/index.cjs`, `app-src/out/preload/index.cjs`, hoặc `app-src/out/renderer/...`.
2. **Đóng gói thử (không ảnh hưởng bản đang chạy):**
   ```powershell
   node scripts\pack-from-src.js
   ```
   Tạo ra `runtime\resources\app.asar.new` và tự kiểm tra SHA-256 integrity header.
3. **Đóng gói + cập nhật + chạy lại app:**
   Chạy `scripts\build-and-deploy.cmd` (đóng `ShanFlow.exe`, sao lưu `runtime\resources\app.asar` vào `backups\app.asar.last-deploy.bak`, cập nhật cả `runtime\resources\app.asar` và đồng bộ sang `%LOCALAPPDATA%\Programs\claude-code-ui\resources\app.asar` nếu còn tồn tại, rồi khởi động lại app).
4. **Chạy trực tiếp từ ổ `E:`:** chạy `scripts\launch-mipec-shanflow.cmd` (hoặc chạy `scripts\switch-shortcuts-to-E.cmd` để trỏ shortcut `Desktop\Mipec ShanFlow.lnk` sang ổ `E:`).
5. **Khôi phục (Rollback):**
   - Quay về bản trước khi thêm đa tài khoản: chạy `scripts\restore-backup.cmd`
   - Quay về bản gốc trước khi Việt hóa: chạy `scripts\restore-backup.cmd orig`

## Đóng gói Portable & Phát hành qua GitHub (Cài máy khác bằng 1 lệnh)

> **Lưu ý về giới hạn 100 MB/tệp của GitHub:**  
> Git repository chỉ chứa mã nguồn (`app-src/`, `patches/`, `scripts/`, `docs/`, tổng ~19 MB). Các tệp nhị phân lớn như `runtime/ShanFlow.exe` (225 MB) và `runtime/resources/app.asar` (206 MB) được đóng gói thành `dist/Mipec-ShanFlow-Portable-win64.zip` (không kèm `user-data/` hay `backups/`) và tải lên **GitHub Releases** (giới hạn 2 GB/tệp).

1. **Tạo gói Portable sạch để phát hành:**
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\package-portable-release.ps1
   ```
2. **Đẩy mã nguồn lên GitHub & tạo Release (trên máy có `git` và `gh`):**
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial Mipec ShanFlow portable source & multi-account patches"
   gh repo create <REPO_NAME> --private --source=. --push
   gh release create v2.1.14-mipec .\dist\Mipec-ShanFlow-Portable-win64.zip --title "Mipec ShanFlow v2.1.14 Portable"
   ```
3. **Cài đặt trên máy Windows khác chỉ bằng 1 lệnh PowerShell:**
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -Command "& ([scriptblock]::Create((irm 'https://raw.githubusercontent.com/<OWNER>/<REPO>/main/scripts/install.ps1'))) -Repo '<OWNER>/<REPO>' -Launch"
   ```
   *(Hoặc cài offline từ file ZIP: `.\scripts\install.ps1 -FromLocalZip .\dist\Mipec-ShanFlow-Portable-win64.zip -InstallDir "E:\Mipec ShanFlow" -Launch`)*

## Các tính năng & bản vá đã tích hợp trong `app-src/`

1. **Việt hóa & thương hiệu Mipec ShanFlow** (`out/main/index.cjs`, `out/renderer/`).
2. **Chống thoát đột ngột & nâng giới hạn bộ nhớ V8** (`out/main/index.cjs`): `--max_old_space_size=4096`, `--expose_gc`, GC định kỳ, handler `uncaughtException` / `unhandledRejection` / `render-process-gone` / `child-process-gone` ghi log vào `%APPDATA%\ShanFlow\logs\crash-guard.log`.
3. **Quản lý nhiều tài khoản AI (Claude, Codex, Antigravity)** (`out/main/index.cjs`, `out/preload/index.cjs`, `out/renderer/assets/Settings-HanGbZAy.js`): lưu/chuyển/thêm mới/đổi tên/xóa tài khoản, hỗ trợ cả Windows Credential Manager (`gemini:antigravity`) cho Antigravity.
4. **Tự động chuyển tài khoản AI cùng loại khi hết quota** (`__handleQuotaExhausted` lắng nghe `engine.limits`, `plan.usage`, `rate.limit`, `turn.error` với debounce 30s và tùy chọn bật/tắt trong Settings).
