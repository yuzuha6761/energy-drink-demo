"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const isProd = process.env.NODE_ENV === "production";

interface CDNScript {
  src: string;
  var: string;
}

function getReactVersion(): string {
  return "19.2.3";
}

function getReactDOMVersion(): string {
  return "19.2.3";
}

function getR3FVersion(): string {
  const reactMajor = getReactVersion().split(".")[0];
  const r3fMajorMap: Record<string, string> = {
    "19": "9.5.0",
    "18": "8.17.0",
    "17": "7.0.0",
  };
  return r3fMajorMap[reactMajor] || "9.5.0";
}

function getThreeVersion(): string {
  const r3fVersion = getR3FVersion();
  const r3fMajor = r3fVersion.split(".")[0];
  const threeVersionMap: Record<string, string> = {
    "9": "0.171.0",
    "8": "0.150.0",
    "7": "0.140.0",
  };
  return threeVersionMap[r3fMajor] || "0.171.0";
}

const CDN_SCRIPTS: CDNScript[] = isProd
  ? [
      {
        src: `https://esm.sh/react@${getReactVersion()}`,
        var: "React",
      },
      {
        src: `https://esm.sh/react-dom@${getReactDOMVersion()}`,
        var: "ReactDOM",
      },
      {
        src: `https://esm.sh/three@${getThreeVersion()}`,
        var: "THREE",
      },
      {
        src: `https://esm.sh/@react-three/fiber@${getR3FVersion()}`,
        var: "ReactThreeFiber",
      },
      {
        src: `https://esm.sh/@react-three/drei@${getR3FVersion().split(".")[0]}.120.0`,
        var: "Drei",
      },
      {
        src: "https://esm.sh/zustand@5.0.11",
        var: "zustand",
      },
      {
        src: "https://esm.sh/i18next@24.2.3",
        var: "i18next",
      },
      {
        src: "https://esm.sh/react-i18next@15.7.4",
        var: "ReactI18next",
      },
    ]
  : [];

export function CDNLoader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!isProd) {
      setLoaded(true);
    }
  }, []);

  if (!isProd) {
    return null;
  }

  return (
    <>
      {CDN_SCRIPTS.map((script, index) => (
        <Script
          key={script.var}
          src={script.src}
          strategy={index === 0 ? "beforeInteractive" : "lazyOnload"}
          onLoad={() => {
            if (index === CDN_SCRIPTS.length - 1) {
              setLoaded(true);
            }
          }}
          onError={(e) => {
            console.error(`Failed to load ${script.var} from CDN:`, e);
          }}
        />
      ))}
    </>
  );
}
