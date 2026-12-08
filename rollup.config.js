import typescript from "@rollup/plugin-typescript";
import json from "@rollup/plugin-json";
import resolve from "@rollup/plugin-node-resolve";
import commonJS from "@rollup/plugin-commonjs";
import del from "rollup-plugin-delete";

export default {
    input: "src/index.ts",
    output: {
        file: "dist/index.js",
        format: "es",
        sourcemap: process.env.NODE_ENV == "prod" ? false : true,
    },
    external: ["events"],
    plugins: [
        del({
            targets: "dist/*",
        }),
        commonJS(),
        resolve(),
        json(),
        typescript({
            sourceMap: process.env.NODE_ENV == "prod" ? false : true,
            inlineSourceMap: process.env.NODE_ENV == "prod" ? false : true,
        }),
    ],
};
