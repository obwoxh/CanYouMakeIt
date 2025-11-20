// 导入express模块
const express = require('express');

// 创建Express应用实例
const app = express();

// 定义端口号
const port = 3000;

// 定义根路由的GET请求处理
app.get('/', (req, res) => {
  res.send('Hello World! 这是我的第一个Express服务器！');
});

// 启动服务器监听指定端口
app.listen(port, () => {
  console.log(`Express服务器正在运行：http://localhost:${port}`);
  console.log('按 Ctrl+C 停止服务器');
}); 