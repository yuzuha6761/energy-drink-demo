/**
 * CDN配置 - 生产环境下从CDN加载依赖
 * 注意：R3F与React版本高度绑定，需要动态判断版本兼容性
 */

export interface CDNPackage {
  name: string;
  var: string;
  url: (version: string) => string;
  version?: string;
}

/**
 * React版本到R3F版本的映射表
 * React 19.x -> R3F 9.x
 * React 18.x -> R3F 8.x
 * React 17.x -> R3F 7.x
 */
export const REACT_R3F_VERSION_MAP: Record<string, string> = {
  "19": "9",
  "18": "8",
  "17": "7",
};

/**
 * 获取当前React主版本号
 */
export function getReactMajorVersion(): string {
  const reactVersion = require("react").version;
  return reactVersion.split(".")[0];
}

/**
 * 根据React版本获取兼容的R3F版本
 */
export function getCompatibleR3FVersion(): string {
  const reactMajor = getReactMajorVersion();
  return REACT_R3F_VERSION_MAP[reactMajor] || "9";
}

/**
 * 获取Three.js兼容版本
 * R3F 9.x 兼容 Three.js 0.160+
 * R3F 8.x 兼容 Three.js 0.140+
 */
export function getCompatibleThreeVersion(r3fMajor: string): string {
  const versionMap: Record<string, string> = {
    "9": "0.171.0",
    "8": "0.150.0",
    "7": "0.140.0",
  };
  return versionMap[r3fMajor] || "0.171.0";
}

/**
 * CDN可加载的包配置
 */
export const CDN_PACKAGES: CDNPackage[] = [
  {
    name: "react",
    var: "React",
    url: (v) => `https://esm.sh/react@${v}`,
  },
  {
    name: "react-dom",
    var: "ReactDOM",
    url: (v) => `https://esm.sh/react-dom@${v}`,
  },
  {
    name: "three",
    var: "THREE",
    url: (v) => `https://esm.sh/three@${v}`,
  },
  {
    name: "@react-three/fiber",
    var: "ReactThreeFiber",
    url: (v) => `https://esm.sh/@react-three/fiber@${v}`,
  },
  {
    name: "@react-three/drei",
    var: "Drei",
    url: (v) => `https://esm.sh/@react-three/drei@${v}`,
  },
  {
    name: "zustand",
    var: "zustand",
    url: (v) => `https://esm.sh/zustand@${v}`,
  },
  {
    name: "i18next",
    var: "i18next",
    url: (v) => `https://esm.sh/i18next@${v}`,
  },
  {
    name: "react-i18next",
    var: "ReactI18next",
    url: (v) => `https://esm.sh/react-i18next@${v}`,
  },
];

/**
 * 生成生产环境CDN外部依赖配置
 */
export function generateCDNExternals() {
  const reactMajor = getReactMajorVersion();
  const r3fMajor = getCompatibleR3FVersion();
  const threeMajor = getCompatibleThreeVersion(r3fMajor);

  const externals: Record<string, string> = {};

  CDN_PACKAGES.forEach((pkg) => {
    externals[pkg.name] = pkg.var;
  });

  return externals;
}

/**
 * 生成CDN脚本标签
 */
export function generateCDNScripts(): string[] {
  const reactVersion = require("react/package.json").version;
  const reactDOMVersion = require("react-dom/package.json").version;
  const r3fMajor = getCompatibleR3FVersion();
  const threeVersion = getCompatibleThreeVersion(r3fMajor);
  const zustandVersion = require("zustand/package.json").version;
  const i18nextVersion = require("i18next/package.json").version;
  const reactI18nextVersion = require("react-i18next/package.json").version;

  const versionMap: Record<string, string> = {
    react: reactVersion,
    "react-dom": reactDOMVersion,
    three: threeVersion,
    "@react-three/fiber": `${r3fMajor}.0.0`,
    "@react-three/drei": `${r3fMajor}.0.0`,
    zustand: zustandVersion,
    i18next: i18nextVersion,
    "react-i18next": reactI18nextVersion,
  };

  return CDN_PACKAGES.map((pkg) => {
    const version = versionMap[pkg.name] || pkg.version || "latest";
    return pkg.url(version);
  });
}
