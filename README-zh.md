# Bankist 多语言银行应用

这是一个功能完整的在线银行应用，支持多语言（英文/中文）切换。

## 功能特性

- ✅ **多语言支持**: 英文和中文界面
- ✅ **用户登录**: 安全的PIN码验证
- ✅ **转账功能**: 向其他用户转账
- ✅ **存款取款**: 管理账户资金
- ✅ **贷款申请**: 申请个人贷款
- ✅ **账户关闭**: 安全关闭账户
- ✅ **交易记录**: 查看历史交易
- ✅ **自动登出**: 5分钟无操作自动登出

## 使用方法

### 本地测试
```bash
cd bankist-project/starter
python3 -m http.server 8080
```
然后在浏览器中访问 `http://localhost:8080`

### 部署到GitHub Pages
1. Fork此仓库
2. 运行 `./deploy.sh`
3. 在GitHub仓库设置中启用GitHub Pages

## 默认账户信息

- **账户1**: 用户名 `user`, PIN码 `1111`
- **账户2**: 用户名 `js`, PIN码 `2222`

## 技术栈

- HTML5
- CSS3  
- JavaScript (ES6+)
- 本地存储 (localStorage)

## 自定义

要添加更多语言，请编辑 `i18n.js` 文件中的 `translations` 对象。

## 许可证

基于原作者 [Andrew-Tsegaye](https://github.com/Andrew-Tsegaye) 的工作，遵循 MIT 许可证。