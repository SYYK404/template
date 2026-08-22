const path = require('path')
const { VueLoaderPlugin } = require('vue-loader')
const HtmlWebpackPlugin = require('html-webpack-plugin')

const sourceDirectory = path.resolve(__dirname, 'src')

module.exports = {
  entry: path.resolve(sourceDirectory, 'main.ts'),
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'static/js/[name].[contenthash:8].js',
    chunkFilename: 'static/js/[name].[contenthash:8].chunk.js',
    clean: true,
  },
  resolve: {
    extensions: ['.vue', '.ts', '.js', '.json'],
    alias: {
      '@': sourceDirectory,
      '@/components': path.resolve(sourceDirectory, 'components'),
      '@/utils': path.resolve(sourceDirectory, 'utils'),
      '@/composables': path.resolve(sourceDirectory, 'composables'),
      '@/assets': path.resolve(sourceDirectory, 'assets'),
      '@/styles': path.resolve(sourceDirectory, 'styles'),
      '@/views': path.resolve(sourceDirectory, 'views'),
      '@/router': path.resolve(sourceDirectory, 'router'),
      '@/stores': path.resolve(sourceDirectory, 'stores'),
    },
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
      },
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
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public/index.html'),
    }),
  ],
}
