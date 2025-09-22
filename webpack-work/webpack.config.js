const path = require('path');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development', // 显式开发模式
  entry: path.resolve(__dirname, 'src/main.js'),//入口
  output: {
    path: path.resolve(__dirname, 'dist'),//出口
    filename: 'bundle.js',
    clean: true,//每次打包前清理dist目录
  },
  plugins: [ // 插件列表
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public/index.html'),// 以指定的 html 文件作为生成模板
      filename: 'index.html'
    }),
    new MiniCssExtractPlugin({
      filename: 'css/[name].[contenthash].css' // 添加哈希和目录
    })
  ],
  module: {
    rules: [
      // {
      //   test: /\.css$/,
      //   use: [MiniCssExtractPlugin.loader,
      //   {
      //     loader: "css-loader",
      //     options: {
      //       modules: true,  // 开启 CSS Modules
      //       // 可选：自定义类名格式（默认是哈希值，可读性差）
      //       localIdentName: "[name]__[local]--[hash:base64:5]"
      //     }
      //   }]
      // }

      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, "css-loader"]
      },
      // 添加处理 JS 文件的规则，支持 ES6 模块语法
      {
        test: /\.js$/,
        exclude: /node_modules/, // 排除 node_modules 目录
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'] // 转换 ES6+ 语法
          }
        }
      }
    ]
  }
}