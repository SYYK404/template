const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')

const sourceDirectory = path.resolve(__dirname, 'src')

module.exports = {
  entry: path.resolve(sourceDirectory, 'index.tsx'),
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'static/js/[name].[contenthash:8].js',
    chunkFilename: 'static/js/[name].[contenthash:8].chunk.js',
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.json'],
    alias: {
      '@': sourceDirectory,
      '@/components': path.resolve(sourceDirectory, 'components'),
      '@/utils': path.resolve(sourceDirectory, 'utils'),
      '@/hooks': path.resolve(sourceDirectory, 'hooks'),
      '@/assets': path.resolve(sourceDirectory, 'assets'),
      '@/styles': path.resolve(sourceDirectory, 'styles'),
    },
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.(png|jpe?g|gif|webp|svg)$/i,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 10 * 1024,
          },
        },
        generator: {
          filename: 'static/images/[name].[contenthash:8][ext]',
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public/index.html'),
    }),
  ],
}
