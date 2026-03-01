const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development",
  entry: {
    main: path.resolve(__dirname, "./src/index.js"),
  },

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "output.js",
    clean: true, 
  },

  devServer: {
    static: path.resolve(__dirname, "./dist"), 
    compress: true, 
    port: 8080, 
    open: true, 
    hot: true, 
  },

 
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'style-loader', 
          'css-loader',   
        ],
      },
      {
        test: /\.html$/,
        use: ['html-loader'], 
      },
    ],
  },


  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/template.html", 
      filename: "index.html", 
    }),
  ],
};
