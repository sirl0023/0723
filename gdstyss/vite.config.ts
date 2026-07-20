import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import ObfuscatorPlugin from './plugins/obfuscator';
// import path from 'path'
const pathResolve = (dir: string) => resolve(__dirname, dir);

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 8088, // 端口
    proxy: {
      "/frameX3": {
        // 请求接口中要替换的标识
        target: "http://ybkfzx.chinadci.com:11666", // 代理地址
        changeOrigin: true, // 是否允许跨域
        secure: true,
        // rewrite: (path) => path.replace(/^\/frameX3/, ""), // api标志替换为''
      },
      "/bdczhyy/frameX3": {
        // 请求接口中要替换的标识
        target: "http://ybkfzx.chinadci.com:11666", // 代理地址
        changeOrigin: true, // 是否允许跨域
        secure: true,
        // rewrite: (path) => path.replace(/^\/frameX3/, ""), // api标志替换为''
      },
      "/bdczhyy/frameKTX": {
        // 请求接口中要替换的标识
        target: "http://ybkfzx.chinadci.com:11666", // 代理地址
        changeOrigin: true, // 是否允许跨域
        secure: true,
        // rewrite: (path) => path.replace(/^\/frameX3/, ""), // api标志替换为''
      },
    },
  },
  plugins: [vue(),
    ObfuscatorPlugin([pathResolve('./src/utils/common.js'), pathResolve('./src/utils/index.js'), pathResolve('./src/utils/DCIConfig.js')])
  ],
  base: "./",
  resolve: {
    alias: {
      // "@": pathResolve("./src"), // 别名
        "@": resolve(__dirname, './src'), //
        "@assets": resolve("src/assets"),
        "@component": resolve("src/component"),
        "@store": resolve("src/store"),
        "@public": resolve("public/public"),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        charset: false,
        // additionalData: '@import "./src/assets/style/index.less";',
      },
    },
  },
  esbuild: {
    legalComments: 'none' // 不保留任何法律注释
  },
  build: {
    // outDir: "dist/lib",
    // target: "es2015", //主要用于兼容低版本浏览器 可以解决chrome65版本打包发布到服务器上页面空白的问题(主要是65版本不兼容 try catch )
    // cssTarget: "chrome65", // 兼容低版本浏览器上样式问题
    // assetsDir: "./assets", // 打包配置路径
    // lib: {
    //   entry: resolve(__dirname, "lib/main.ts"),
    //   name: "FormDesign",
    //   // the proper extensions will be added
    //   fileName: "form-design-mobile",
    // },
    // // rollupOptions: {
    // //   // 确保外部化处理那些你不想打包进库的依赖
    // //   external: ["vue", "vant", "moment"],
    // //   output: {
    // //     globals: {
    // //       vue: "Vue",
    // //       vant: "vant",
    // //       moment: "moment",
    // //     },
    // //   },
    // //   input: {
    // //   // 主要用于配置多页面
    // //   platForm: resolve(__dirname, "platform.html"),
    // //   merchant: resolve(__dirname, "merchant.html"),
    // //   },
    // // },
    // minify: false,
  },
});
